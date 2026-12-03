/**
 * Tests for POST /api/import/backup and restoreData() hardening (FIND-001).
 *
 * HTTP cases spawn the esbuild-bundled server against their own temp
 * OPOSILAB_DATA_DIR with OPOSILAB_OFFLINE=1. The unit case drives the isolated
 * db singleton directly. No mocks and no ./data access: the live database is
 * never read or written.
 */
import { test, describe, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn, type ChildProcess } from 'node:child_process';
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import net from 'node:net';
import { DatabaseSync } from 'node:sqlite';
import { build } from 'esbuild';
import { isolateDataDir } from './helpers/isolation.ts';
import { db, BackupPersistenceError } from '../server/db.ts';

// Must run before any parent-process db access; spawned children override
// OPOSILAB_DATA_DIR explicitly with their own isolated temp dirs.
const unitDataDir = isolateDataDir();

let bundleDir: string;
let bundle: string;

before(async () => {
  bundleDir = await mkdtemp(path.join(process.cwd(), 'node_modules', 'oposilab-backup-test-'));
  bundle = path.join(bundleDir, 'server.cjs');
  await build({
    entryPoints: [path.join(process.cwd(), 'server.ts')],
    outfile: bundle,
    bundle: true,
    platform: 'node',
    format: 'cjs',
    packages: 'external',
    define: { 'process.env.NODE_ENV': '"production"' },
    logLevel: 'silent',
  });
});

after(async () => {
  if (bundleDir) await rm(bundleDir, { recursive: true, force: true });
});

/** Find a free loopback port the same way tests/pipeline.test.ts does. */
async function freePort(): Promise<number> {
  const socket = net.createServer();
  await new Promise<void>((resolve, reject) => socket.once('error', reject).listen(0, '127.0.0.1', resolve));
  const port = (socket.address() as net.AddressInfo).port;
  await new Promise<void>((resolve, reject) => socket.close((err) => err ? reject(err) : resolve()));
  return port;
}

interface RunningServer {
  child: ChildProcess;
  origin: string;
}

async function startServer(dataDirPath: string, workDir: string): Promise<RunningServer> {
  const port = await freePort();
  const env: NodeJS.ProcessEnv = {
    ...process.env,
    OPOSILAB_DATA_DIR: dataDirPath,
    OPOSILAB_OFFLINE: '1',
    PORT: String(port),
  };
  delete env.NODE_ENV;
  const child = spawn(process.execPath, [bundle], { cwd: workDir, env, stdio: 'ignore' });
  const origin = `http://127.0.0.1:${port}`;
  let ready = false;
  try {
    for (let i = 0; i < 100; i++) {
      if (child.exitCode !== null) throw new Error(`server exited ${child.exitCode}`);
      try {
        const response = await fetch(`${origin}/api/health`);
        if (response.ok) { ready = true; break; }
      } catch { /* starting up */ }
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
    assert.ok(ready, 'server did not start');
    return { child, origin };
  } catch (err) {
    await stopServer(child);
    throw err;
  }
}

async function stopServer(child: ChildProcess): Promise<void> {
  if (child.exitCode === null && child.signalCode === null) {
    const exited = new Promise<void>((resolve) => child.once('exit', () => resolve()));
    child.kill();
    await exited;
  }
}

/** Full DatabaseSchema shape: persistAll() needs every entity array present. */
function fullBackup() {
  return {
    version: 1,
    settings: {},
    topics: [],
    sourceChunks: [],
    atoms: [],
    clusters: [],
    confusionPairs: [],
    items: [],
    activityAttempts: [],
    reviewSchedules: [],
    errorLogs: [],
    sessions: [],
    shadowDecisions: [],
  };
}

function postBackup(origin: string, payload: unknown) {
  return fetch(`${origin}/api/import/backup`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload),
  });
}

describe('POST /api/import/backup', () => {
  test('valid backup reports success and is persisted to the isolated DB', async () => {
    const workDir = await mkdtemp(path.join(os.tmpdir(), 'oposilab-backup-ok-'));
    let running: RunningServer | undefined;
    try {
      await mkdir(path.join(workDir, 'dist'), { recursive: true });
      await writeFile(path.join(workDir, 'dist', 'index.html'), '<html>backup fixture</html>');
      const dataDir = path.join(workDir, 'data');
      running = await startServer(dataDir, workDir);

      const response = await postBackup(running.origin, fullBackup());
      assert.equal(response.status, 200);
      assert.deepEqual(await response.json(), { success: true });

      // In-memory success is not enough: read the isolated SQLite file to
      // confirm the empty snapshot really replaced the boot-seeded rows.
      const conn = new DatabaseSync(path.join(dataDir, 'oposilab.db'));
      try {
        const count = (table: string) =>
          (conn.prepare(`SELECT COUNT(*) AS c FROM ${table}`).get() as { c: number }).c;
        assert.equal(count('topics'), 0);
        assert.equal(count('items'), 0);
      } finally {
        conn.close();
      }
    } finally {
      if (running) await stopServer(running.child);
      await rm(workDir, { recursive: true, force: true });
    }
  });

  test('persistence failure returns 500 and never reports success', async () => {
    const workDir = await mkdtemp(path.join(os.tmpdir(), 'oposilab-backup-fail-'));
    let running: RunningServer | undefined;
    try {
      await mkdir(path.join(workDir, 'dist'), { recursive: true });
      await writeFile(path.join(workDir, 'dist', 'index.html'), '<html>backup fixture</html>');
      // A regular file where the data directory should be: openDatabase()'s
      // fs.mkdirSync(path.dirname(dbPath), ...) throws during lazy db init,
      // so the restore cannot be persisted.
      const blockedDir = path.join(workDir, 'data-is-a-file');
      await writeFile(blockedDir, 'not a directory');
      running = await startServer(blockedDir, workDir);

      const response = await postBackup(running.origin, fullBackup());
      assert.equal(response.status, 500);
      const body = await response.json() as { success?: boolean; error?: string };
      assert.notEqual(body.success, true);
      assert.match(body.error ?? '', /persistir/i);
      assert.doesNotMatch(body.error ?? '', /Validaci[oó]n fallida|Invalid backup/i);
    } finally {
      if (running) await stopServer(running.child);
      await rm(workDir, { recursive: true, force: true });
    }
  });

  test('invalid backup returns 400 with the validation error', async () => {
    const workDir = await mkdtemp(path.join(os.tmpdir(), 'oposilab-backup-invalid-'));
    let running: RunningServer | undefined;
    try {
      await mkdir(path.join(workDir, 'dist'), { recursive: true });
      await writeFile(path.join(workDir, 'dist', 'index.html'), '<html>backup fixture</html>');
      running = await startServer(path.join(workDir, 'data'), workDir);

      const response = await postBackup(running.origin, {});
      assert.equal(response.status, 400);
      const body = await response.json() as { error?: string; issues?: unknown };
      assert.equal(body.error, 'Validación fallida');
      assert.match(JSON.stringify(body.issues), /topics|items/);
    } finally {
      if (running) await stopServer(running.child);
      await rm(workDir, { recursive: true, force: true });
    }
  });

  test('restoreData keeps the previous snapshot when its own saveSync(true) fails', async () => {
    try {
      // Lazy proxy initializes on first access, against the isolated temp dir.
      const before = db.getAllData();
      const topicsBefore = before.topics.length;
      const itemsBefore = before.items.length;
      assert.ok(topicsBefore > 0 && itemsBefore > 0, 'expected boot-seeded fixture');

      // Break persistence for the already-open connection: persistAll() writes
      // to the items table, which a separate connection drops here.
      const conn = new DatabaseSync(path.join(unitDataDir, 'oposilab.db'));
      try {
        conn.exec('DROP TABLE items;');
      } finally {
        conn.close();
      }

      let caught: unknown;
      try {
        const result = db.restoreData(fullBackup() as any);
        assert.notEqual(result, true, 'a failed restore must not report success');
      } catch (err) {
        caught = err;
      }
      assert.ok(caught instanceof BackupPersistenceError);

      // persistAll() rolls back on error, so the previous snapshot is still the
      // one on disk — it must remain in memory too.
      const after = db.getAllData();
      assert.equal(after, before);
      assert.equal(after.topics.length, topicsBefore);
      assert.equal(after.items.length, itemsBefore);
      assert.notEqual(after.topics.length, 0);
    } finally {
      await rm(unitDataDir, { recursive: true, force: true });
    }
  });
});

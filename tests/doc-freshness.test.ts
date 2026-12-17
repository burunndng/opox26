import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const rootUrl = new URL('..', import.meta.url);

function read(rel: string): string {
  return readFileSync(new URL(rel, rootUrl), 'utf8');
}

function firstNumber(re: RegExp, text: string, what: string): number {
  const m = re.exec(text);
  assert.ok(m, `doc-freshness: could not parse ${what}`);
  return Number(m[1]);
}

function distinctValues(re: RegExp, text: string): number {
  const matches = text.match(re);
  return matches ? new Set(matches).size : 0;
}

function stemCount(text: string): number {
  const matches = text.match(/stem: '/g);
  return matches ? matches.length : 0;
}

/**
 * Focused coverage-truth gate: keeps `docs/CONTENT-COVERAGE.md` mathematically
 * aligned with the actual TypeScript seed banks and `seed-reconcile.test.ts`
 * without forcing a 9-file prose-count synchronization tax on every test or
 * engineering commit.
 */
test('X1: seeded/eligible counts agree between README and R1 seed-reconcile source', () => {
  const readme = read('README.md');
  const r1src = read('tests/seed-reconcile.test.ts');

  const eligible = firstNumber(/(\d+) ítems elegibles/, readme, 'README elegibles');
  const r1Seed = firstNumber(/assert\.equal\(state\.seedCount, (\d+)/, r1src, 'R1 seedCount');
  const r1Eligible = firstNumber(/assert\.equal\(state\.eligibleCount, (\d+)/, r1src, 'R1 eligibleCount');

  assert.equal(r1Eligible, eligible, 'R1 eligibleCount disagrees with README');
  assert.equal(r1Seed, r1Eligible, 'R1 seedCount != eligibleCount');
});

test('X3: CONTENT-COVERAGE matrix rows equal re-derived per-topic item counts', () => {
  const matrix = read('docs/CONTENT-COVERAGE.md');
  const acceptance = read('docs/ACCEPTANCE.md');

  const t3 = distinctValues(/item-t3-\d+/g, read('server/seedDataTema3.ts'));
  const t15all = distinctValues(
    /item-t15-\d+/g,
    read('server/seedDataTema15.ts') + '\n' + read('server/seedDataTema15Extra.ts'),
  );
  const t9 = stemCount(read('server/seedDataTema9.ts'));
  const t8ip = stemCount(read('server/seedDataTema8IP.ts'));
  const t3g = stemCount(read('server/seedDataTema3General.ts'));
  const t8 = stemCount(read('server/seedDataTema8Items.ts'));
  const t1 = stemCount(read('server/seedDataTema1.ts'));
  const t4 = stemCount(read('server/seedDataTema4.ts'));
  const t10 = stemCount(read('server/seedDataTema10.ts'));
  const t11 = stemCount(read('server/seedDataTema11.ts'));
  const t4g = stemCount(read('server/seedDataTema4General.ts'));
  const t5g = stemCount(read('server/seedDataTema5General.ts'));
  const t17g = stemCount(read('server/seedDataTema17General.ts'));
  const t18g = stemCount(read('server/seedDataTema18General.ts'));
  const t2g = stemCount(read('server/seedDataTema2General.ts'));
  const t7 = firstNumber(/seedData\.ts` \((\d+) ítems/, acceptance, 'ACCEPTANCE Tema 7 count');
  const retrieval = firstNumber(/\+ (\d+) de retrieval\/pretest/, acceptance, 'ACCEPTANCE retrieval count');

  const cell = (rowName: string): number => {
    const line = matrix.split('\n').find((l) => l.startsWith(`| ${rowName} `));
    assert.ok(line, `matrix row missing: ${rowName}`);
    return Number(line.split('|').map((c) => c.trim())[3]);
  };

  assert.equal(cell('Tema 7'), t7);
  assert.equal(cell('Tema 1'), t1);
  assert.equal(cell('Tema 3 específico'), t3);
  assert.equal(cell('Tema 8 específico'), t8);
  assert.equal(cell('Tema 8 II'), t8ip);
  assert.equal(cell('Tema 15') + cell('Tema 16'), t15all, 'T15+T16 split sum');
  assert.equal(cell('Tema 3 General'), t3g);
  assert.equal(cell('Tema 9'), t9);
  assert.equal(cell('Tema 4 específico'), t4);
  assert.equal(cell('Tema 10 específico'), t10);
  assert.equal(cell('Tema 11 específico'), t11);
  assert.equal(cell('Tema 4 General'), t4g);
  assert.equal(cell('Tema 5 General'), t5g);
  assert.equal(cell('Tema 17 General'), t17g);
  assert.equal(cell('Tema 18 General'), t18g);
  assert.equal(cell('Tema 2 General'), t2g);
  assert.equal(cell('retrieval/pretest'), retrieval);

  const seeded = firstNumber(/(\d+) ítems sembrados/, read('README.md'), 'README sembrados');
  assert.equal(t7 + t1 + t2g + t3 + t8 + t8ip + t15all + t3g + t9 + t4 + t10 + t11 + t4g + t5g + t17g + t18g + retrieval, seeded, 'matrix topics sum != README seeded');
});

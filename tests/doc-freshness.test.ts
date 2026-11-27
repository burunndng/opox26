import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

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

test('X1: seeded/eligible counts agree across README, ACCEPTANCE and R1 source', () => {
  const readme = read('README.md');
  const acceptance = read('docs/ACCEPTANCE.md');
  const r1src = read('tests/seed-reconcile.test.ts');

  const seeded = firstNumber(/(\d+) ítems sembrados/, readme, 'README sembrados');
  const eligible = firstNumber(/(\d+) ítems elegibles/, readme, 'README elegibles');
  const seededAcc = firstNumber(/(\d+) ítems sembrados/, acceptance, 'ACCEPTANCE sembrados');
  const eligibleAcc = firstNumber(/(\d+) elegibles/, acceptance, 'ACCEPTANCE elegibles');
  const r1Seed = firstNumber(/assert\.equal\(state\.seedCount, (\d+)/, r1src, 'R1 seedCount');
  const r1Eligible = firstNumber(/assert\.equal\(state\.eligibleCount, (\d+)/, r1src, 'R1 eligibleCount');

  assert.equal(seededAcc, seeded, 'README/ACCEPTANCE seeded counts disagree');
  assert.equal(eligibleAcc, eligible, 'README/ACCEPTANCE eligible counts disagree');
  assert.equal(r1Eligible, eligible, 'R1 eligibleCount disagrees with docs');
  assert.equal(r1Seed, r1Eligible, 'R1 seedCount != eligibleCount');
});

test('X2: test-count claims agree AND match the physical test-file count (guardian included)', () => {
  const readme = read('README.md');
  const acceptance = read('docs/ACCEPTANCE.md');
  const guardian = read('.opencode/agent/oposilab-guardian.md');

  const n = firstNumber(/(\d+) pruebas \/ \d+ suites/, readme, 'README pruebas');
  const m = firstNumber(/\d+ pruebas \/ (\d+) suites/, readme, 'README suites');
  const nAcc = firstNumber(/\*\*(\d+)\/\d+ en \d+ suites\*\*/, acceptance, 'ACCEPTANCE tests');
  const mAcc = firstNumber(/\*\*\d+\/\d+ en (\d+) suites\*\*/, acceptance, 'ACCEPTANCE suites');
  const nG = firstNumber(/\*\*(\d+) tests \/ \d+ suites\*\*/, guardian, 'guardian tests');
  const mG = firstNumber(/\*\*\d+ tests \/ (\d+) suites\*\*/, guardian, 'guardian suites');

  assert.equal(nAcc, n, 'ACCEPTANCE/README test counts disagree');
  assert.equal(nG, n, 'guardian/README test counts disagree');
  assert.equal(mAcc, m, 'ACCEPTANCE/README suite counts disagree');
  assert.equal(mG, m, 'guardian/README suite counts disagree');

  const physical = readdirSync(fileURLToPath(new URL('tests/', rootUrl)))
    .filter((f: string) => f.endsWith('.test.ts')).length;
  const gFiles = firstNumber(/(\d+) `\*\.test\.ts` files/, guardian, 'guardian file count');
  const accFiles = firstNumber(/(\d+) archivos en/, acceptance, 'ACCEPTANCE file count');
  assert.equal(gFiles, physical, 'guardian file count is stale');
  assert.equal(accFiles, physical, 'ACCEPTANCE file count is stale');
});

test('X3: matrix rows equal re-derived per-topic item counts (and sum to the seeded total)', () => {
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
  const t4g = stemCount(read('server/seedDataTema4General.ts'));
  const t5g = stemCount(read('server/seedDataTema5General.ts'));
  const t17g = stemCount(read('server/seedDataTema17General.ts'));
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
  assert.equal(cell('Tema 4 General'), t4g);
  assert.equal(cell('Tema 5 General'), t5g);
  assert.equal(cell('Tema 17 General'), t17g);
  assert.equal(cell('retrieval/pretest'), retrieval);

  const seeded = firstNumber(/(\d+) ítems sembrados/, read('README.md'), 'README sembrados');
  assert.equal(t7 + t1 + t3 + t8 + t8ip + t15all + t3g + t9 + t4 + t10 + t4g + t5g + t17g, seeded, 'matrix topics sum != README seeded');
});

test('X4: live test and seed counts in CODEBASE and implementation_plan agree with README', () => {
  const readme = read('README.md');
  const codebase = read('CODEBASE.md');
  const plan = read('implementation_plan.md');

  const n = firstNumber(/(\d+) pruebas \/ \d+ suites/, readme, 'README pruebas');
  const m = firstNumber(/\d+ pruebas \/ (\d+) suites/, readme, 'README suites');
  const cbN = firstNumber(/`npm test` \*\*(\d+)\/\d+ en/, codebase, 'CODEBASE tests');
  const cbM = firstNumber(/`npm test` \*\*\d+\/\d+ en (\d+) suites/, codebase, 'CODEBASE suites');
  assert.equal(cbN, n, 'CODEBASE/README test counts disagree');
  assert.equal(cbM, m, 'CODEBASE/README suite counts disagree');

  const seeded = firstNumber(/(\d+) ítems sembrados/, readme, 'README sembrados');
  const eligible = firstNumber(/(\d+) ítems elegibles/, readme, 'README elegibles');
  const cbSeeded = firstNumber(/\*\*Contenido:\*\* (\d+) ítems sembrados/, codebase, 'CODEBASE sembrados');
  const cbEligible = firstNumber(/\*\*Contenido:\*\* \d+ ítems sembrados \/ (\d+) elegibles/, codebase, 'CODEBASE elegibles');
  assert.equal(cbSeeded, seeded, 'CODEBASE/README seeded counts disagree');
  assert.equal(cbEligible, eligible, 'CODEBASE/README eligible counts disagree');

  const planSection = plan.slice(
    plan.indexOf('### 1.13 Verification Evidence'),
    plan.indexOf('> **Nota histórica:**'),
  );
  const pN = firstNumber(/`npm test`: \*\*(\d+)\/\d+ en/, planSection, 'plan tests');
  const pM = firstNumber(/`npm test`: \*\*\d+\/\d+ en (\d+) suites/, planSection, 'plan suites');
  assert.equal(pN, n, 'plan/README test counts disagree');
  assert.equal(pM, m, 'plan/README suite counts disagree');

  const pSeeded = firstNumber(/confirma (\d+) sembrados \/ \d+ elegibles/, planSection, 'plan sembrados');
  const pEligible = firstNumber(/confirma \d+ sembrados \/ (\d+) elegibles/, planSection, 'plan elegibles');
  assert.equal(pSeeded, seeded, 'plan/README seeded counts disagree');
  assert.equal(pEligible, eligible, 'plan/README eligible counts disagree');
});

test('X5: agent briefs agree with README on test counts', () => {
  const n = firstNumber(/(\d+) pruebas \/ \d+ suites/, read('README.md'), 'README pruebas');
  const m = firstNumber(/\d+ pruebas \/ (\d+) suites/, read('README.md'), 'README suites');

  for (const [file, re] of [
    ['AGENTS.md', /(\d+) tests \/ (\d+) suites/],
    ['.opencode/agent/oposilab-guardian.md', /\*\*(\d+) tests \/ (\d+) suites\*\*/],
    ['.opencode/agent/oposilab-pm.md', /Baseline: (\d+) tests \/ (\d+) suites/],
  ] as const) {
    const source = read(file);
    const match = re.exec(source);
    assert.ok(match, `doc-freshness: could not parse ${file} test counts`);
    assert.equal(Number(match[1]), n, `${file}/README test counts disagree`);
    assert.equal(Number(match[2]), m, `${file}/README suite counts disagree`);
  }
});

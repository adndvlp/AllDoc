import {test} from 'node:test';
import assert from 'node:assert/strict';
import {parseBrowserRunArgs, assessBrowserRun, beforeBrowserWork, desktopCaseIds, type BrowserRunOptions} from '../scripts/lib/browser-run.ts';

const options: BrowserRunOptions = {projects: ['firefox-escritorio', 'webkit-escritorio'], smoke: false, list: false, buildOnly: false, desktop: true};
function result(ids: readonly string[] = desktopCaseIds) {
  return {errors: [], stats: {expected: ids.length * 2, unexpected: 0, flaky: 0, skipped: 0}, suites: [{file: 'practice-desktop.spec.ts', specs: ids.map(id => ({title: `[${id}] caso`, file: 'practice-desktop.spec.ts', tests: options.projects.map(projectName => ({projectName, expectedStatus: 'passed', status: 'expected', results: [{status: 'passed', retry: 0}]}))}))}]};
}

test('runner de escritorio: valores por defecto, selección y filtro como un solo argumento', () => {
  assert.deepEqual(parseBrowserRunArgs(['--desktop']), options);
  assert.deepEqual(parseBrowserRunArgs(['--desktop', '--project=webkit-escritorio', '-g', '--project=texto', '--smoke']), {...options, projects: ['webkit-escritorio'], grep: '--project=texto', smoke: true});
  for (const args of [['--project'], ['--desktop', '--project=firefox-estrecho'], ['--project=chromium'], ['-g'], ['-g', '['], ['--update-snapshots'], ['--build-only', '--list']]) assert.throws(() => parseBrowserRunArgs(args));
});

test('runner de escritorio: preflight bloqueado impide construir o iniciar un servidor', async () => {
  let calls = 0;
  await assert.rejects(beforeBrowserWork(async () => ({status: 'blocked'}), async () => {calls++;}), /preflight/i);
  assert.equal(calls, 0);
  assert.equal(await beforeBrowserWork(async () => ({status: 'ready'}), async () => {calls++; return 7;}), 7);
  assert.equal(calls, 1);
});

test('informe de escritorio: exige cada caso aprobado en ambos motores, no solo un contador favorable', () => {
  const data = result();
  assert.equal(assessBrowserRun(data, options).status, 'passed');
  data.suites[0].specs.pop(); data.stats.expected = 999;
  assert.equal(assessBrowserRun(data, options).status, 'incomplete');
});

test('informe de escritorio: rechaza omisiones, resultados ausentes, duplicados y pruebas de otro proyecto', () => {
  for (const corrupt of [
    (d: ReturnType<typeof result>) => {d.suites[0].specs[0].tests[0].results = [];},
    (d: ReturnType<typeof result>) => {d.suites[0].specs[0].tests[0].status = 'skipped';},
    (d: ReturnType<typeof result>) => {d.suites[0].specs[0].tests.push(d.suites[0].specs[0].tests[0]);},
    (d: ReturnType<typeof result>) => {d.suites[0].specs[0].tests[0].projectName = 'firefox-estrecho';},
  ]) {const data = result(); corrupt(data); assert.notEqual(assessBrowserRun(data, options).status, 'passed');}
});

test('informe de escritorio: fallo, interrupción y reintento no quedan como aprobados', () => {
  for (const status of ['failed', 'timedOut', 'interrupted']) {
    const data = result(); data.suites[0].specs[0].tests[0].results[0].status = status;
    assert.notEqual(assessBrowserRun(data, options).status, 'passed');
  }
  const data = result(); data.stats.flaky = 1;
  assert.notEqual(assessBrowserRun(data, options).status, 'passed');
});

test('informe de escritorio: smoke y filtros no acreditan la cobertura completa', () => {
  const smokeOptions = parseBrowserRunArgs(['--smoke']);
  const smoke = result(['SQL-01', 'PY-01', 'R-01', 'EXCEL-01', 'SHEETS-01', 'RUST-01']);
  for (const spec of smoke.suites[0].specs.slice(2)) spec.file = 'practice-smoke.spec.ts';
  assert.equal(assessBrowserRun(smoke, smokeOptions).status, 'passed');
  assert.equal(assessBrowserRun(smoke, options).status, 'incomplete');
  smoke.suites[0].specs.pop();
  smoke.stats.expected -= 2;
  const incomplete = assessBrowserRun(smoke, smokeOptions);
  assert.equal(incomplete.status, 'incomplete');
  assert.ok(incomplete.reasons.includes('Falta webkit-escritorio/RUST-01'));
  assert.equal(assessBrowserRun(result(['SQL-03']), {...options, grep: 'sugerencias'}).status, 'subset-passed');
  assert.equal(assessBrowserRun({errors: [], stats: {}, suites: []}, {...options, grep: 'ninguna'}).status, 'incomplete');
});

test('informe de escritorio: el diagnóstico principal identifica el fallo real antes de los casos no ejecutados', () => {
  const data = result();
  data.suites[0].specs[0].tests[1].results[0].status = 'skipped';
  data.suites[0].specs.find(spec => spec.title.startsWith('[SQL-04]'))!.tests[0].results[0].status = 'failed';
  const assessment = assessBrowserRun(data, options);
  assert.match(assessment.reasons[0], /firefox-escritorio\/SQL-04/);
  assert.notEqual(assessment.status, 'passed');
});

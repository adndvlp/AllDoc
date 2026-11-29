import {test} from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {mkdtemp, mkdir, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';

const lock = JSON.parse(await readFile(new URL('../specs/r-packages.lock.json', import.meta.url), 'utf8'));
const script = fileURLToPath(new URL('../scripts/prepare-r-runtime.mjs', import.meta.url));
const rsqlite = lock.packages.find(item => item.name === 'RSQLite');
const noDownload = 'data:text/javascript,' + encodeURIComponent(
  'globalThis.fetch = async () => new Response(null, {status: 404});',
);

test('preparar WebR recupera el RSQLite fijado aunque el origen remoto devuelva 404', async (t) => {
  const directory = await mkdtemp(join(tmpdir(), 'alldoc-r-runtime-'));
  t.after(() => rm(directory, {recursive: true, force: true}));
  await mkdir(join(directory, 'specs'));
  const lockPath = join(directory, 'specs', 'r-packages.lock.json');
  const fixture = {...lock, packages: [rsqlite]};
  await writeFile(lockPath, JSON.stringify(fixture));
  const prepare = () => spawnSync(process.execPath, ['--import', noDownload, script], {cwd: directory, encoding: 'utf8'});
  const result = prepare();
  assert.equal(result.status, 0, result.stderr);
  const cache = join(directory, '.r-packages', lock.webr, 'RSQLite_' + rsqlite.version + '.tgz');
  const bytes = await readFile(cache);
  assert.equal(createHash('sha256').update(bytes).digest('hex'), rsqlite.sha256);
  assert.deepEqual(JSON.parse(await readFile(lockPath, 'utf8')), fixture);

  await writeFile(cache, 'descarga corrupta');
  const repaired = prepare();
  assert.equal(repaired.status, 0, repaired.stderr);
  assert.deepEqual(await readFile(cache), bytes);

  await writeFile(lockPath, JSON.stringify({...fixture, packages: [{...rsqlite, sha256: '0'.repeat(64)}]}));
  const invalidPin = prepare();
  assert.equal(invalidPin.status, 1);
  assert.match(invalidPin.stderr, /RSQLite.*no coincide/);
  assert.deepEqual(await readFile(cache), bytes);
});

import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {armProfile} from './asm-arm-probe/contract.mjs';
import {fixturesForProfile} from './asm-arm-probe/fixtures.mjs';
import {pinnedLinker, prepareAssets, probeDirectory, singleAssetLimit} from './asm-browser-assets.mjs';
import {asmArmEnvironment} from '../../src/practice/adapters/asm-arm/environment.ts';

export const armProbeDirectory = fileURLToPath(new URL('../../tmp/asm-arm-browser-probe/', import.meta.url));
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');

export async function readArmProbeAssets({fetchMissing = false} = {}) {
  const path = join(armProbeDirectory, 'assets');
  const evidence = await readFile(join(path, 'toolchain.json'), 'utf8').catch(error => {
    if (error.code !== 'ENOENT') throw error;
    throw new Error('Faltan los binarios construidos de GNU as y Unicorn para el ensayo ARM');
  });
  const toolchain = JSON.parse(evidence);
  assert.deepEqual(toolchain.binutils, pinnedLinker);
  assert.equal(toolchain.gasTarget, 'arm-none-eabi');
  assert.equal(toolchain.unicornPort, 'fdfcc4fd5e7d4ceeebe6b4d65b19eea4aa655e5d');
  assert.equal(toolchain.unicornCore, '8028ec436f2d9376525352dd38ed9ed6b9f6be10');
  assert.equal(toolchain.bridgeSha256, sha256(await readFile(new URL('./asm-arm-probe/cpu.c', import.meta.url))),
    'El puente C cambió después de construir Unicorn');
  const shared = join(probeDirectory, 'assets');
  const blink = await prepareAssets(shared, {includeLinker: false, fetchMissing});
  const files = new Map();
  for (const name of ['as.elf', 'unicorn.mjs', 'unicorn.wasm', 'blinkenlib.mjs', 'blinkenlib.wasm']) {
    const vendor = name.startsWith('blinkenlib.');
    const bytes = await readFile(join(vendor ? shared : path, name));
    assert.equal(sha256(bytes), vendor ? blink.files.find(file => file.name === name)?.sha256 : toolchain.files[name], name);
    if (name.endsWith('.wasm')) assert.equal(WebAssembly.validate(bytes), true, name);
    files.set(name, bytes);
  }
  for (const name of ['frame', 'worker', 'contract']) {
    files.set(name + '.mjs', await readFile(new URL(`./asm-arm-probe/${name}.mjs`, import.meta.url)));
  }
  for (const name of ['engine', 'limits']) {
    files.set(name + '.mjs', await readFile(new URL(`./asm-browser-${name}.mjs`, import.meta.url)));
  }
  return {files, toolchain: {...toolchain, blinkRevision: blink.blinkRevision}};
}

export function assertArmPreviewEvidence(report, assets, id = 'armv6-a32') {
  const profile = armProfile(id);
  const label = profile.thumb ? 'Thumb' : 'A32';
  const fixtures = fixturesForProfile(id);
  if (report.profile !== id || report.status !== profile.status
    || !['chromium', 'firefox', 'webkit'].every(name => report.browsers?.some(browser => browser.name === name
      && browser.samples?.length === 3 && browser.samples.every(sample => sample.passed === true
        && Object.entries(fixtures).every(([key, fixture]) => {
          const outcome = sample.cases?.[key]?.outcome;
          return (fixture.expect.kind === 'assembly-error' || outcome?.model === profile.model)
            && outcome?.sourceSha256 === sha256(fixture.source)
            && Object.entries(fixture.expect).every(([field, value]) => outcome?.[field] === value);
        })
        && sample.cancelled?.outcome?.kind === 'cancelled' && sample.recovered?.outcome?.r0 === 16)))) {
    throw new Error(`Falta el ensayo ${label} aprobado en Chromium, Firefox y WebKit`);
  }
  for (const [name, bytes] of assets) {
    if (!bytes.length || bytes.length > singleAssetLimit
      || !report.assets?.some(asset => asset.name === name && asset.bytes === bytes.length && asset.sha256 === sha256(bytes))) {
      throw new Error(`El ensayo ${label} no corresponde al recurso ${name}`);
    }
  }
}

export async function publishAsmArmPreview(write) {
  const {files, toolchain} = await readArmProbeAssets();
  const profiles = ['armv6-a32', 'armv6m-thumb'];
  for (const id of profiles) {
    const report = JSON.parse(await readFile(join(armProbeDirectory, armProfile(id).report), 'utf8'));
    assertArmPreviewEvidence(report, files, id);
    assert.equal(report.toolchain?.bridgeSha256, toolchain.bridgeSha256, `El informe ${id} corresponde a otro puente C`);
  }
  files.delete('frame.mjs');
  const manifest = {version: asmArmEnvironment.version, profiles, preview: true, toolchain, files: {}};
  for (const [name, bytes] of files) {
    const sha = sha256(bytes);
    manifest.files[name] = {bytes: bytes.length, sha256: sha};
    await write(`asm-arm/${sha}/${name}`, bytes);
  }
  await write('asm-arm/manifest.json', JSON.stringify(manifest, null, 2) + '\n');
}

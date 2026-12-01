import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {armProfile} from './asm-arm-probe/contract.mjs';
import {fixturesForProfile} from './asm-arm-probe/fixtures.mjs';
import {pinnedLinker, prepareAssets, probeDirectory, singleAssetLimit} from './asm-browser-assets.mjs';
import {asmArmEnvironment, asmA64Environment} from '../../src/practice/adapters/asm-arm/environment.ts';

export const armProbeDirectory = fileURLToPath(new URL('../../tmp/asm-arm-browser-probe/', import.meta.url));
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');

export async function readArmProbeAssets({fetchMissing = false, profile = 'armv6-a32'} = {}) {
  const {a64} = armProfile(profile);
  const path = join(armProbeDirectory, a64 ? 'assets-a64' : 'assets');
  const evidence = await readFile(join(path, 'toolchain.json'), 'utf8').catch(error => {
    if (error.code !== 'ENOENT') throw error;
    throw new Error('Faltan los binarios construidos de GNU as y Unicorn para el ensayo ARM');
  });
  const toolchain = JSON.parse(evidence);
  assert.deepEqual(toolchain.binutils, pinnedLinker);
  assert.equal(toolchain.gasTarget, a64 ? 'aarch64-none-elf' : 'arm-none-eabi');
  assert.equal(toolchain.unicornPort, 'fdfcc4fd5e7d4ceeebe6b4d65b19eea4aa655e5d');
  assert.equal(toolchain.unicornCore, '8028ec436f2d9376525352dd38ed9ed6b9f6be10');
  assert.equal(toolchain.bridgeSha256,
    sha256(await readFile(new URL(a64 ? './asm-arm-probe/cpu-a64.c' : './asm-arm-probe/cpu.c', import.meta.url))),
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
  const label = profile.a64 ? 'A64' : profile.thumb ? 'Thumb' : 'A32';
  const fixtures = fixturesForProfile(id);
  const matches = (outcome, expect) => Object.entries(expect).every(([field, value]) => outcome?.[field] === value);
  if (report.profile !== id || report.status !== profile.status
    || !['chromium', 'firefox', 'webkit'].every(name => report.browsers?.some(browser => browser.name === name
      && browser.samples?.length === 3 && browser.samples.every(sample => sample.passed === true
        && Object.entries(fixtures).every(([key, fixture]) => {
          const outcome = sample.cases?.[key]?.outcome;
          return (['assembly-error', 'load-error'].includes(fixture.expect.kind) || outcome?.model === profile.model)
            && outcome?.sourceSha256 === sha256(fixture.source)
            && matches(outcome, fixture.expect);
        })
        && sample.cancelled?.outcome?.kind === 'cancelled' && matches(sample.recovered?.outcome, fixtures.edited.expect))))) {
    throw new Error(`Falta el ensayo ${label} aprobado en Chromium, Firefox y WebKit`);
  }
  for (const [name, bytes] of assets) {
    if (!bytes.length || bytes.length > singleAssetLimit
      || !report.assets?.some(asset => asset.name === name && asset.bytes === bytes.length && asset.sha256 === sha256(bytes))) {
      throw new Error(`El ensayo ${label} no corresponde al recurso ${name}`);
    }
  }
}

async function publishProfiles(write, profiles, scope, version) {
  const {files, toolchain} = await readArmProbeAssets({profile: profiles[0]});
  for (const id of profiles) {
    const report = JSON.parse(await readFile(join(armProbeDirectory, armProfile(id).report), 'utf8'));
    assertArmPreviewEvidence(report, files, id);
    assert.equal(report.toolchain?.bridgeSha256, toolchain.bridgeSha256, `El informe ${id} corresponde a otro puente C`);
  }
  files.delete('frame.mjs');
  const manifest = {version, profiles, preview: true, toolchain, files: {}};
  for (const [name, bytes] of files) {
    const sha = sha256(bytes);
    manifest.files[name] = {bytes: bytes.length, sha256: sha};
    await write(`${scope}/${sha}/${name}`, bytes);
  }
  await write(scope + '/manifest.json', JSON.stringify(manifest, null, 2) + '\n');
}

export async function publishAsmArmPreview(write, {includeA64 = false} = {}) {
  await publishProfiles(write, ['armv6-a32', 'armv6m-thumb'], 'asm-arm', asmArmEnvironment.version);
  if (includeA64) await publishProfiles(write, ['armv8a-a64'], 'asm-arm-a64', asmA64Environment.version);
}

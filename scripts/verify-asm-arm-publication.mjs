import assert from 'node:assert/strict';
import {readFile, readdir, writeFile} from 'node:fs/promises';
import {join, relative, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {setTimeout as delay} from 'node:timers/promises';
import {buildFile, filesUnder, sha256} from './lib/baseline.ts';
import {parseAsmArmSource} from './lib/asm-arm-notes.mjs';
import {armProfile} from './lib/asm-arm-probe/contract.mjs';
import {fixturesForProfile} from './lib/asm-arm-probe/fixtures.mjs';
import {asmArmExercises} from '../src/practice/adapters/asm-arm/environment.ts';

const root = new URL('../', import.meta.url);
const inventoryFile = new URL('specs/verification/asm-arm-coverage.tsv', root);
const publicPrefix = '/apuntes/lenguajes/asm-arm/';
const proofByGroup = [
  [2, 'arquitectura representacion sintaxis registros aritmetica'],
  [3, 'bits direccionamiento datos control-flujo'],
  [4, 'subrutinas pila aapcs32 herramientas proyectos'],
  [6, 'qtarmsim linux-arm'],
  [10, 'aarch64 aapcs64 linux-aarch64'],
  [12, 'bare-metal'],
  [13, 'raspberry-pi'],
  [14, 'arduino-due'],
  [15, 'extensiones'],
];
const evidenceForGroup = new Map(proofByGroup.flatMap(([point, groups]) =>
  groups.split(' ').map(group => [group, `asm-arm-point-${point}.md`])));
const previewProof = { 'armv6-a32': 'asm-arm-point-9.md', 'armv6m-thumb': 'asm-arm-point-9.md', 'armv8a-a64': 'asm-arm-point-11.md' };

function checkFor({environment, resultKind}) {
  if (resultKind.startsWith('error-')) return resultKind;
  switch (environment) {
    case 'cpu': return 'ensamblado e inspección';
    case 'qtarmsim': return 'simulador QtARMSim';
    case 'stellaris-lm3s6965': return 'firmware y emulación Stellaris';
    case 'raspi-bcm2835': return 'imagen BCM2835 y emulación del proyecto';
    case 'arduino-due': return 'imagen ATSAM3X8E y MMIO modelado en el proyecto';
    default: return 'programa Linux y resultado';
  }
}

export function armCoverage(groups, exercises) {
  const notes = new Map();
  const rows = [];
  const ids = new Set();
  function add(row) {
    assert.ok(!ids.has(row.id), 'Ejemplo repetido: ' + row.id);
    ids.add(row.id);
    rows.push(row);
  }
  for (const {key, children} of groups) {
    const evidence = evidenceForGroup.get(key);
    assert.ok(evidence, 'Falta evidencia para el grupo ' + key);
    for (const {body} of children) {
      const route = '/apuntes/' + body.id;
      assert.ok(!notes.has(route), 'Ruta repetida: ' + route);
      notes.set(route, body);
      for (const recipe of body.examples) {
        assert.equal(recipe.external, true, 'Receta pública habilitada en ARM: ' + recipe.id);
        const files = [recipe, ...(recipe.files ?? [])].map(({filename, code}) => [filename, code]);
        add({id: recipe.id, route, profile: recipe.profile, environment: recipe.environment, mode: 'entorno local',
          check: checkFor(recipe), evidence, digest: sha256(JSON.stringify(files))});
      }
    }
  }
  for (const [route, note] of notes) for (const target of note.related ?? []) {
    assert.ok(notes.has('/apuntes/' + target), `Enlace sin destino en ${route}: ${target}`);
  }
  const previewProfiles = new Set();
  for (const {concept, example, target, profile} of exercises) {
    const route = '/apuntes/' + concept;
    assert.ok(notes.has(route), 'Ficha inexistente para la vista previa: ' + route);
    assert.ok(!previewProfiles.has(profile.id), 'Borrador repetido: ' + profile.id);
    previewProfiles.add(profile.id);
    const fixture = Object.entries(fixturesForProfile(target)).find(([, item]) =>
      item.source === example.code && item.expect.kind === 'returned');
    assert.ok(fixture, 'Falta evidencia de ejecución para ' + example.id);
    assert.ok(previewProof[target], 'Falta evidencia documental para ' + target);
    add({id: example.id, route, profile: target, environment: 'cpu', mode: 'vista previa local',
      check: fixture[0], evidence: previewProof[target], digest: sha256(example.code)});
  }
  return {rows, notes};
}

export function renderArmCoverage(rows) {
  const fields = ['id', 'route', 'profile', 'environment', 'mode', 'check', 'evidence', 'digest'];
  return ['Ejemplo\tRuta\tPerfil\tEntorno\tDisponibilidad\tComprobación\tEvidencia\tSHA-256',
    ...rows.map(row => fields.map(field => row[field]).join('\t'))].join('\n') + '\n';
}

export function assertArmPage(source, note) {
  const html = source.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  assert.ok(html.includes(`data-asm-arm-concept="${note.id}"`), 'Identidad publicada incorrecta: ' + note.id);
  assert.equal([...html.matchAll(/<h1\b/g)].length, 1, 'Encabezado principal: ' + note.id);
  assert.equal([...html.matchAll(/data-asm-arm-example="/g)].length, note.examples.length, 'Recetas publicadas: ' + note.id);
  const commands = [...html.matchAll(/<summary>(Ejecutar|Inspeccionar) en tu entorno<\/summary>/g)].map(match => match[1]);
  assert.deepEqual(commands, note.examples.map(example => example.resultKind === 'inspeccion' ? 'Inspeccionar' : 'Ejecutar'),
    'Recetas locales: ' + note.id);
  assert.doesNotMatch(html, />\s*(?:Probar este ejemplo|Practicar ASM ARM)(?:<|\s)/, 'Acción integrada de ASM ARM: ' + note.id);
  const nav = html.match(/<nav\b[^>]*aria-label="Apuntes relacionados"[^>]*>([\s\S]*?)<\/nav>/)?.[1] ?? '';
  const found = [...nav.matchAll(/href="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(found, (note.related ?? []).map(target => '/apuntes/' + target), 'Enlaces publicados: ' + note.id);
  return html;
}

export function assertPublicRuntimeInventory(manifest, paths) {
  const {files, integrity, framePolicies = {}} = manifest;
  assert.ok(Array.isArray(files) && integrity, 'Inventario público de práctica incompleto');
  assert.ok(![...files, ...Object.keys(integrity), ...Object.keys(framePolicies), ...paths]
    .some(file => /^(?:asm-arm(?:-a64)?(?:\/|$)|alldoc-asm-arm[.-])/.test(file)), 'Vista previa ARM en el runtime público');
  const available = new Set(paths);
  const required = ['frame.html', 'asm/frame.html'];
  for (const id of ['sqlite', 'python', 'r', 'rust', 'excel']) {
    const file = files.find(name => name.startsWith(`alldoc-${id}.`) && name.endsWith('.js'));
    assert.ok(file, 'Falta el perfil ' + id);
    required.push(file);
  }
  if (files.includes('asm/manifest.json')) required.push('asm/manifest.json');
  for (const file of required) {
    assert.ok(available.has(file) && files.includes(file) && /^[a-f0-9]{64}$/.test(integrity[file]), 'Falta el activo ' + file);
  }
  return required;
}

async function verifyBuild(site, notes) {
  const published = new Set((await filesUnder(join(site, publicPrefix))).filter(file => file.endsWith('.html')));
  const sitemap = await readFile(join(site, 'sitemap.xml'), 'utf8');
  const indexed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]).pathname)
    .filter(path => path.startsWith(publicPrefix));
  assert.deepEqual(indexed.sort(), [...notes.keys()].sort(), 'Rutas ASM ARM en sitemap');
  const archives = new Set();
  for (const [route, note] of notes) {
    const file = await buildFile(site, route);
    assert.ok(file && published.delete(file), 'Falta HTML de ' + route);
    const html = assertArmPage(await readFile(file, 'utf8'), note);
    for (const {archive} of note.examples.filter(recipe => recipe.archive)) {
      const href = '/practice/asm-arm/' + archive;
      const packaged = await buildFile(site, href);
      assert.ok(packaged && html.includes(`href="${href}"`), 'Falta el ZIP publicado ' + href);
      assert.equal(sha256(await readFile(packaged)), sha256(await readFile(new URL('static' + href, root))), href);
      archives.add(archive);
    }
  }
  assert.deepEqual([...published], [], 'HTML de ASM ARM fuera del catálogo');
  const files = await readdir(join(site, 'practice/asm-arm'));
  assert.deepEqual(files.sort(), [...archives].sort(), 'Archivos públicos de práctica de ASM ARM');
  return archives.size;
}

async function verifyPreview() {
  const {armProbeDirectory, assertArmPreviewEvidence, readArmProbeAssets} = await import('./lib/asm-arm-preview-assets.mjs');
  for (const profile of Object.keys(previewProof)) {
    const {files, toolchain} = await readArmProbeAssets({profile});
    const report = JSON.parse(await readFile(join(armProbeDirectory, armProfile(profile).report), 'utf8'));
    assertArmPreviewEvidence(report, files, profile);
    assert.equal(report.toolchain?.bridgeSha256, toolchain.bridgeSha256, profile);
    const browsers = report.browsers.map(browser => `${browser.name}: ${browser.samples.length} tamaños`);
    console.log(profile + ' · ' + browsers.join(', '));
  }
}

export async function smokeProduction(notes, site, runtime, request = fetch) {
  assert.equal(site.protocol, 'https:');
  assert.equal(runtime.protocol, 'https:');
  assert.notEqual(site.origin, runtime.origin);
  const route = publicPrefix + 'extensiones/neon';
  for (let attempt = 1; ; attempt++) {
    try {
      const page = await request(new URL(route, site), {signal: AbortSignal.timeout(10000)});
      assert.equal(page.status, 200, route);
      assertArmPage(await page.text(), notes.get(route));
      const response = await request(new URL('/runtime-manifest.json', runtime), {signal: AbortSignal.timeout(10000)});
      assert.equal(response.status, 200, 'Manifiesto del runtime publicado');
      const manifest = await response.json();
      assertPublicRuntimeInventory(manifest, manifest.files);
      assert.ok(manifest.files.includes('asm/manifest.json'), 'Falta el motor x86/x64 publicado');
      return;
    } catch (error) {
      if (attempt === 4) throw error;
      await delay(3000);
    }
  }
}

async function main(args) {
  const {groups} = parseAsmArmSource(await readFile(new URL('specs/asm-arm.md', root), 'utf8'));
  const {rows, notes} = armCoverage(groups, asmArmExercises);
  for (const evidence of new Set(rows.map(row => row.evidence))) {
    assert.ok((await readFile(new URL(evidence, inventoryFile), 'utf8')).startsWith('# ASM ARM'), evidence);
  }
  const inventory = renderArmCoverage(rows);
  if (args.includes('--write-inventory')) {
    await writeFile(inventoryFile, inventory);
    return;
  }
  assert.equal(await readFile(inventoryFile, 'utf8'), inventory, 'Inventario ASM ARM desactualizado');
  if (args.includes('--production')) {
    await smokeProduction(notes, new URL(process.env.SITE_URL), new URL(process.env.PRACTICE_ORIGIN));
    console.log('Smoke de producción ASM ARM: ficha NEON y manifiesto público verificados.');
    return;
  }
  const [site = 'build', runtime] = args.filter(arg => !arg.startsWith('--'));
  const archives = await verifyBuild(resolve(site), notes);
  if (runtime) {
    const location = resolve(runtime);
    const manifest = JSON.parse(await readFile(join(location, 'runtime-manifest.json'), 'utf8'));
    const required = assertPublicRuntimeInventory(manifest, (await filesUnder(location)).map(file => relative(location, file)));
    for (const asset of required) assert.equal(sha256(await readFile(join(location, asset))), manifest.integrity[asset], asset);
  }
  if (args.includes('--preview-evidence')) await verifyPreview();
  console.log(`ASM ARM · ${groups.length} grupos · ${notes.size} fichas · ${rows.length} ejemplos inventariados · ${archives} ZIP.`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main(process.argv.slice(2));

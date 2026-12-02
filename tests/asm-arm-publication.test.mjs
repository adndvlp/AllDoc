import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {test} from 'node:test';
import {parseAsmArmSource} from '../scripts/lib/asm-arm-notes.mjs';
import {armCoverage, assertArmPage, assertPublicRuntimeInventory, renderArmCoverage, smokeProduction}
  from '../scripts/verify-asm-arm-publication.mjs';
import {asmArmExercises} from '../src/practice/adapters/asm-arm/environment.ts';

const {groups} = parseAsmArmSource(await readFile(new URL('../specs/asm-arm.md', import.meta.url), 'utf8'));

test('el inventario cubre las recetas y exige una prueba del fuente exacto de cada vista previa', async () => {
  const {rows, notes} = armCoverage(groups, asmArmExercises);
  assert.equal(notes.size, 225);
  assert.equal(rows.filter(row => row.mode === 'entorno local').length, 269);
  assert.equal(rows.filter(row => row.mode === 'vista previa local').length, 11);
  assert.equal(renderArmCoverage(rows),
    await readFile(new URL('../specs/verification/asm-arm-coverage.tsv', import.meta.url), 'utf8'));
  const [exercise, ...rest] = asmArmExercises;
  assert.throws(() => armCoverage(groups, [{...exercise, example: {...exercise.example, code: 'bx lr'}}, ...rest]),
    /Falta evidencia de ejecución.*arm1176-cpu/);
  assert.throws(() => armCoverage([...groups, groups[0]], asmArmExercises), /Ruta repetida/);
  assert.throws(() => armCoverage(groups, [{...exercise, concept: 'lenguajes/asm-arm/inexistente'}]), /Ficha inexistente/);
});

test('el HTML público conserva el destino de los enlaces y excluye la ejecución integrada de ARM', () => {
  const note = {id: 'lenguajes/asm-arm/extensiones/neon', related: ['lenguajes/asm-arm/extensiones/rendimiento'],
    examples: [{title: 'Sumar cuatro carriles'}]};
  const html = `<h1>NEON</h1><section data-asm-arm-concept="${note.id}">
    <article data-asm-arm-example="Sumar cuatro carriles"><summary>Ejecutar en tu entorno</summary></article>
    <nav aria-label="Apuntes relacionados"><a href="/apuntes/${note.related[0]}">Rendimiento</a></nav></section>`;
  assert.doesNotThrow(() => assertArmPage(html, note));
  assert.throws(() => assertArmPage(html.replace('/rendimiento', '/perdido'), note), /Enlaces publicados/);
  assert.throws(() => assertArmPage(html.replace('</section>', '<button>Probar este ejemplo</button></section>'), note),
    /Acción integrada de ASM ARM/);
});

test('el runtime público conserva los perfiles existentes y detecta cualquier activo de la vista previa ARM', () => {
  const files = ['frame.html', 'asm/frame.html', ...['sqlite', 'python', 'r', 'rust', 'excel']
    .map(id => `alldoc-${id}.0123abcd.js`)];
  const manifest = {files, integrity: Object.fromEntries(files.map(file => [file, 'a'.repeat(64)]))};
  assert.doesNotThrow(() => assertPublicRuntimeInventory(manifest, files));
  assert.throws(() => assertPublicRuntimeInventory(manifest, [...files, 'asm-arm-a64/frame.html']), /Vista previa ARM/);
  assert.throws(() => assertPublicRuntimeInventory({...manifest, files: files.filter(file => !file.includes('sqlite'))}, files),
    /Falta el perfil sqlite/);
});

test('el smoke consulta la misma página y el manifiesto público en dos orígenes', async () => {
  const site = new URL('https://all.example');
  const runtime = new URL('https://run.example');
  const note = {id: 'lenguajes/asm-arm/extensiones/neon', examples: [{title: 'NEON'}]};
  const path = '/apuntes/' + note.id;
  const files = ['frame.html', 'asm/frame.html', 'asm/manifest.json',
    ...['sqlite', 'python', 'r', 'rust', 'excel'].map(id => `alldoc-${id}.0123abcd.js`)];
  const manifest = {files, integrity: Object.fromEntries(files.map(file => [file, 'b'.repeat(64)]))};
  const calls = [];
  await smokeProduction(new Map([[path, note]]), site, runtime, async url => {
    calls.push(url.href);
    return url.origin === site.origin
      ? new Response(`<h1>NEON</h1><section data-asm-arm-concept="${note.id}">
          <div data-asm-arm-example="NEON"><summary>Ejecutar en tu entorno</summary></div></section>`)
      : Response.json(manifest);
  });
  assert.deepEqual(calls, [site.origin + path, runtime.origin + '/runtime-manifest.json']);
  await assert.rejects(smokeProduction(new Map(), site, site, () => assert.fail('Petición prematura')));
});

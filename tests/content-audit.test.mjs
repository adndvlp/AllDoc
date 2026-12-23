import assert from 'node:assert/strict';
import test from 'node:test';
import {spawnSync} from 'node:child_process';
import {cp, mkdtemp, mkdir, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import {readContent} from '../scripts/content/validate.mjs';
import {auditContent} from '../scripts/content/audit.mjs';
import {ficha} from './fixtures/content/desde-cero.mjs';

// Una tecnología con dos fichas propias y una compartida montada. Cumple las siete reglas.
const header = fields => '---\n' + Object.entries(fields).map(([key, value]) => key + ': ' + value).join('\n') + '\n---\n';
const caja = (fuera, dentro) => ['```diagrama', 'tipo: contenedor', 'nodos:', `  - {id: fuera, rotulo: ${fuera}}`,
  `  - {id: dentro, rotulo: ${dentro}, dentro: fuera}`, `descripcion: ${fuera} contiene ${dentro}.`, '```'].join('\n');
const barras = (titulo, pares) => ['```grafica', 'tipo: barras', 'titulo: ' + titulo, 'valores:',
  ...pares.map(([label, value]) => `  - [${label}, ${value}]`), '```'].join('\n');
const tablas = 'matematicas/hojas/tablas/';
const definicion = tablas + 'definicion.md', total = tablas + 'total.md';
const base = {
  'matematicas/_area.md': header({version: 1, titulo: 'Matemáticas', orden: 50}) + '\nAprende con números.\n',
  'matematicas/hojas/_technology.md': header({titulo: 'Hojas', orden: 10}),
  [tablas + '_group.md']: header({titulo: 'Tablas', orden: 10}),
  [definicion]: ficha({titulo: 'Tablas', orden: 10, ensena: 'tabla', terminos: ['tabla', 'tablas'], objetivo: 'Reconocer una tabla.',
    idea: 'Una tabla ordena datos en renglones.\n\n' + caja('Tabla de compras', 'Compra de pan'),
    ejemplo: 'Anota dos compras.\n\n' + barras('Unidades compradas', [['Pan', 2], ['Leche', 1]]),
    resultado: 'Cada compra ocupa un renglón.', recordar: 'Un renglón guarda una sola compra.'}),
  [tablas + 'columna.md']: header({monta: 'base/columna', orden: 20}),
  [total]: ficha({titulo: 'Total', orden: 30, ensena: 'total', objetivo: 'Calcular un total.',
    idea: 'El total de una columna suma sus números.\n\n' + barras('Precios y total', [['Precio 1', 3], ['Precio 2', 5], ['Total', 8]]),
    ejemplo: 'Suma los precios de la columna.\n\n' + caja('Columna de precios', 'Precio 3'),
    resultado: 'El total es 8 porque 3 + 5 = 8.', recordar: 'Sumar todos los números da el total.'}),
  '_compartidas/base/columna.md': ficha({titulo: 'Columna', ensena: 'columna', terminos: ['columna', 'columnas'], objetivo: 'Reconocer una columna.',
    idea: 'Una columna es una lista vertical de datos.\n\n' + caja('Columna de precios', 'Precio 5'),
    ejemplo: 'Escribe tres precios uno debajo de otro.\n\n' + barras('Precios', [['Primero', 3], ['Segundo', 5], ['Tercero', 8]]),
    resultado: 'Los tres precios forman una columna.', recordar: 'Una columna va de arriba abajo.'}),
};

async function write(root, files) {
  for (const [path, text] of Object.entries(files)) {
    if (text === null) continue;
    await mkdir(dirname(join(root, path)), {recursive: true});
    await writeFile(join(root, path), text);
  }
}
async function build(changes = {}) {
  const root = await mkdtemp(join(tmpdir(), 'alldoc-auditoria-'));
  try {
    await write(root, {...base, ...changes});
    return await readContent(root, {requireViews: false});
  } finally {
    await rm(root, {recursive: true, force: true});
  }
}
const audited = async (changes, query = 'matematicas') => auditContent(await build(changes), query);
const lineOf = (text, line) => text.split('\n').indexOf(line) + 1;
const errors = result => result.errors.join('\n');

test('una ruta que cumple las siete reglas pasa sin errores ni avisos', async () => {
  const content = await build();
  const result = auditContent(content, 'matematicas');
  assert.deepEqual([result.errors, result.warnings], [[], []]);
  assert.match(result.report, /^Auditoría desde cero · matematicas · 2 fichas · 2 en el contrato · 0 pendientes · 0 errores · 0 avisos\./);
  assert.match(result.report, /\nmatematicas\/hojas · 2 fichas · 2 en el contrato · 0 pendientes/);
  assert.match(auditContent(content, 'hojas/tablas').report, /\ncontent\/matematicas\/hojas\/tablas\/total\.md · en el contrato/);
  assert.match(auditContent(content, '_compartidas').report, /· 1 ficha · 1 en el contrato · 0 pendientes · 0 errores/);
});

test('A1 · una sección que falta se señala con archivo y línea', async () => {
  const text = base[total].replace(/## Comprueba[\s\S]*?(?=## Error frecuente)/, '');
  assert.match(errors(await audited({[total]: text})), /^content\/matematicas\/hojas\/tablas\/total\.md:\d+:\d+ · A1 · Falta ## Comprueba\./m);
  const report = (await audited({[total]: text}, 'hojas/tablas/total')).report;
  assert.match(report, /total\.md · en el contrato · 1 error/);
});

test('A2 · una idea o un ejemplo sin maqueta fallan en su encabezado', async () => {
  const idea = base[total].replace(/\n\n```grafica[\s\S]*?```/, '');
  assert.match(errors(await audited({[total]: idea})),
    new RegExp(`total\\.md:${lineOf(idea, '## Idea intuitiva')}:1 · A2 · La idea intuitiva no tiene maqueta`));
  const example = base[total].replace(/\n\n```diagrama[\s\S]*?```/, '');
  const result = errors(await audited({[total]: example}));
  assert.match(result, new RegExp(`total\\.md:${lineOf(example, '## Ejemplo')}:1 · A2 · El ejemplo no tiene maqueta`));
  // Una tabla Markdown no es una maqueta.
  assert.match(errors(await audited({[total]: example.replace('Suma los precios de la columna.',
    'Suma los precios de la columna.\n\n| Precio |\n| --- |\n| 3 |')})), /A2 · El ejemplo no tiene maqueta/);
});

test('A3 · un concepto que nadie enseña antes sugiere montar su ficha compartida', async () => {
  const celda = ficha({titulo: 'Celda', ensena: 'celda', terminos: ['celda', 'celdas'], objetivo: 'Reconocer una celda.',
    idea: 'Una celda es una casilla.\n\n' + caja('Renglón de compras', 'Casilla de pan'),
    ejemplo: 'Señala una casilla.\n\n' + barras('Casillas', [['Pan', 1]]), resultado: 'La casilla queda señalada.',
    recordar: 'Cada casilla guarda un dato.'});
  const uses = base[total].replace('El total es 8 porque', 'La última celda muestra 8 porque');
  const text = errors(await audited({[total]: uses, '_compartidas/base/celda.md': celda}));
  assert.match(text, new RegExp(`total\\.md:${lineOf(uses, 'La última celda muestra 8 porque 3 + 5 = 8.')}:\\d+ · A3 · Usas «celda».*monta: base/celda`));
  const fixed = await audited({[total]: uses, '_compartidas/base/celda.md': celda, [tablas + 'celda.md']: header({monta: 'base/celda', orden: 25})});
  assert.deepEqual(fixed.errors, []);
});

test('A4 · usar un concepto posterior falla salvo que se declare en anticipa', async () => {
  const early = base[definicion].replace('Cada compra ocupa un renglón.', 'Cada compra ocupa un renglón y suma al total.');
  assert.match(errors(await audited({[definicion]: early})), /definicion\.md:\d+:\d+ · A4 · Usas «total» antes de enseñarlo/);
  const ahead = early.replace('ensena: tabla', 'anticipa: [total]\nensena: tabla');
  assert.deepEqual((await audited({[definicion]: ahead})).errors, []);
});

test('A5 · «Para recordar» no copia otra línea y no hay frases de relleno', async () => {
  const copy = base[total].replace('Sumar todos los números da el total.', 'El total es 8 porque 3 + 5 = 8.');
  const recordar = copy.split('\n').lastIndexOf('El total es 8 porque 3 + 5 = 8.') + 1;
  assert.match(errors(await audited({[total]: copy})),
    new RegExp(`total\\.md:${recordar}:1 · A5 · «Para recordar» copia una línea de la ficha: «El total es 8 porque 3 \\+ 5 = 8\\.»`));
  const filler = base[total].replace('El total es 8 porque', 'Como puedes ver, el total es 8 porque');
  assert.match(errors(await audited({[total]: filler})),
    new RegExp(`total\\.md:${lineOf(filler, 'Como puedes ver, el total es 8 porque 3 + 5 = 8.')}:1 · A5 · Quita la frase de relleno «como puedes ver»`));
});

test('A6 · la jerga sin explicar es un aviso que no bloquea', async () => {
  const sentence = 'Suma los precios como pide Juan, sin `bytecode` ni dataset, y mira cada Precio de la Tabla en la barra de fórmulas (Formula Bar).';
  const jargon = base[total].replace('Suma los precios de la columna.', sentence);
  const result = await audited({[total]: jargon});
  assert.deepEqual(result.errors, []);
  const warnings = result.warnings.join('\n');
  const line = lineOf(jargon, sentence);
  for (const word of ['Juan', 'bytecode', 'dataset']) assert.match(warnings, new RegExp(`total\\.md:${line}:\\d+ · A6 · «${word}» no se explica en esta ruta`));
  // «Precio» aparece en la maqueta y el nombre en inglés va entre paréntesis, como pide §3.
  // «Tabla» es el término «tabla» con mayúscula, como un nombre de menú: también se resuelve.
  assert.doesNotMatch(warnings, /«(?:Precio|Tabla|Formula|Bar)»/);
  assert.match(result.report, /0 errores · 3 avisos/);
  // Mostrar la palabra en un bloque de código no la explica.
  const shown = jargon.replace('Suma los precios como', '```text\nbytecode\n```\n\nSuma los precios como');
  assert.match((await audited({[total]: shown})).warnings.join('\n'), /A6 · «bytecode»/);
  assert.deepEqual((await audited({})).warnings, []);
});

test('A7 · las cifras coinciden con el libro registrado del que dicen venir', async () => {
  const ventas = filas => ['```datos', 'tablas:', '  - nombre: ventas', '    fuente: excel-ventas@1/Sales', '    columnas: [order_id, amount]',
    '    filas: ' + filas, 'descripcion: Dos ventas del libro.', '```'].join('\n');
  const visual = caja('Columna de precios', 'Precio 3');
  assert.deepEqual((await audited({[total]: base[total].replace(visual, ventas('[[101, 200], [102, 300]]'))})).errors, []);
  assert.match(errors(await audited({[total]: base[total].replace(visual, ventas('[[101, 200], [102, 350]]'))})),
    /total\.md:\d+:\d+ · A7 · datos · La fila 2 de «ventas» no está en excel-ventas@1\/Sales/);
  const canales = valores => ['```grafica', 'tipo: barras', 'titulo: Ventas completadas por canal', 'valores:', ...valores,
    'fuente: {datos: excel-ventas@1, pestana: Sales, etiqueta: channel, valor: amount, filtro: {status: completed}}', '```'].join('\n');
  const good = canales(['  - [Online, 800]', '  - [Store, 400]']);
  assert.deepEqual((await audited({[total]: base[total].replace(visual, good)})).errors, []);
  assert.match(errors(await audited({[total]: base[total].replace(visual, canales(['  - [Online, 900]', '  - [Store, 400]']))})),
    /A7 · grafica · La barra «Online» vale 900, pero la suma de amount en excel-ventas@1\/Sales es 800/);
});

test('A7 · un resultado ejecutable coincide con la salida registrada del motor', async () => {
  const program = (code, output) => base[total]
    .replace('Suma los precios de la columna.', 'Suma los precios de la columna.\n\n```python\n' + code + '\n```')
    .replace('El total es 8 porque 3 + 5 = 8.', 'El total es 8 porque 3 + 5 = 8.\n\n```text\n' + output + '\n```');
  const record = (key = 'tablas/total/ejemplo') => JSON.stringify({motor: 'Python 3.12', salidas: {[key]: {codigo: 'print(3 + 5)', salida: '8'}}}, null, 2);
  const outputs = 'matematicas/hojas/_salidas.json';
  assert.deepEqual((await audited({[total]: program('print(3 + 5)', '8'), [outputs]: record()})).errors, []);
  assert.match(errors(await audited({[total]: program('print(3 + 5)', '9'), [outputs]: record()})),
    /total\.md:\d+:1 · A7 · El resultado no coincide con la salida de Python 3\.12 registrada en content\/matematicas\/hojas\/_salidas\.json/);
  assert.match(errors(await audited({[total]: program('print(3 + 6)', '9'), [outputs]: record()})), /A7 · El código del ejemplo cambió/);
  assert.match(errors(await audited({[total]: program('print(3 + 5)', '8'), [outputs]: record('tablas/total/otro')})),
    /_salidas\.json:\d+:\d+ · A7 · La salida registrada «tablas\/total\/otro» no corresponde/);
});

test('las fichas especializadas aparecen como pendientes y las consultas acotan la selección', async () => {
  const content = await build();
  const count = content.legacy.concepts.filter(concept => concept.topicId === 'java').length;
  assert.match(auditContent(content, 'java').report,
    new RegExp(`^Auditoría desde cero · lenguajes/java · ${count} fichas · 0 en el contrato · ${count} pendientes · 0 errores · 0 avisos\\.`));
  assert.match(auditContent(content, 'sql/select').report, /\nanalisis-de-datos\/sql\/select · pendiente · A1 · Ficha especializada sin capa didáctica \(G7\)/);
  assert.match(auditContent(content, 'pandas').report, /· 1 ficha · 0 en el contrato · 1 pendiente/);
  assert.throws(() => auditContent(content, 'inventada'), /No se encontró inventada/);
});

test('las plantillas cumplen el contrato completo', async () => {
  const result = auditContent(await readContent('plantillas/contenido'), 'matematicas');
  assert.deepEqual([result.errors, result.warnings], [[], []]);
  assert.match(result.report, /1 ficha · 1 en el contrato · 0 pendientes/);
  // ficha.md y ficha-visual.md copiadas en el grupo de la muestra, después de su definición.
  const root = await mkdtemp(join(tmpdir(), 'alldoc-auditoria-plantillas-'));
  try {
    await cp('plantillas/contenido', root, {recursive: true});
    const group = join(root, 'matematicas/aritmetica/dobles');
    await cp('plantillas/ficha.md', join(group, 'precio.md'));
    await writeFile(join(group, 'comparar.md'), (await readFile('plantillas/ficha-visual.md', 'utf8')).replace('orden: 20', 'orden: 30'));
    const copies = auditContent(await readContent(root), 'aritmetica/dobles');
    assert.deepEqual([copies.errors, copies.warnings], [[], []]);
    assert.match(copies.report, /3 fichas · 3 en el contrato/);
  } finally {
    await rm(root, {recursive: true, force: true});
  }
});

test('content:audit falla con los errores y content:review es su alias', async () => {
  const root = await mkdtemp(join(tmpdir(), 'alldoc-auditoria-cli-'));
  try {
    await write(join(root, 'content'), {...base, [total]: base[total].replace(/\n\n```grafica[\s\S]*?```/, '')});
    const run = command => spawnSync(process.execPath, ['--disable-warning=MODULE_TYPELESS_PACKAGE_JSON', '--experimental-strip-types',
      'scripts/content/cli.mjs', command, 'matematicas', '--root', root], {encoding: 'utf8'});
    const audit = run('audit'), review = run('review');
    assert.equal(audit.status, 1);
    assert.match(audit.stdout, /A2 · La idea intuitiva no tiene maqueta/);
    assert.equal(review.stdout, audit.stdout);
  } finally {
    await rm(root, {recursive: true, force: true});
  }
});

test('sobre el contenido actual no hay errores y cada ficha está en el contrato o pendiente', () => {
  const result = spawnSync(process.execPath, ['--disable-warning=MODULE_TYPELESS_PACKAGE_JSON', '--experimental-strip-types',
    'scripts/content/cli.mjs', 'audit'], {encoding: 'utf8'});
  assert.equal(result.status, 0, result.stderr);
  // La base de G4 eran 6.848 fichas pendientes. Cada grupo reescrito pasa fichas al contrato y suma las compartidas.
  const [, total, done, pending] = /^Auditoría desde cero · todo el contenido · (\d+) fichas · (\d+) en el contrato · (\d+) pendientes · 0 errores/.exec(result.stdout) ?? [];
  assert.ok(total, result.stdout.slice(0, 300));
  assert.equal(Number(done) + Number(pending), Number(total));
  assert.ok(Number(total) >= 6848);
});

test('cada grupo cerrado en G6 y G8 conserva sus fichas y cumple el contrato entero', async () => {
  const registro = JSON.parse(await readFile('tests/fixtures/content/grupos-g8.json', 'utf8'));
  const content = await readContent();
  // Una auditoría por tecnología permite verificar cada grupo sin releer los miles de archivos por cada uno.
  for (const [tool, groups] of Object.entries(registro)) {
    const {report, errors} = auditContent(content, tool);
    assert.deepEqual(errors, []);
    const lines = report.split('\n');
    for (const [group, count] of Object.entries(groups)) {
      const path = tool + '/' + group;
      const line = lines.find(item => item.startsWith(path + ' · '));
      assert.equal(line, path + ' · ' + count + (count === 1 ? ' ficha' : ' fichas') + ' · ' + count + ' en el contrato · 0 pendientes', path);
    }
  }
});

test('el informe de una ficha de curso pendiente señala la plantilla que hay que sustituir', async () => {
  const content = await readContent();
  const file = content.tree.files.find(item => item.meta?.plantilla === 'curso');
  assert.ok(file);
  assert.ok(auditContent(content, file.id).report.includes(file.file + ' · pendiente · A1 · Lleva plantilla: curso'));
});

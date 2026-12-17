import {databricksCurriculum} from '../src/content/databricks-curriculum.ts';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFile} from 'node:fs/promises';
import JSZip from 'jszip';
import {catalog,getTopics} from '../src/content/catalog.ts';
import {entries} from '../src/content/search-index.ts';
import {searchEntries} from '../src/lib/search.ts';
import {resolvePracticeContext} from '../src/practice/context.ts';

test('Databricks publica 231 fichas en 27 grupos de Plataformas de datos', async () => {
  const platforms = catalog.find(area => area.id === 'analisis-de-datos')!.items.find(item => item.kind === 'group' && item.id === 'plataformas-de-datos');
  assert.ok(platforms?.kind === 'group');
  const topic = platforms.items.find(item => item.id === 'databricks');
  assert.ok(topic?.sections && topic.sections.length >= 27);
  assert.ok(topic.concepts.length >= 231);
  const indexed = new Map(entries.map(entry => [entry.id, entry.href]));
  const formats = {sql: 0, python: 0, bash: 0, yaml: 0, steps: 0};
  for (const group of topic.sections) {
    assert.equal(group.collapsed, true);
    assert.equal(group.concepts[0].label, 'Definición');
    for (const note of group.concepts) {
      assert.equal(indexed.get(note.id), note.slug);
      assert.equal(resolvePracticeContext(note.slug), null);
    }
    const originalGroup=databricksCurriculum.find(item=>item.key===group.id);
    if (!originalGroup) continue;
    const {notes} = await import(`../src/content/notes/databricks/${group.id}.ts`) as {notes: {examples: {
      code: string; steps?: string[]; language?: 'sql' | 'python' | 'bash' | 'yaml'; external: boolean;
    }[]}[]};
    for (const {examples} of notes) {
      for (const example of examples) {
        assert.equal(example.external, true);
        if (example.language) {
          assert.ok(example.code);
          formats[example.language]++;
        } else {
          assert.equal(example.code, '');
          assert.ok(example.steps?.length);
          formats.steps++;
        }
      }
    }
  }
  assert.deepEqual(formats, {sql: 85, python: 47, bash: 4, yaml: 1, steps: 94});
  assert.equal(searchEntries(entries, 'Databricks COPY INTO cargar pedidos CSV')[0]?.id,
    'analisis-de-datos/databricks/ingesta-de-datos/copy-into');
});

test('el laboratorio conserva el SQL, el notebook y la preparación opcional de archivos CSV', async () => {
  const spec = await readFile('specs/databricks.md', 'utf8');
  const data = spec.split('## Datos compartidos\n')[1].split(/\n## /)[0];
  const zip = await JSZip.loadAsync(await readFile('static/practice/databricks/databricks-laboratorio.zip'), {checkCRC32: true});
  const prefix = 'databricks-laboratorio/';
  assert.deepEqual(Object.keys(zip.files).sort(), ['preparar-archivos.py', 'preparar-notebook.py', 'preparar.sql'].map(name => prefix + name));
  const sql = await zip.file(prefix + 'preparar.sql')!.async('string');
  const notebook = await zip.file(prefix + 'preparar-notebook.py')!.async('string');
  assert.equal(sql, /^\x60{3}sql\n([\s\S]+?)\n\x60{3}$/m.exec(data)?.[1] + '\n');
  assert.equal(notebook, /^\x60{3}python\n([\s\S]+?)\n\x60{3}$/m.exec(data)?.[1] + '\n');
  const files = await zip.file(prefix + 'preparar-archivos.py')!.async('string');
  assert.match(files, /spark\.sql\('CREATE VOLUME IF NOT EXISTS lab_files'\)/);
  assert.match(files, /alldoc_lab\/lab_files\/orders_csv/);
  assert.match(files, /spark\.table\('orders'\).*\.csv\(ruta\)/);
  assert.match(execFileSync(process.execPath, ['scripts/prepare-databricks-notes.mjs', '--check'], {encoding: 'utf8'}), new RegExp('\\b' + getTopics('analisis-de-datos').find(node=>node.id==='databricks')!.concepts.length + ' fichas'));
});

import {layered, specialized} from './fixtures/content/reference.ts';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile, readdir} from 'node:fs/promises';
import path from 'node:path';
import {catalog, getTopics, buildCatalog, countConcepts, type AreaDefinition} from '../src/content/catalog.ts';
import {areas} from '../src/content/areas.ts';
import {isSharedConcept} from '../src/content/model.ts';
import {concepts, getConcept, getConceptsForTopic, docsBasePath, type ConceptMeta} from '../src/content/concepts.ts';
import {entries, buildSearchIndex} from '../src/content/search-index.ts';
import {searchKeywords} from '../src/content/search-keywords.ts';
import {getSqlConcept, sqlConcepts} from '../src/content/sql.ts';
import {createSidebars} from '../src/lib/catalog-sidebar.ts';
import {parseConceptFrontMatter} from '../src/lib/concept-front-matter.ts';
import {searchEntries} from '../src/lib/search.ts';

test('el catálogo incluye Lenguajes y conserva las herramientas en su grupo y orden', () => {
  const historical = ['analisis-de-datos', 'desarrollo-web', 'ia', 'lenguajes'];
  assert.deepEqual(catalog.map(area => area.id).filter(id => historical.includes(id)), historical);
  const tools = [
    'Excel', 'Google Sheets', 'Power Query', 'SQL', 'Pandas', 'openpyxl', 'NumPy', 'SciPy', 'Matplotlib', 'Seaborn',
    'SQLAlchemy', 'sqlite3', 'mysql-connector-python', 'psycopg', 'requests', 'httpx', 'json', 'R', 'Power BI', 'Tableau',
    'dbt', 'Alteryx', 'Apache Spark (PySpark)', 'Apache Airflow', 'Databricks', 'Snowflake',
  ];
  assert.deepEqual(getTopics('analisis-de-datos').map(t => t.label).filter(label => tools.includes(label)), tools);
  const groups = catalog.find(area => area.id === 'analisis-de-datos')!.items.filter((item) => item.kind === 'group');
  assert.deepEqual(groups.map((group) => [group.label, group.items.map((topic) => topic.label)]), [
    ['Hojas de cálculo', ['Excel', 'Google Sheets']],
    ['Tablas y archivos', ['Pandas', 'openpyxl']],
    ['Cálculo científico', ['NumPy', 'SciPy']],
    ['Visualización', ['Matplotlib', 'Seaborn']],
    ['Conexiones SQL', ['SQLAlchemy', 'sqlite3', 'mysql-connector-python', 'psycopg']],
    ['Peticiones y formatos', ['requests', 'httpx', 'json']],
    ['Transformación de datos', ['dbt', 'Alteryx']],
    ['Plataformas de datos', ['Databricks', 'Snowflake']],
  ]);
  const languageTools = ['SQL', 'R', 'Rust', 'ASM x86/x64', 'ASM ARM', 'C', 'C++', 'C#', 'Go', 'Java'];
  assert.deepEqual(getTopics('lenguajes').map(t => t.label).filter(label => languageTools.includes(label)), languageTools);
  for (const area of areas) {
    const members = concepts.filter(c => c.areaId === area.id || (area.id === 'lenguajes'
      && c.areaId === 'analisis-de-datos' && ['sql', 'r'].includes(c.topicId)));
    assert.equal(countConcepts(catalog.find(a => a.id === area.id)!.items), members.length);
    assert.equal(area.available, members.length > 0);
    if (members.length) assert.ok(area.status.endsWith(' · ' + members.length + (members.length === 1 ? ' concepto' : ' conceptos')));
    else assert.equal(area.status, 'Por explorar');
  }
});

test('el sidebar deriva del catálogo, conserva categorías contraídas y solo enlaza conceptos', () => {
  const sidebars = createSidebars(catalog);
  assert.ok(sidebars.analisisDeDatos && sidebars.lenguajes);
  assert.deepEqual(Object.keys(sidebars), catalog.filter(area => area.items.length).map(area => area.sidebarId));
  const items = sidebars.analisisDeDatos;
  assert.deepEqual(items.map((item) => item.label), catalog.find(area => area.id === 'analisis-de-datos')!.items.map((item) => item.label));
  const check = (item: (typeof items)[number]) => {
    assert.equal(item.collapsed, true);
    assert.equal(item.collapsible, true);
    assert.equal(item.link, undefined);
    assert.ok(Array.isArray(item.items));
    for (const child of item.items) {
      if (typeof child === 'object' && child.type === 'category') check(child);
    }
  };
  items.forEach(check);
  const sqlGroups=items.find(item=>item.label==='SQL')!.items;
  assert.ok(Array.isArray(sqlGroups));
  assert.ok(sqlGroups.length >= 34);
  assert.deepEqual(sqlGroups.flatMap((g:any)=>g.items.map((leaf:any)=>leaf.id)),getConceptsForTopic('analisis-de-datos','sql').map(c=>c.docId??c.id));
  const files = items.find((item) => item.label === 'Tablas y archivos')!;
  assert.ok(Array.isArray(files.items));
  const pandas = files.items.find((item) => typeof item === 'object' && item.type === 'category' && item.label === 'Pandas');
  assert.ok(pandas && typeof pandas === 'object' && pandas.type === 'category');
  assert.ok(Array.isArray(pandas.items));
  assert.ok(pandas.items.length >= 33);
  assert.deepEqual(pandas.items.flatMap(group => typeof group === 'object' && group.type === 'category' && Array.isArray(group.items)
    ? group.items.flatMap(leaf => typeof leaf === 'object' && leaf.type === 'doc' ? [leaf.id] : []) : []),
  getConceptsForTopic('analisis-de-datos', 'pandas').map(concept => concept.id));
  const empty = buildCatalog(otherAreas, []);
  assert.deepEqual(countConcepts(empty[1].items), 0);
  assert.deepEqual(createSidebars(empty).web[0].items, [{type: 'html', value: '<span class="sidebar-empty-note">Sin apuntes todavía</span>', defaultStyle: false}]);
});

test('metadata, páginas MDX, palabras clave y cuerpos tienen los mismos conceptos e IDs únicos', async () => {
  assert.equal(new Set(concepts.map((concept) => concept.id)).size, concepts.length);
  assert.equal(new Set(concepts.map((concept) => concept.slug)).size, concepts.length);
  assert.deepEqual(Object.keys(searchKeywords).sort(), concepts.map((concept) => concept.id).sort());
  assert.deepEqual(sqlConcepts.map((concept) => concept.conceptId), getConceptsForTopic('analisis-de-datos', 'sql').filter(specialized).map((concept) => concept.id));
  for (const concept of concepts) {
    // Una ficha compartida se publica en la ruta de su primer montaje, no en la de su identidad.
    const own = isSharedConcept(concept.id) ? concept.docId! : concept.id;
    assert.equal(concept.slug, docsBasePath + '/' + own);
    assert.ok(own.startsWith(concept.areaId + '/' + concept.topicId + '/'));
    assert.equal(getConcept(concept.id), concept);
    const mdx = await readFile(path.join('docs', ('docId' in concept&&concept.docId||concept.id) + '.mdx'), 'utf8');
    assert.doesNotMatch(mdx, /^(?:title|description|sidebar_label|sidebar_position):/m);
    if (!specialized(concept) && concept.topicId === 'sql') assert.match(mdx,/ContentNote/);
    if (concept.areaId === 'analisis-de-datos' && concept.topicId === 'sql' && specialized(concept)) {
      if (layered(concept)) assert.match(mdx,/ContentNote/);
      else {
        assert.ok(mdx.includes('SqlConceptCard concept={notes.find'));
        assert.ok(mdx.includes(getSqlConcept(concept.id)!.key));
      }
      assert.equal(getSqlConcept(concept.id), getSqlConcept(concept.id.slice('analisis-de-datos/sql/'.length)));
      assert.equal(getSqlConcept(concept.id)?.description, concept.description);
    }
  }
  const files = (await readdir('docs/analisis-de-datos/sql',{recursive:true})).filter((name) => name.endsWith('.mdx'));
  assert.deepEqual(files.sort(), getConceptsForTopic('analisis-de-datos', 'sql').map((concept) => (concept.docId??concept.id).slice('analisis-de-datos/sql/'.length) + '.mdx').sort());
  assert.equal(getConcept('desconocido'), undefined);
  assert.equal(getSqlConcept('desconocido'), undefined);
});

test('el índice real conserva rutas y búsquedas y no contiene secciones vacías o el repaso eliminado', () => {
  assert.deepEqual(entries.map((entry) => entry.id).sort(), concepts.map((concept) => concept.id).sort());
  // La ruta de Excel empieza con la ficha compartida «Archivo», montada antes de la definición del primer grupo.
  assert.equal(entries.find(entry => entry.context.endsWith('/ Excel'))?.id, 'compartidas/base/archivo');
  assert.equal(entries.find(entry => entry.id.startsWith('analisis-de-datos/excel/'))?.id, 'analisis-de-datos/excel/libro-hojas-y-celdas/hoja');
  for (const entry of entries) {
    const metadata = getConcept(entry.id)!;
    assert.equal(entry.href, metadata.slug);
    assert.equal(entry.title, metadata.title);
    assert.equal(entry.description, metadata.description);
    assert.equal(entry.context, areas.find(area => area.id === metadata.areaId)!.title + ' / ' + (getTopics(metadata.areaId).find(t => t.id === metadata.topicId)!.label));
  }
  for (const [query, id] of [['filtrar', 'where'], ['ORDENAR', 'order-by'], ['máximo', 'limit'], ['--', 'comentarios'], ['/*', 'comentarios']]) {
    assert.equal(searchEntries(entries, query).find(entry => entry.context.endsWith('/ SQL'))?.id, 'analisis-de-datos/sql/' + id);
  }
  assert.ok(searchEntries(entries, 'cómo filtrar en SQL').slice(0, 10).some(entry => entry.id === 'analisis-de-datos/sql/where'));
  assert.equal(searchEntries(entries, 'filtrar filas en Power Query')[0]?.id, 'analisis-de-datos/power-query/filtrar-filas/definicion');
  assert.equal(searchEntries(entries, '¿qué es SELECT?')[0]?.id, 'analisis-de-datos/sql/select');
  assert.ok(!JSON.stringify(entries).includes('/repaso'));
  assert.ok(searchEntries(entries, 'Excel').some(entry => entry.context.endsWith('/ Excel')));
  assert.doesNotMatch(JSON.stringify(catalog), /SELECT \* FROM productos|WHERE precio >=|"examples"|"output"/);
});

const otherAreas: AreaDefinition[] = [
  {id: 'analisis-de-datos', sidebarId: 'datos', number: '01', title: 'Análisis de datos', description: '', icon: 'data', items: [{kind: 'topic', id: 'excel', label: 'Excel'}]},
  {id: 'desarrollo-web', sidebarId: 'web', number: '02', title: 'Desarrollo web', description: '', icon: 'web', items: [{kind: 'topic', id: 'react', label: 'React'}]},
  {id: 'ia', sidebarId: 'ia', number: '03', title: 'IA', description: '', icon: 'ai', items: [{kind: 'topic', id: 'modelos', label: 'Modelos'}]},
];
const otherConcepts: ConceptMeta[] = [
  {id: 'analisis-de-datos/excel/inicio', areaId: 'analisis-de-datos', topicId: 'excel', slug: '/apuntes/analisis-de-datos/excel/inicio', title: 'Inicio', label: '', description: 'Una hoja.', order: 1},
  {id: 'desarrollo-web/react/estado', areaId: 'desarrollo-web', topicId: 'react', slug: '/apuntes/desarrollo-web/react/estado', title: 'Estado', label: '', description: 'Guardar un valor.', order: 2},
  {id: 'desarrollo-web/react/inicio', areaId: 'desarrollo-web', topicId: 'react', slug: '/apuntes/desarrollo-web/react/inicio', title: 'Inicio', label: '', description: 'Un componente.', order: 1},
  {id: 'ia/modelos/inicio', areaId: 'ia', topicId: 'modelos', slug: '/apuntes/ia/modelos/inicio', title: 'Inicio', label: '', description: 'Un modelo.', order: 1},
];

test('catálogo, sidebar y búsqueda admiten conceptos en cualquier área sin depender de SQL', () => {
  const expanded = buildCatalog(otherAreas, otherConcepts);
  assert.deepEqual(expanded.map((area) => countConcepts(area.items)), [1, 2, 1]);
  const index = buildSearchIndex(expanded, {'desarrollo-web/react/estado': ['recordar']});
  assert.deepEqual(index.map((entry) => entry.id), [otherConcepts[0].id, otherConcepts[2].id, otherConcepts[1].id, otherConcepts[3].id]);
  assert.deepEqual(index.map((entry) => entry.context), ['Análisis de datos / Excel', 'Desarrollo web / React', 'Desarrollo web / React', 'IA / Modelos']);
  assert.equal(new Set(index.filter((entry) => entry.title === 'Inicio').map((entry) => entry.id)).size, 3);
  assert.equal(searchEntries(index, 'recordar')[0]?.id, 'desarrollo-web/react/estado');
  assert.deepEqual(createSidebars(expanded).web[0].items, ['desarrollo-web/react/inicio', 'desarrollo-web/react/estado']);
});

test('el catálogo rechaza conceptos huérfanos e IDs repetidos antes de publicar enlaces inválidos', () => {
  assert.throws(() => buildCatalog([], otherConcepts), /sin área o herramienta/);
  assert.throws(() => buildCatalog(otherAreas, [otherConcepts[0], otherConcepts[0]]), /concepto duplicados/);
  assert.throws(() => buildCatalog([otherAreas[0], otherAreas[0]], []), /área duplicados/);
  const duplicate = {...otherAreas[0], items: [otherAreas[0].items[0], otherAreas[0].items[0]]};
  assert.throws(() => buildCatalog([duplicate], []), /catálogo duplicado/);
});

test('Docusaurus recibe la metadata canónica conservando contenido, opciones y descripciones SEO', async () => {
  const parsed = {content: 'Contenido MDX', frontMatter: {hide_table_of_contents: true, custom: 'conservar'}};
  for (const concept of concepts) {
    const result = await parseConceptFrontMatter({filePath: path.resolve('docs', ('docId' in concept&&concept.docId||concept.id) + '.mdx'), fileContent: 'original', defaultParseFrontMatter: async () => parsed});
    const siblings = getConceptsForTopic(concept.areaId, concept.topicId);
    const position = siblings.findIndex(({id}) => id === concept.id);
    // Una ficha compartida tiene una página por curso: Anterior y Siguiente llevan a la del curso que se está leyendo.
    const page = (near?: ConceptMeta) => near ? [near, ...near.locations ?? []].find(at => at.areaId === concept.areaId
      && at.topicId === concept.topicId)?.docId ?? near.id : null;
    assert.equal(result.content, parsed.content);
    assert.deepEqual(result.frontMatter, {
      ...parsed.frontMatter,
      title: concept.title, sidebar_label: concept.label, sidebar_position: concept.order,
      ...(concept.title === concept.label ? {} : {pagination_label: concept.title}),
      description: ('seoDescription' in concept ? concept.seoDescription : concept.description),
      slug: concept.slug.slice(docsBasePath.length),
      ...(concept.id.startsWith('analisis-de-datos/sql/')?{displayed_sidebar:'analisisDeDatos',alldoc_canonical:concept.slug}:{}),
      pagination_prev: page(siblings[position - 1]),
      pagination_next: page(siblings[position + 1]),
    });
  }
  assert.deepEqual(parsed.frontMatter, {hide_table_of_contents: true, custom: 'conservar'});
  for (const filePath of ['docs/analisis-de-datos/index.mdx', 'docs/desarrollo-web/index.mdx', 'docs/ia/index.mdx', '/private/tmp/analisis-de-datos/sql/select.mdx']) {
    const result = await parseConceptFrontMatter({filePath, fileContent: '', defaultParseFrontMatter: async () => parsed});
    const area = catalog.find(a => filePath === 'docs/' + a.id + '/index.mdx');
    if (area && ['ia', 'desarrollo-web'].includes(area.id) && area.items.length) assert.equal(result.frontMatter.displayed_sidebar, area.sidebarId);
    else assert.equal(result, parsed);
  }
});

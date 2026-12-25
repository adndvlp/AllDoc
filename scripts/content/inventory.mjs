import {existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {isDeepStrictEqual} from 'node:util';
import {pathToFileURL} from 'node:url';
import {catalog} from '../../src/content/catalog.ts';
import {concepts} from '../../src/content/concepts.ts';
import {entries} from '../../src/content/search-index.ts';
import {createSidebars} from '../../src/lib/catalog-sidebar.ts';
import {resolvePracticeEditorContext} from '../../src/practice/context.ts';

const reference = 'tests/fixtures/content/protegidos.json';
const ordinal = (a,b) => a < b ? -1 : a > b ? 1 : 0;

export function extractInventory({areas, records, search, sidebars, resolve, exists}) {
  const results = new Map(search.map(({id, href}) => [id, href]));
  if (results.size !== search.length || results.size !== records.length) throw Error('Índice de búsqueda incompleto o duplicado');
  const byId = new Map();
  for (const c of records) {
    if (byId.has(c.id) || results.get(c.id) !== c.slug) throw Error('Identidad o búsqueda inválida en ' + c.id);
    const ctx = resolve(c.slug);
    byId.set(c.id, {area: c.areaId, tool: c.topicId, group: null, canonical: c.slug, pages: [], links: [],
      profile: ctx?.profile.id ?? null, workspaceKey: ctx?.workspaceKey ?? null});
  }
  const docs = new Set();
  const paths = new Set();
  for (const area of areas) {
    function visit(node, menu) {
      if (node.kind === 'group') return node.items.forEach((item, i) => visit(item, menu.items[i]));
      const sections = node.sections ?? [{id: null, concepts: node.concepts}];
      const ids = new Set();
      sections.forEach((section, i) => {
        const leaves = node.sections ? menu.items[i].items : menu.items;
        section.concepts.forEach((c, j) => {
          const leaf = leaves[j];
          const item = byId.get(c.id);
          if (!item || ids.has(c.id)) throw Error('Identidad de menú inválida en ' + c.id);
          ids.add(c.id);
          if (area.id === c.areaId) item.group = section.id;
          if (leaf?.type === 'link') {
            if (leaf.href !== c.slug) throw Error('Enlace incorrecto en ' + c.id);
            item.links.push(area.id);
            return;
          }
          const docId = typeof leaf === 'string' ? leaf : leaf?.id;
          // Una ficha compartida puede tener varias páginas en la misma área, una por cada curso que la monta.
          const path = c.locations?.find(at => at.docId === docId)?.path
            ?? [c.slug, ...c.aliases ?? []].find(p => p.startsWith('/apuntes/' + area.id + '/'));
          if (!docId || !path || paths.has(path) || docs.has(docId) || !exists('docs/' + docId + '.mdx')) {
            throw Error('Documento ausente o duplicado en ' + c.id + ' (' + docId + ')');
          }
          const ctx = resolve(path);
          if ((ctx?.profile.id ?? null) !== item.profile || (ctx?.workspaceKey ?? null) !== item.workspaceKey) {
            throw Error('Práctica distinta en ' + path);
          }
          docs.add(docId);
          paths.add(path);
          item.pages.push({area: area.id, docId, path});
        });
      });
      if (ids.size !== node.concepts.length) throw Error('Menú incompleto en ' + node.id);
    }
    area.items.forEach((item, i) => visit(item, sidebars[area.sidebarId][i]));
  }
  for (const [id, item] of byId) {
    if (!paths.has(item.canonical)) throw Error('Falta la página canónica de ' + id);
    item.pages.sort((a,b) => ordinal(a.area, b.area));
    item.links.sort();
  }
  return Object.fromEntries([...byId].sort(([a],[b]) => ordinal(a,b)));
}

export function inventory() {
  return extractInventory({areas: catalog, records: concepts, search: entries, sidebars: createSidebars(catalog),
    resolve: resolvePracticeEditorContext, exists: existsSync});
}

export function compareInventory(before, after) {
  const errors = [];
  for (const [id, prev] of Object.entries(before)) {
    const next = after[id];
    if (!next) { errors.push('Falta ' + id); continue; }
    for (const [key, value] of Object.entries(prev)) {
      if (!isDeepStrictEqual(value, next[key])) {
        errors.push(`${id} · ${key} · ${JSON.stringify(value)} → ${JSON.stringify(next[key])}`);
      }
    }
  }
  return errors;
}

export function checkInventory() {
  const actual = inventory();
  const expected = JSON.parse(readFileSync(reference, 'utf8'));
  const errors = compareInventory(expected, actual);
  if (errors.length) throw Error(errors.join('\n'));
  return actual;
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const [option, id] = process.argv.slice(2);
  if (option === '--id') {
    const entry = inventory()[id];
    if (!entry) throw Error('Ficha desconocida ' + id);
    console.log(JSON.stringify(entry, null, 2));
  } else {
    if (option === '--capture') {
      const flags = Object.keys(process.env).filter(k => /^PRACTICE_.*_PREVIEW$/.test(k) && process.env[k] === '1');
      if (flags.length) throw Error('Desactiva ' + flags.join(', '));
      const lines = Object.entries(inventory()).map(([key,value]) => JSON.stringify(key) + ':' + JSON.stringify(value));
      mkdirSync('tests/fixtures/content', {recursive: true});
      writeFileSync(reference, '{\n' + lines.join(',\n') + '\n}\n', {flag: 'wx'});
    } else if (option) throw Error('Usa --capture o --id <id>');
    const rows = Object.values(checkInventory());
    console.log({areas: catalog.length, tecnologias: new Set(rows.map(r => r.area + '/' + r.tool)).size,
      fichas: rows.length, resultados: entries.length, rutas: rows.reduce((n,r) => n + r.pages.length, 0),
      perfiles: new Set(rows.map(r => r.profile).filter(Boolean)).size});
  }
}

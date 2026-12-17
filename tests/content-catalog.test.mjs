import test from 'node:test';
import assert from 'node:assert/strict';
import {composeCatalog} from '../src/content/compose.ts';
import {legacy} from '../src/content/legacy/index.ts';
import {markdownCatalog} from '../src/content/generated/catalog.ts';
import {createSidebars} from '../src/lib/catalog-sidebar.ts';
import {buildSearchIndex} from '../src/content/search-index.ts';
import {readContent} from '../scripts/content/validate.mjs';

const {catalog: addition} = await readContent('tests/fixtures/content/v1',{requireViews:false});
const combine = catalog => composeCatalog(legacy,catalog);
const byArea = (index,id) => index.catalog.find(a => a.id === id);
test('un área inédita entra en menú, búsqueda y paginación con una sola identidad', () => {
  const catalog = structuredClone(addition);
  const first = catalog.notes[0].id;
  const second = first.replace('definicion','precios');
  catalog.notes.push({...catalog.notes[0],id:second,titulo:'Dos precios',orden:20});
  const index = combine(catalog);
  assert.equal(byArea(index,'matematicas').number,'05');
  assert.equal(index.byId(first).label,'Definición');
  assert.equal(index.neighbors(index.byDocId(first)).next.page.id,second);
  assert.equal(index.neighbors(index.byPath('/apuntes/'+second)).previous.page.id,first);
  assert.equal(index.byPath('/apuntes/'+first+'/?q=dos#inicio').id,first);
  assert.equal(index.byId('ausente'),undefined);
  assert.deepEqual(buildSearchIndex(index.catalog,{}).filter(c=>c.id.startsWith('matematicas/')).map(c=>c.id),[first,second]);
  const menu=createSidebars(index.catalog).matematicas[0].items[0].items;
  assert.deepEqual(menu.map(item => item.id),[first,second]);
});

test('una tecnología con el nombre local sql es independiente y funciona en un área vacía', () => {
  const catalog = JSON.parse(JSON.stringify(addition).replaceAll('aritmetica','sql'));
  const first = catalog.notes[0].id;
  const index = combine(catalog);
  const topic = createSidebars(index.catalog).matematicas[0];
  assert.equal(topic.items[0].items[0].id,first);
  assert.notEqual(topic.className,'sidebar-sql-topic');
  assert.equal(index.byId(first).practiceProfileId,false);
  const web=combine({...JSON.parse(JSON.stringify(catalog).replaceAll('matematicas','desarrollo-web')),areas:[]});
  assert.equal(createSidebars(web.catalog).desarrolloWeb[0].items[0].items[0].id,first.replace('matematicas','desarrollo-web'));
});

test('las ubicaciones de SQL y el enlace de R comparten la ficha canónica', () => {
  const index=combine(markdownCatalog);
  const id='analisis-de-datos/sql/between';
  assert.equal(index.byPath('/apuntes/'+id).docId,id+'/definicion');
  assert.equal(index.target('lenguajes',id).page.docId,'lenguajes/sql/between/definicion');
  assert.equal(index.neighbors(index.target('lenguajes',id).page).next.page.areaId,'lenguajes');
  const r = index.concepts.find(c=>c.id.startsWith('analisis-de-datos/r/'));
  assert.deepEqual(index.target('lenguajes',r.id),{kind:'link',href:r.slug});
  assert.equal(index.target('ia',r.id),undefined);
  assert.equal(index.byDocId('lenguajes/r/'+r.id.split('/').slice(2).join('/')),undefined);
});

test('la ficha DataFrame conserva el último lugar del grupo y la práctica propia',()=>{
  const index=combine(markdownCatalog);
  const topic=byArea(index,'analisis-de-datos').items.flatMap(node=>node.kind==='group'?node.items:[node])
    .find(node=>node.id==='pandas');
  const section=topic.sections.find(section=>section.id==='series-y-dataframe');
  const card=section.concepts.at(-1);
  assert.equal(card.id,'analisis-de-datos/pandas/dataframe');
  assert.equal(index.byPath(card.slug).docId,card.id);
  assert.notEqual(card.practiceProfileId,section.concepts[0].practiceProfileId);
  assert.equal(index.neighbors(index.byDocId(card.id)).previous.page.id,section.concepts.at(-2).id);
});

test('la composición rechaza rutas duplicadas y grupos que no existen', () => {
  assert.throws(()=>combine({...addition,notes:[...addition.notes,...addition.notes]}),/duplicad/);
  assert.throws(()=>combine({...addition,groups:[]}),/grupo/);
  assert.throws(()=>composeCatalog({...legacy,placements:[...legacy.placements,legacy.placements[0]]},addition),/duplicad/);
});

import {courseModel} from './courses.mjs';
import {courseFiles} from '../lib/course-notes.mjs';
import {validate} from './validate.mjs';
import {stable,withManifest} from './files.mjs';
export {apply,check} from './files.mjs';

const generated = '// Generado por npm run content:generate. Edita las fuentes Markdown.\n';
// Un solo literal de miles de objetos agota las uniones de tipos de TypeScript.
// Agrupar las filas también evita enviar la ruta y los nombres de campo miles de veces.
function catalogSource({notes,...rest},areaIds) {
  const lines=[
    "import type {MarkdownCatalog, NoteMeta} from '../authoring/contracts.ts';",
    `export const areaIds = ${stable(areaIds)} as const;`,
    'const notes: NoteMeta[] = [];',
    'type Row = [slug:string, titulo:string, descripcion:string, orden:number, perfil:NoteMeta["practiceProfileId"]];',
    'function group(path:string, rows:Row[]) {',
    '  for (const [slug,titulo,descripcion,orden,practiceProfileId] of rows) {',
    '    notes.push({id:path+"/"+slug,titulo,descripcion,orden,practiceProfileId});',
    '  }',
    '}',
  ];
  for (const [path,members] of Map.groupBy(notes,n=>n.id.slice(0,n.id.lastIndexOf('/')))) {
    lines.push('group('+JSON.stringify(path)+',[');
    for (const {id,titulo,descripcion,orden,practiceProfileId} of members) {
      lines.push('  '+JSON.stringify([id.slice(path.length+1),titulo,descripcion,orden,practiceProfileId])+',');
    }
    lines.push(']);');
  }
  lines.push(`export const markdownCatalog: MarkdownCatalog = {...${stable(rest)},notes};`);
  return generated+lines.join('\n');
}

function views(blocks) {
  const names = [...blocks.keys()].sort();
  return generated + "import type {ComponentType} from 'react';\n" +
    names.map((name,i) => `import View${i} from '../blocks/${name}/View';\nimport type {validate as validate${i}} from '../blocks/${name}/validate';`).join('\n') +
    '\n\nexport const blockViews = {\n' +
    names.map((name,i) => `  '${name}': View${i} satisfies ComponentType<{datos: ReturnType<typeof validate${i}>}>,`).join('\n') +
    '\n};\n';
}

export function plan(tree,legacy,defs) {
  return outputs(validate(tree,legacy,defs),defs);
}

export function outputs(content, defs=content.defs) {
  const {catalog,bodies,keywords,practice,errors}=content;
  if (errors.length) throw Error(errors.join('\n'));
  const files = new Map();
  function add(path,bytes) {
    if (files.has(path)) throw Error('Salida duplicada: ' + path);
    files.set(path,bytes.trimEnd()+'\n');
  }
  const areaIds = catalog.areas.map(area => area.id);
  add('src/content/generated/catalog.ts',catalogSource(catalog,areaIds));
  add('src/content/generated/keywords.ts', generated+
    `export const keywords: Record<string, readonly string[]> = ${stable(keywords)};`);
  add('src/content/generated/practice.ts', generated+
    `export const bindings: readonly {toolKey: string; label: string; preset: string; profileId: string}[] = ${stable(practice)};`);
  add('src/content/generated/block-views.ts', views(defs.blocks));
  add('src/content/generated/starters.ts', generated+
    `export const starters: Readonly<Record<string, {id:string; code:string}>> = ${stable(content.starters)};`);
  for (const area of catalog.areas) {
    add(`docs/${area.id}/index.mdx`, `---
slug: /${area.id}
hide_table_of_contents: true
---

import AreaOverview from '@site/src/components/AreaOverview';

<AreaOverview areaId="${area.id}" />`);
  }
  const groups = new Map();
  const parent = id => id.slice(0,id.lastIndexOf('/'));
  for (const [id,body] of bodies) {
    const group = parent(id);
    if (!groups.has(group)) groups.set(group,{});
    groups.get(group)[id] = body;
  }
  // Cada ubicación tiene su página. Una ficha compartida montada sin cambios no se publica sola.
  for (const [docId,{id,ruta,receta}] of content.pages ?? new Map([...bodies.keys()].map(id => [id,{id}]))) {
    const course = defs.courses?.get(parent(parent(docId)));
    const setup = course ? `import {CourseSetup} from '@site/src/components/${course.setup.component}';\n` : '';
    const props = course?.setup.props ? ` {...${JSON.stringify(course.setup.props)}}` : '';
    const route = ruta ? ` ruta={${JSON.stringify(ruta)}}` : '';
    // Una capa didáctica dibuja sus recetas con los componentes del curso; solo su página los carga.
    const recipes = receta ? `import {CourseRecipes} from '@site/src/components/CourseRecipe';\n` : '';
    const note = `<ContentNote note={notes["${id}"]}${route}${course ? `>\n  <CourseSetup${props} />\n</ContentNote>` : ' />'}`;
    add(`docs/${docId}.mdx`,`---
hide_table_of_contents: true
---

import ContentNote from '@site/src/components/ContentNote';
import {notes} from '@site/src/content/notes/v1/${parent(id)}';
${setup}${recipes}
${receta ? `<CourseRecipes>${note}</CourseRecipes>` : note}`);
  }
  for (const {id,docId,from} of catalog.placements ?? []) {
    add('docs/'+docId+'.mdx',files.get('docs/'+(from ?? id)+'.mdx'));
  }
  for (const [group,notes] of groups) {
    // El grupo de una ficha compartida es su familia (compartidas/base): está un nivel más arriba.
    const up = '../'.repeat(group.split('/').length + 1);
    add('src/content/notes/v1/'+group+'.ts',generated+
      "import type {Note} from '"+up+"authoring/contracts.ts';\n"+
      `export const notes: Record<string, Note> = ${stable(notes)};`);
  }
  for (const course of defs.courses?.values() ?? []) {
    const result = courseModel(course,content);
    for (const [path,bytes] of courseFiles(course,result,{migrated:true})) {
      if (files.has(path)) throw Error('Salida duplicada: '+path);
      files.set(path,bytes);
    }
  }
  return withManifest(files);
}

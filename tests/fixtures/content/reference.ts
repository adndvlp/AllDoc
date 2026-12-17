import {markdownCatalog} from '../../../src/content/generated/catalog.ts';
import type {CatalogSection} from '../../../src/content/model.ts';

// Las suites de los compiladores y de dialectos comprueban su propio temario.
// El inventario y las pruebas de publicación cubren también las ampliaciones.
const markdown = new Set(markdownCatalog.notes.map(note=>note.id));
export const specialized = ({id}: {id:string})=>!markdown.has(id);
export const specializedSections = (sections: readonly CatalogSection[] = []) => sections
  .map(section=>({...section,concepts:section.concepts.filter(specialized)}))
  .filter(section=>section.concepts.length);

import type {AreaId} from './areas.ts';
import type {ConceptMeta} from './model.ts';
import {contentIndex} from './indexes.ts';

export {docsBasePath, type ConceptMeta} from './model.ts';
export const concepts = contentIndex.concepts;
export type Concept = ConceptMeta;
export type ConceptId = Concept['id'];
export const getConcept = contentIndex.byId;

export function getConceptByDocId(docId: string) {
  const page = contentIndex.byDocId(docId);
  return page && getConcept(page.id);
}

// Incluye las fichas compartidas que esa tecnología monta, con el orden de su montaje.
export function getConceptsForTopic(areaId: AreaId, topicId: string): ConceptMeta[] {
  return concepts.flatMap(c => [c,...(c.locations ?? [])].filter(at => at.areaId === areaId && at.topicId === topicId)
    .map(at => ({concept:c,order:at.order}))).sort((a,b) => a.order - b.order).map(item => item.concept);
}

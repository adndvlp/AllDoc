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

export function getConceptsForTopic(areaId: AreaId, topicId: string): ConceptMeta[] {
  return concepts.filter(c => c.areaId === areaId && c.topicId === topicId).sort((a,b) => a.order - b.order);
}

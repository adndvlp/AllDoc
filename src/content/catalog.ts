import type {AreaId} from './areas.ts';
import type {CatalogNode, CatalogTopic} from './model.ts';
import {contentIndex} from './indexes.ts';

export {buildCatalog} from './compose.ts';
export type {AreaDefinition, CatalogArea, CatalogGroup, CatalogNode, CatalogSection, CatalogTopic} from './model.ts';
export const catalog = contentIndex.catalog;

// Una ficha montada en dos tecnologías es un solo concepto: se cuenta una vez, también en su grupo y en su área.
export function countConcepts(nodes: readonly CatalogNode[]): number {
  const topics = nodes.flatMap(node => node.kind === 'group' ? node.items : [node]);
  return new Set(topics.flatMap(topic => topic.concepts.map(concept => concept.id))).size;
}

export function getTopics(areaId: AreaId): CatalogTopic[] {
  const area = catalog.find((item) => item.id === areaId);
  return area?.items.flatMap((item) => item.kind === 'group' ? [...item.items] : [item]) ?? [];
}

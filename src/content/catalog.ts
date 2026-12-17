import type {AreaId} from './areas.ts';
import type {CatalogNode, CatalogTopic} from './model.ts';
import {contentIndex} from './indexes.ts';

export {buildCatalog} from './compose.ts';
export type {AreaDefinition, CatalogArea, CatalogGroup, CatalogNode, CatalogSection, CatalogTopic} from './model.ts';
export const catalog = contentIndex.catalog;

export function countConcepts(nodes: readonly CatalogNode[]): number {
  return nodes.reduce((count, node) => count + (node.kind === 'group' ? countConcepts(node.items) : node.concepts.length), 0);
}

export function getTopics(areaId: AreaId): CatalogTopic[] {
  const area = catalog.find((item) => item.id === areaId);
  return area?.items.flatMap((item) => item.kind === 'group' ? [...item.items] : [item]) ?? [];
}

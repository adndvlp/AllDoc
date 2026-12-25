import path from 'node:path';
import type {ParseFrontMatter} from '@docusaurus/types';
import {docsBasePath, type Target} from '../content/model.ts';
import {contentIndex} from '../content/indexes.ts';

const areas = new Map(contentIndex.catalog.map(area => [area.id + '/index',area]));
function docFor(target?: Target) {
  if (!target) return null;
  return target.kind === 'doc' ? target.page.docId : contentIndex.byPath(target.href)?.docId ?? null;
}

export const parseConceptFrontMatter: ParseFrontMatter = async ({filePath, fileContent, defaultParseFrontMatter}) => {
  const parsed = await defaultParseFrontMatter({filePath, fileContent});
  const relative = path.relative(path.resolve('docs'), path.resolve(filePath)).split(path.sep).join('/');
  if (relative.startsWith('../') || !/\.mdx?$/.test(relative)) return parsed;
  const docId = relative.replace(/\.mdx?$/, '');
  const area = areas.get(docId);
  const front = parsed.frontMatter;
  if (area && (front.displayed_sidebar === null && area.items.length || front.slug && !front.title)) {
    return {...parsed,frontMatter:{title:area.title,description:area.description,...front,
      displayed_sidebar:area.items.length ? area.sidebarId : null}};
  }
  const page = contentIndex.byDocId(docId);
  if (!page) return parsed;
  const concept = contentIndex.byId(page.id)!;
  const {previous,next} = contentIndex.neighbors(page);
  return {...parsed, frontMatter: {
    ...front,
    title: concept.title,
    sidebar_label: concept.label,
    // Bajo el título de su grupo basta «Definición». «Anterior» y «Siguiente» salen de ese contexto y necesitan el título.
    ...(concept.title !== concept.label && {pagination_label: concept.title}),
    sidebar_position: concept.order,
    description: concept.seoDescription ?? concept.description,
    slug: page.path.slice(docsBasePath.length),
    ...(concept.aliases?.length && {displayed_sidebar:areas.get(page.areaId+'/index')!.sidebarId,alldoc_canonical:concept.slug}),
    pagination_prev: front.pagination_prev !== undefined ? front.pagination_prev : docFor(previous),
    pagination_next: front.pagination_next !== undefined ? front.pagination_next : docFor(next),
  }};
};

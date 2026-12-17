import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';
import type {CatalogArea, CatalogNode, CatalogTopic} from '../content/catalog';
import type {ConceptMeta} from '../content/concepts';

type SidebarItemConfig = Extract<SidebarsConfig[string], unknown[]>[number];
type SidebarCategory = Extract<SidebarItemConfig, {type: 'category'}>;

function leaf(node: CatalogTopic, concept: ConceptMeta): SidebarItemConfig {
  const target = node.target?.(concept.id);
  if (target?.kind === 'link') return {type:'link',label:concept.label,href:target.href};
  const id = target?.page.docId ?? (node.target ? undefined : concept.docId ?? concept.id);
  if (!id) throw Error('Documento sin destino en el menú: ' + concept.id);
  return {type:'doc',label:concept.label,id};
}

function sidebarItem(node: CatalogNode): SidebarCategory {
  const shared = node.kind === 'topic' && node.multipleLocations;
  const active = node.kind === 'topic' && node.openActive;
  const items: SidebarItemConfig[] = node.kind === 'group'
    ? node.items.map(sidebarItem)
    : node.sections?.length
      ? node.sections.map(group => ({
        type: 'category', label: group.label, collapsed: true, collapsible: true,
        ...(shared ? {className: 'sidebar-sql-group'} : active ? {className: 'sidebar-open-active'} : {}),
        ...(node.icon && {customProps: {hideTopicIcon: true}}),
        items: group.concepts.map(concept => leaf(node,concept)),
      }))
    : node.concepts.length
      ? node.concepts.map(concept => node.target ? leaf(node,concept) : concept.docId ?? concept.id)
      : [{type: 'html', value: '<span class="sidebar-empty-note">Sin apuntes todavía</span>', defaultStyle: false}];
  return {
    type: 'category', label: node.label, collapsed: true, collapsible: true,
    ...(node.kind === 'topic' && node.icon && {customProps:{icon:node.icon}}),
    ...(node.kind === 'group' ? {className: 'sidebar-topic-group'}
      : shared && node.sections?.length ? {className: 'sidebar-sql-topic'} : active ? {className: 'sidebar-open-active'} : {}),
    items,
  };
}

export function createSidebars(areas: readonly CatalogArea[]): Record<string, SidebarCategory[]> {
  return Object.fromEntries(areas.filter(area => area.items.length > 0)
    .map(area => [area.sidebarId,area.items.map(sidebarItem)]));
}

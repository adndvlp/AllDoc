import type {IconName} from '../components/Icon';
import type {AreaId} from './areas.ts';

export const docsBasePath = '/apuntes';
/** Una ficha compartida (content/_compartidas) tiene una identidad propia que no pertenece a ninguna tecnología. */
export const isSharedConcept = (id: string) => id.startsWith('compartidas/');

export type ConceptMeta = {
  id: string;
  areaId: AreaId;
  topicId: string;
  slug: string;
  title: string;
  label: string;
  description: string;
  order: number;
  seoDescription?: string;
  docId?: string;
  aliases?: readonly string[];
  /** Otras tecnologías que montan la misma ficha compartida. */
  locations?: readonly Location[];
  practiceProfileId?: string | false;
};
export type Location = Readonly<{areaId: AreaId; topicId: string; order: number; docId: string; path: string}>;

export type TopicDefinition = {kind: 'topic'; id: string; label: string; sharedFrom?: AreaId;
  icon?: IconName; preferExactKeywords?: boolean; openActive?: boolean; multipleLocations?: boolean};
export type GroupDefinition = {kind: 'group'; id: string; label: string; items: readonly TopicDefinition[]};
export type AreaDefinition = {
  id: AreaId;
  sidebarId: string;
  number: string;
  title: string;
  description: string;
  icon: IconName;
  items: readonly (TopicDefinition | GroupDefinition)[];
};

export type CatalogSection={id:string;label:string;collapsed:true;concepts:readonly ConceptMeta[]};
export type CatalogTopic = TopicDefinition & {areaId: AreaId; concepts: readonly ConceptMeta[]; sections?:readonly CatalogSection[]; target?: (id:string) => Target | undefined};
export type CatalogGroup = Omit<GroupDefinition, 'items'> & {items: readonly CatalogTopic[]};
export type CatalogNode = CatalogTopic | CatalogGroup;
export type CatalogArea = Omit<AreaDefinition, 'items'> & {items: readonly CatalogNode[]};

export type SectionDefinition = {id: string; label: string; ids: readonly string[]};
export type Page = Readonly<{id: string; areaId: string; docId: string; path: string; topicId?: string}>;
export type Target = {kind: 'doc'; page: Page} | {kind: 'link'; href: string};
export type CatalogSource = {
  areas: readonly AreaDefinition[];
  concepts: readonly ConceptMeta[];
  supplements?: readonly {group:string; concept:ConceptMeta}[];
  openPractice?: ReadonlyMap<string,{profileId:string; language:string}>;
  groups: ReadonlyMap<string, readonly SectionDefinition[]>;
  placements: readonly Page[];
};

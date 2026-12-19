import type {IconName} from '../../components/Icon';
import type {Page} from '../model.ts';

export type Inline =
  | {type: 'text' | 'inlineCode'; value: string}
  | {type: 'strong' | 'emphasis'; children: Inline[]}
  | {type: 'link'; href: string; children: Inline[]};
export type Block = Readonly<{tipo: string; datos: unknown}>;
export type BlockContext = {
  file: string; line: number; column: number;
  resources: ReadonlyMap<string, unknown>;
  languages?: ReadonlySet<string>;
  /** ID del ejemplo cuando el bloque está en su contenido, por ejemplo lenguajes/java/introduccion/definicion/ejemplo. */
  example?: string;
};
export type Example = {id: string; titulo?:string; contenido: Block[]; resultado: Block[]};
/** Ficha del contrato desde cero. Las fichas con plantilla: curso se publican con su formato histórico. */
export type Note = {
  id: string; titulo: string; requiere: string[];
  ensena: string; terminos: string[]; referencia: string; anticipa: string[];
  objetivo: Block[]; proposito: Block[]; idea: Block[]; definicion: Block[];
  ejemplos: Example[]; comprueba: Block[]; respuesta: Block[]; error: Block[]; nota?: Block[];
  recordar: Block[]; ejercicio: Block[]; solucion: Block[];
  comparacion?: {titulo: string; contenido: Block[]};
};
export type Area = {id: string; titulo: string; descripcion: string; orden: number; icono: IconName};
export type Technology = {areaId: string; id: string; titulo: string; orden: number; icono?: IconName; practica?: string; slot?: boolean};
export type Group = {toolKey: string; id: string; titulo: string; orden: number};
export type NoteMeta = {
  id: string; titulo: string; descripcion: string; orden: number; practiceProfileId: string | false;
};
/** Ficha de content/_compartidas montada sin cambios. Cada montaje le da una ubicación en un grupo. */
export type SharedMeta = Omit<NoteMeta, 'orden'>;
export type Mount = {id: string; docId: string; group: string; orden: number};
/** Datos de «Antes de empezar» que dependen de la ruta de cada tecnología. */
export type RouteLink = {titulo: string; href: string};
export type Route = {antes: RouteLink[]; supone: string[]; anticipa: RouteLink[]};
export type MarkdownCatalog = {
  areas: readonly Area[];
  technologies: readonly Technology[];
  groups: readonly Group[];
  notes: readonly NoteMeta[];
  shared?: readonly SharedMeta[];
  mounts?: readonly Mount[];
  placements?: readonly (Page & {from?: string})[];
  /** Fichas especializadas con capa didáctica (G7). Conservan su ID, su título y su lugar en el menú. */
  layers?: readonly string[];
};

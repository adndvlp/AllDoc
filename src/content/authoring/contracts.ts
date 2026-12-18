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
export type MarkdownCatalog = {
  areas: readonly Area[];
  technologies: readonly Technology[];
  groups: readonly Group[];
  notes: readonly NoteMeta[];
  placements?: readonly Page[];
};

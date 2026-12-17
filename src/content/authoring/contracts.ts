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
export type Note = {
  id: string; titulo: string; requiere: string[];
  objetivo?: Block[]; explicacion: Block[]; ejemplos: Example[]; recordar: Block[];
  nota?: Block[]; error?: Block[]; ejercicio?: Block[];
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

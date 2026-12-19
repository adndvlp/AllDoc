import type {App} from '../validate.ts';
import {excel} from './excel.ts';
import {excelMenu} from './excel-menu.ts';
import {excelMoverOCopiar} from './excel-mover-o-copiar.ts';
import {excelPegadoEspecial} from './excel-pegado-especial.ts';
import {excelBuscarYReemplazar} from './excel-buscar-y-reemplazar.ts';
import {excelCrearTabla} from './excel-crear-tabla.ts';
import {excelDisenoDeTabla} from './excel-diseno-de-tabla.ts';

// Cada aplicación se registra cuando su tecnología entra en la reescritura (specs/contenido/07-didactica.md §6).
export const apps: ReadonlyMap<string, App> = new Map([[excel.id, excel], [excelMoverOCopiar.id, excelMoverOCopiar], [excelMenu.id, excelMenu],
  [excelPegadoEspecial.id, excelPegadoEspecial], [excelBuscarYReemplazar.id, excelBuscarYReemplazar],
  [excelCrearTabla.id, excelCrearTabla], [excelDisenoDeTabla.id, excelDisenoDeTabla]]);

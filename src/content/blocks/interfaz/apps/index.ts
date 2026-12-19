import type {App} from '../validate.ts';
import {excel} from './excel.ts';

// Cada aplicación se registra cuando su tecnología entra en la reescritura (specs/contenido/07-didactica.md §6).
export const apps: ReadonlyMap<string, App> = new Map([[excel.id, excel]]);

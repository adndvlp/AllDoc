import {starters} from '../../content/generated/starters.ts';
import type {PracticeEditorContext} from '../contracts.ts';

export function courseStart({profile}: PracticeEditorContext): string {
  const example=starters[profile.id];
  if (!example || example.id!==profile.defaultExampleId) throw Error('Ejemplo inicial no disponible');
  return example.code;
}

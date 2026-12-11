import {probeInput} from '../../../../specs/csharp/browser-probe/web/controller.mjs';
import {record} from '../../guards.ts';
import type {Workspace} from '../../contracts.ts';

export function readCsharpInput(value: unknown): NonNullable<Workspace['input']> {
  if (!record(value) || Object.keys(value).some(key => key !== 'stdin' && key !== 'args')) {
    throw new Error('Entrada de C# inválida');
  }
  const {stdin, args} = probeInput('', value as Workspace['input']);
  return Object.freeze({stdin, args: Object.freeze([...args])});
}

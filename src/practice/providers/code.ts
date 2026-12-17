import type {PracticeRegistration} from '../contracts.ts';
import type {ProviderBinding, ProviderUI} from './types.ts';

export const replaceActive: ProviderBinding['example'] = async (_context, initial, _current, {code}) => ({
  ...initial, files: initial.files.map(file => file.path === initial.activeFile ? {...file,content:code} : file),
});

export const runActive: ProviderBinding['planRun'] = (_ctx, workspace, selection) => ({
  entryFile:workspace.activeFile,
  ...(selection && {selection}),
  ...(workspace.input && {input:workspace.input}),
});

type CodeOptions = Pick<ProviderBinding,'bootstrap'|'language'> & Partial<Omit<ProviderBinding,'registration'>>;
export function codeProvider(registration: PracticeRegistration, options: CodeOptions): ProviderBinding {
  return {
    registration,
    resolve:profile => ({profile}),
    supported:() => true,
    ui:({profile}):ProviderUI => ({surface:'code',label:profile.label,showData:false,showChannels:false,showInput:false}),
    example:replaceActive,
    planRun:runActive,
    ...options,
  };
}

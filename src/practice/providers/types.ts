import type {CompletionSource} from '@codemirror/autocomplete';
import type {Extension} from '@codemirror/state';
import type {PracticeEditorContext, PracticeProfile, PracticeRegistration, PracticeRegistry,
  RunRequest, RuntimeSchema, Workspace} from '../contracts.ts';
import type {PracticeExampleRequest, SessionOptions} from '../session-manager.ts';

export const surfaceKeys = ['code','sheet'] as const;
export type ProviderUI = Readonly<{
  surface: typeof surfaceKeys[number];
  label: string;
  editorLabel?: string;
  engineLabel?: string;
  showData: boolean;
  showInput: boolean;
  showChannels: boolean;
  inputCollapsed?: boolean;
  files?: boolean;
  originalSeed?: boolean;
  diagnostics?: boolean;
  confirmRestore?: boolean;
  showProgress?: boolean;
  cancelPreparation?: boolean;
  previousOutput?: boolean;
  packages?: readonly string[];
}>;
export type ProviderBinding = Readonly<{
  registration: PracticeRegistration;
  resolve(profile: PracticeProfile, conceptId: string): {profile: PracticeProfile; workspaceExampleId?: string} | null;
  supported(): boolean;
  ui(ctx: PracticeEditorContext): ProviderUI;
  bootstrap: SessionOptions['bootstrap'];
  language(schema: RuntimeSchema, completion?: CompletionSource): Promise<Extension>;
  example(ctx: PracticeEditorContext, initial: Workspace, current: Workspace, request: PracticeExampleRequest): Promise<'keep' | Workspace>;
  planRun(ctx: PracticeEditorContext, current: Workspace, selection?: RunRequest['selection']):
    Pick<RunRequest,'entryFile'|'selection'|'input'> | {error: string};
  timeoutMs?: number;
}>;
export type PracticePreset = Readonly<{
  key: string;
  language: string;
  enabled: boolean;
  bind(toolKey: string, label: string): ProviderBinding;
}>;
export type ProviderRegistry = PracticeRegistry & {
  bindingFor(profileId: string): ProviderBinding | undefined;
};
export type GeneratedBinding = {toolKey: string; label: string; preset: string; profileId: string};

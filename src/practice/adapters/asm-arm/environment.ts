import type {DatasetAdapter, EnabledPracticeProfile, EnvironmentManifest, RuntimeSchema} from '../../contracts.ts';

declare const __ASM_ARM_PREVIEW__: boolean;
export const asmArmPreview = typeof __ASM_ARM_PREVIEW__ !== 'undefined' && __ASM_ARM_PREVIEW__;
export const asmArmRuntimeId = 'asm-arm1176';
export const asmArmLanguage = 'arm-a32';
export const asmArmFile = 'main.s';
export const asmArmConcept = 'lenguajes/asm-arm/aritmetica/add';
export const asmArmExample = {
  id: 'asm-arm/aritmetica/add/arm1176-cpu',
  title: 'Sumar en ARM1176',
  code: '.syntax unified\n.arm\n.text\nmov r0, #7\nadd r0, r0, #5\nbx lr\n',
  instructions: 'Edita el inmediato y ejecuta el archivo. El panel muestra el valor de r0 al retornar con bx lr.',
  hint: 'El panel prepara una CPU ARM1176 con un retorno en LR.',
  resultLabel: 'Ver estado esperado',
  textOutput: 'r0 contiene 12. Si cambias #5 por #9, r0 contiene 16.',
  filename: asmArmFile,
};
const dataset = {id: 'cpu-arm1176', version: 1};
export const asmArmSchema: RuntimeSchema = {version: 0, entities: []};
export const asmArmEnvironment: EnvironmentManifest = {
  version: 'a32-arm1176/gas-2.43.1/unicorn-2.1.4/1',
  runtime: {id: asmArmRuntimeId, version: '2.1.4'},
  packages: [{name: 'GNU as', version: '2.43.1'}, {name: 'Unicorn', version: '2.1.4'}],
};
export const asmArmProfile: EnabledPracticeProfile = {
  id: asmArmRuntimeId, label: 'ASM ARM', toolKey: 'lenguajes/asm-arm',
  languageId: asmArmLanguage, runtimeId: asmArmRuntimeId, completionId: 'arm-a32',
  completionDescription: 'ARM1176 · A32 · CPU aislada',
  defaultExampleId: asmArmExample.id, defaultDataset: dataset,
  executionLocation: 'browser', availability: 'enabled', editorAvailability: 'enabled',
  capabilities: {multipleFiles: false, tables: false, figures: false, preview: false, network: 'none'},
};

export function createAsmArmDataset(): DatasetAdapter {
  return {async materialize(reference, runtimeId, signal) {
    signal.throwIfAborted();
    if (runtimeId !== asmArmRuntimeId || reference.id !== dataset.id || reference.version !== dataset.version) {
      throw new Error('Entorno ASM ARM desconocido');
    }
    return {reference, bootstrap: '', files: [], schema: asmArmSchema};
  }};
}

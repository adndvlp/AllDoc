import type {DatasetAdapter, EnabledPracticeProfile, EnvironmentManifest, RuntimeSchema} from '../../contracts.ts';
import {armPrograms} from './programs.ts';

declare const __ASM_ARM_PREVIEW__: boolean;
export const asmArmPreview = typeof __ASM_ARM_PREVIEW__ !== 'undefined' && __ASM_ARM_PREVIEW__;
export const asmArmRuntimeId = 'asm-arm1176';
export const asmArmLanguage = 'arm-a32';
export const asmThumbRuntimeId = 'asm-cortex-m0';
export const asmThumbLanguage = 'arm-thumb';
export const isAsmArmLanguage = (language: unknown) => language === asmArmLanguage || language === asmThumbLanguage;
export const asmArmFile = 'main.s';
export const asmArmConcept = 'lenguajes/asm-arm/aritmetica/add';
export const asmArmExample = {
  id: 'asm-arm/aritmetica/add/arm1176-cpu',
  title: 'Sumar en ARM1176',
  code: armPrograms.add,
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
const thumbDataset = {id: 'cpu-cortex-m0', version: 1};
const asmThumbEnvironment: EnvironmentManifest = {
  ...asmArmEnvironment, version: 'thumb-cortex-m0/gas-2.43.1/unicorn-2.1.4/1',
  runtime: {...asmArmEnvironment.runtime, id: asmThumbRuntimeId},
};
export const asmArmTargets = {
  'armv6-a32': {environment: asmArmEnvironment, language: asmArmLanguage, frame: '/asm-arm/frame.html', model: 5},
  'armv6m-thumb': {environment: asmThumbEnvironment, language: asmThumbLanguage, frame: '/asm-arm/thumb-frame.html', model: 7},
} as const;
export type AsmArmTarget = keyof typeof asmArmTargets;

export const asmArmProfile: EnabledPracticeProfile = {
  id: asmArmRuntimeId, label: 'ASM ARM', toolKey: 'lenguajes/asm-arm',
  languageId: asmArmLanguage, runtimeId: asmArmRuntimeId, completionId: 'arm-a32',
  completionDescription: 'ARM1176 · A32 · CPU aislada',
  defaultExampleId: asmArmExample.id, defaultDataset: dataset,
  executionLocation: 'browser', availability: 'enabled', editorAvailability: 'enabled',
  capabilities: {multipleFiles: false, tables: false, figures: false, preview: false, network: 'none'},
};

type ArmExample = typeof asmArmExample;

function exercise(path: string, id: string, target: AsmArmTarget, content: Omit<ArmExample, 'id' | 'filename' | 'resultLabel'>) {
  const descriptor = asmArmTargets[target];
  const thumb = target === 'armv6m-thumb';
  const example: ArmExample = {...content, id: `asm-arm/${path}/${id}`, filename: asmArmFile, resultLabel: 'Ver estado esperado'};
  const profile: EnabledPracticeProfile = {...asmArmProfile, id, defaultExampleId: example.id,
    languageId: descriptor.language, runtimeId: descriptor.environment.runtime.id,
    completionId: descriptor.language,
    completionDescription: thumb ? 'Cortex-M0 · Thumb · CPU aislada' : asmArmProfile.completionDescription,
    defaultDataset: thumb ? thumbDataset : dataset};
  return {concept: 'lenguajes/asm-arm/' + path, example, profile, target,
    requirements: thumb ? 'Cortex-M0 (Thumb) en navegador' : 'ARM1176 en navegador'};
}

export const asmArmExercises = [
  {concept: asmArmConcept, example: asmArmExample, profile: asmArmProfile,
    target: 'armv6-a32' as const, requirements: 'ARM1176 en navegador'},
  exercise('registros/nzcv', 'asm-arm1176-nzcv', 'armv6-a32', {
    title: 'Observar cero y acarreo en ARM1176', code: armPrograms.flags,
    instructions: 'Ejecuta la suma y compara el valor de NZCV al cambiar el inmediato de adds.',
    hint: 'mvn deja todos los bits de r0 en uno. adds actualiza las banderas.',
    textOutput: 'r0 contiene 0 y NZCV vale 6 (Z y C activas).',
  }),
  exercise('representacion/endianness', 'asm-arm1176-endianness', 'armv6-a32', {
    title: 'Leer el primer byte en ARM1176', code: armPrograms.endian,
    instructions: 'Ejecuta y compara r0 en hexadecimal con el literal de 32 bits.',
    hint: 'adr obtiene la dirección y ldrb lee un byte.',
    textOutput: 'r0 contiene 0x78 (120). Es el byte menos significativo de 0x12345678.',
  }),
  exercise('control-flujo/recorrido', 'asm-arm1176-vector', 'armv6-a32', {
    title: 'Recorrer un vector de bytes en ARM1176', code: armPrograms.vector,
    instructions: 'Cambia el tamaño del vector que se pasa en r2 y vuelve a ejecutar.',
    hint: 'Las ramas iniciales comprueban el tamaño antes de leer el primer byte.',
    textOutput: 'Con tres bytes r0 contiene 12. Con dos contiene 10. Con tamaño cero o mayor que tres devuelve 0.',
  }),
  exercise('sintaxis/estado-directivas', asmThumbRuntimeId, 'armv6m-thumb', {
    title: 'Sumar en Cortex-M0 con Thumb', code: armPrograms.thumbAdd,
    instructions: 'Cambia el inmediato de adds y comprueba r0 cuando el programa retorna.',
    hint: 'El panel inicia la CPU en estado Thumb y prepara la dirección de retorno en LR.',
    textOutput: 'r0 contiene 12. Si cambias #5 por #9, r0 contiene 16.',
  }),
  exercise('aapcs32/preservacion', 'asm-arm1176-llamadas', 'armv6-a32', {
    title: 'Conservar registros en llamadas A32', code: armPrograms.a32Call,
    instructions: 'Ejecuta las llamadas anidadas y revisa r0, r4, SP y LR. Cambia el valor de r4 dentro de la subrutina.',
    hint: 'La subrutina guarda r4 y LR antes de BL. La función interior comprueba que SP esté alineado a ocho bytes.',
    textOutput: 'Con 5, r0 contiene 12. Con 9, contiene 16. r4 vuelve a 77, SP a 0x00031000 y LR a 0x00020000. Si reservas y devuelves solo cuatro bytes en la entrada, la comprobación de alineación devuelve 0.',
  }),
  exercise('pila/push-pop', 'asm-cortex-m0-pila', 'armv6m-thumb', {
    title: 'Guardar registros en la pila Thumb', code: armPrograms.thumbCall,
    instructions: 'Ejecuta y revisa r4. Cambia pop {r4} por pop {r1} para observar qué pasa si la subrutina no lo restaura.',
    hint: 'Thumb en Cortex-M0 recupera la dirección de retorno con un registro bajo y la mueve a LR.',
    textOutput: 'r0 contiene 12 y r4 conserva 77. SP vuelve a 0x00031000 y LR a 0x00020001. Si restauras r1 en lugar de r4, r4 queda en 5.',
  }),
  exercise('subrutinas/recursion', 'asm-arm1176-recursion', 'armv6-a32', {
    title: 'Sumar con recursión acotada en A32', code: armPrograms.a32Recursion,
    instructions: 'Ejecuta con 3 y luego cambia la entrada a 4, 0 o 9.',
    hint: 'Cada llamada guarda r4 y la dirección de retorno. La entrada comprueba el límite antes de usar la pila.',
    textOutput: 'Las entradas 3 y 4 devuelven 6 y 10. Cero y un tamaño mayor que ocho devuelven 0.',
  }),
];

export const asmArmPreviewExercise = (concept: string) => asmArmPreview
  ? asmArmExercises.find(item => item.concept === concept) : undefined;

export function createAsmArmDataset(): DatasetAdapter {
  return {async materialize(reference, runtimeId, signal) {
    signal.throwIfAborted();
    const expected = runtimeId === asmArmRuntimeId ? dataset : runtimeId === asmThumbRuntimeId ? thumbDataset : undefined;
    if (!expected || reference.id !== expected.id || reference.version !== expected.version) {
      throw new Error('Entorno ASM ARM desconocido');
    }
    return {reference, bootstrap: '', files: [], schema: asmArmSchema};
  }};
}

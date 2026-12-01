import type {DatasetAdapter, EnabledPracticeProfile, EnvironmentManifest, RuntimeSchema} from '../../contracts.ts';
import {armPrograms} from './programs.ts';

declare const __ASM_ARM_PREVIEW__: boolean;
declare const __ASM_ARM_A64_PREVIEW__: boolean;
export const asmArmPreview = typeof __ASM_ARM_PREVIEW__ !== 'undefined' && __ASM_ARM_PREVIEW__;
const asmA64Preview = typeof __ASM_ARM_A64_PREVIEW__ !== 'undefined' && __ASM_ARM_A64_PREVIEW__;
export const asmArmRuntimeId = 'asm-arm1176';
export const asmArmLanguage = 'arm-a32';
export const asmThumbRuntimeId = 'asm-cortex-m0';
export const asmThumbLanguage = 'arm-thumb';
export const asmA64RuntimeId = 'asm-cortex-a53';
export const asmA64Language = 'arm-a64';
export const isAsmArmLanguage = (language: unknown) =>
  language === asmArmLanguage || language === asmThumbLanguage || language === asmA64Language;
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
export const asmA64Environment: EnvironmentManifest = {
  ...asmArmEnvironment, version: 'a64-cortex-a53/gas-2.43.1/unicorn-2.1.4/1',
  runtime: {...asmArmEnvironment.runtime, id: asmA64RuntimeId},
};
export const asmArmTargets = {
  'armv6-a32': {environment: asmArmEnvironment, language: asmArmLanguage, frame: '/asm-arm/frame.html', model: 5,
    dataset, description: 'ARM1176 · A32 · CPU aislada', requirements: 'ARM1176 en navegador'},
  'armv6m-thumb': {environment: asmThumbEnvironment, language: asmThumbLanguage, frame: '/asm-arm/thumb-frame.html', model: 7,
    dataset: thumbDataset, description: 'Cortex-M0 · Thumb · CPU aislada', requirements: 'Cortex-M0 (Thumb) en navegador'},
  'armv8a-a64': {environment: asmA64Environment, language: asmA64Language, frame: '/asm-arm-a64/frame.html', model: 1,
    dataset: {id: 'cpu-cortex-a53', version: 1}, description: 'Cortex-A53 · A64 · CPU aislada', requirements: 'Cortex-A53 (A64) en navegador'},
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
  const example: ArmExample = {...content, id: `asm-arm/${path}/${id}`, filename: asmArmFile, resultLabel: 'Ver estado esperado'};
  const profile: EnabledPracticeProfile = {...asmArmProfile, id, defaultExampleId: example.id,
    languageId: descriptor.language, runtimeId: descriptor.environment.runtime.id,
    completionId: descriptor.language,
    completionDescription: descriptor.description, defaultDataset: descriptor.dataset};
  return {concept: 'lenguajes/asm-arm/' + path, example, profile, target,
    requirements: descriptor.requirements};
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
  exercise('aarch64/definicion', asmA64RuntimeId, 'armv8a-a64', {
    title: 'Sumar en Cortex-A53 con A64', code: armPrograms.a64Add,
    instructions: 'Ejecuta y cambia el inmediato de ADD para comprobar X0.',
    hint: 'El panel inicializa X30 con una dirección de retorno. RET vuelve a ella.',
    textOutput: 'X0 vale 12. Con el inmediato 9 vale 16.',
  }),
  exercise('aarch64/registros-a64', 'asm-cortex-a53-registros', 'armv8a-a64', {
    title: 'Comparar las vistas X y W', code: armPrograms.a64Wide,
    instructions: 'Cambia 13 por 15. Luego compara MOV W19, #5 con MOVK X19, #5.',
    hint: 'Escribir W19 limpia la mitad alta de X19. MOVK conserva los bloques que quedan fuera del bloque de 16 bits.',
    textOutput: 'X0 vale 9007199254741005 y X19 vale 5. Al cambiar 13 por 15, X0 vale 9007199254741007.',
  }),
  exercise('aapcs64/pila-a64', 'asm-cortex-a53-pila', 'armv8a-a64', {
    title: 'Guardar una pareja de 64 bits en A64', code: armPrograms.a64Stack,
    instructions: 'Compara X0, X19, SP y LR. Edita el sumando de la subrutina.',
    hint: 'STP reserva 16 bytes y guarda X19 y X30. LDP los recupera y devuelve SP a su posición inicial.',
    textOutput: 'X0 vale 12 y X19 vuelve a 0x123400000000004d. SP vuelve a 0x0000000000031000 y LR a 0x0000000000020000.',
  }),
];

export const asmArmPreviewExercises = asmArmPreview
  ? asmArmExercises.filter(item => item.target !== 'armv8a-a64' || asmA64Preview) : [];
export const asmArmPreviewExercise = (concept: string) => asmArmPreviewExercises.find(item => item.concept === concept);

export function createAsmArmDataset(): DatasetAdapter {
  return {async materialize(reference, runtimeId, signal) {
    signal.throwIfAborted();
    const expected = Object.values(asmArmTargets).find(target => target.environment.runtime.id === runtimeId)?.dataset;
    if (!expected || reference.id !== expected.id || reference.version !== expected.version) {
      throw new Error('Entorno ASM ARM desconocido');
    }
    return {reference, bootstrap: '', files: [], schema: asmArmSchema};
  }};
}

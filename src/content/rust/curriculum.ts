type Leaf = readonly [key: string, label: string];
type Group = readonly [key: string, label: string, delivery: 2 | 3 | 4 | 'ampliacion', leaves: readonly Leaf[]];

export const rustAreaId = 'lenguajes';
export const rustToolId = 'rust';
export const rustEdition = '2024';

const definitions: readonly Group[] = [
  ['hola-mundo', 'Hola Mundo', 2, [
    ['instalacion', 'Instalar Rust'], ['rustc-y-cargo', 'rustc y Cargo'],
    ['primer-programa', 'Primer programa'], ['proyecto-cargo', 'Crear un proyecto con Cargo'],
  ]],
  ['salida-y-formato', 'Salida y formato', 2, [
    ['println', 'println!'], ['print', 'print!'], ['interpolacion', 'Interpolación y argumentos posicionales'],
    ['formato', 'Precisión y formato de depuración'], ['stderr', 'Salida de diagnóstico con eprintln!'],
  ]],
  ['comentarios', 'Comentarios', 2, [
    ['linea-y-bloque', 'Comentarios de línea y bloque'], ['documentacion', 'Comentarios de documentación'],
  ]],
  ['variables', 'Variables', 2, [
    ['let', 'let'], ['mut', 'mut'], ['const', 'const'], ['shadowing', 'Shadowing'], ['ambito-de-bloque', 'Ámbito de bloque'],
  ]],
  ['tipos', 'Tipos', 2, [
    ['inferencia', 'Inferencia y anotaciones'], ['enteros', 'Enteros'], ['limites-de-enteros', 'Overflow y underflow de enteros'],
    ['flotantes', 'Punto flotante'], ['booleanos', 'Booleanos'], ['char', 'char y Unicode'],
    ['tuplas', 'Tuplas y unidad'], ['arrays', 'Arrays'], ['conversion-con-as', 'Conversiones con as'],
  ]],
  ['expresiones-y-operadores', 'Expresiones y operadores', 2, [
    ['sentencias-y-expresiones', 'Sentencias y expresiones'], ['bloques', 'Bloques y expresión final'],
    ['aritmetica', 'Operaciones y división'], ['comparacion-y-logica', 'Comparación y lógica'],
  ]],
  ['control-de-flujo', 'Control de flujo', 2, [
    ['if-y-else', 'if y else'], ['rangos', 'Rangos'], ['loop', 'loop'], ['while', 'while'], ['for', 'for'],
    ['break-y-continue', 'break y continue'],
  ]],
  ['funciones', 'Funciones', 2, [
    ['parametros', 'Parámetros'], ['retorno', 'Expresión final y return'],
  ]],
  ['ownership', 'Ownership', 3, [
    ['move', 'Move'], ['copy-y-clone', 'Copy y Clone'], ['ambito-y-destruccion', 'Ámbito y destrucción'],
  ]],
  ['referencias-y-prestamos', 'Referencias y préstamos', 3, [
    ['referencias-compartidas', 'Referencias compartidas'], ['referencias-mutables', 'Referencias mutables'],
    ['conflictos', 'Conflictos de préstamos'],
  ]],
  ['slices-y-texto', 'Slices y texto', 3, [
    ['slices', 'Slices de colecciones'], ['string-y-str', 'String y &str'], ['utf-8', 'UTF-8 y límites de los slices'],
  ]],
  ['structs-y-metodos', 'Structs y métodos', 3, [
    ['struct', 'struct y sus campos'], ['impl', 'impl y receptores'], ['funciones-asociadas', 'Funciones asociadas'],
  ]],
  ['enums-y-patrones', 'Enums y patrones', 3, [
    ['enum', 'enum y sus variantes'], ['match', 'match exhaustivo'], ['if-let', 'if let'], ['option', 'Option'],
  ]],
  ['colecciones', 'Colecciones', 3, [
    ['vec', 'Vec'], ['hashmap', 'HashMap'],
  ]],
  ['errores-y-conversiones', 'Errores y conversiones', 3, [
    ['panic', 'panic!'], ['result', 'Result'], ['propagacion', 'Propagación con ?'],
    ['parse', 'parse'], ['try-from', 'Conversiones con TryFrom'],
  ]],
  ['modulos-crates-y-cargo', 'Módulos, crates y Cargo', 4, [
    ['mod-y-use', 'mod y use'], ['visibilidad', 'Visibilidad'], ['paquetes-y-crates', 'Paquetes y crates'],
    ['binario-y-biblioteca', 'Binarios y bibliotecas'], ['dependencias', 'Dependencias y Cargo.lock'],
  ]],
  ['genericos', 'Genéricos', 4, [
    ['parametros-de-tipo', 'Parámetros de tipo'], ['tipos-genericos', 'Tipos y métodos genéricos'],
  ]],
  ['traits', 'Traits', 4, [
    ['definir-e-implementar', 'Definir e implementar traits'], ['bounds', 'Trait bounds'],
  ]],
  ['lifetimes', 'Lifetimes', 4, [
    ['anotaciones', 'Anotaciones de lifetime'], ['elision', 'Elisión'],
  ]],
  ['closures', 'Closures', 4, [
    ['captura', 'Captura del entorno'], ['move', 'Captura con move'],
  ]],
  ['iteradores', 'Iteradores', 4, [
    ['iter-e-into-iter', 'iter e into_iter'], ['adaptadores', 'Adaptadores'], ['consumidores', 'Consumidores'],
  ]],
  ['pruebas', 'Pruebas', 4, [
    ['unitarias', 'Pruebas unitarias'], ['integracion', 'Pruebas de integración'],
    ['documentacion', 'Pruebas de documentación'],
  ]],
  ['ejemplo-integrador', 'Ejemplo integrador', 4, [['inventario', 'Utilidad de inventario']]],
  ['concurrencia', 'Concurrencia', 'ampliacion', [
    ['hilos-y-join', 'Hilos y join'], ['hilos-con-alcance', 'Hilos con alcance'], ['canales', 'Canales mpsc'],
    ['arc-y-mutex', 'Arc y Mutex'], ['send-y-sync', 'Send y Sync'], ['atomicos', 'Operaciones atómicas'],
    ['interbloqueos', 'Interbloqueos'],
  ]],
  ['async', 'Async', 'ampliacion', [
    ['async-y-await', 'async fn y await'], ['async-move', 'Captura con async move'], ['poll-y-waker', 'Poll y Waker'],
    ['pin-y-unpin', 'Pin y Unpin'], ['ejecutores', 'Ejecutores y tareas'],
    ['concurrencia-cooperativa', 'Concurrencia cooperativa'], ['cancelacion', 'Cancelación de futuros'],
  ]],
  ['macros', 'Macros', 'ampliacion', [
    ['macro-rules', 'Declarar macro_rules!'], ['fragmentos', 'Fragmentos y brazos'], ['repeticion', 'Repetición y comas'],
    ['higiene', 'Higiene de macros'], ['visibilidad-y-crate', 'Visibilidad y $crate'], ['procedimentales', 'Macros procedimentales'],
    ['expansion-y-diagnosticos', 'Expansión y diagnósticos'],
  ]],
  ['unsafe-y-ffi', 'Unsafe y FFI', 'ampliacion', [
    ['punteros-crudos', 'Punteros crudos'], ['funciones-unsafe', 'Funciones unsafe'], ['envolturas-seguras', 'Envolturas seguras'],
    ['abi-y-extern', 'ABI y extern C'], ['repr-c', 'Disposición de datos con repr(C)'],
    ['cstr-y-cstring', 'CStr y CString'], ['proyecto-con-c', 'Proyecto FFI con C'],
  ]],
];

const definition = ['definicion', 'Definición'] as const;

export const rustCurriculum = definitions.map(([key, label, delivery, leaves]) => ({
  key, label, delivery, collapsed: true as const,
  children: [definition, ...leaves].map(([leaf, label]) => {
    const id = rustAreaId + '/' + rustToolId + '/' + key + '/' + leaf;
    return {key: leaf, label, id, path: '/apuntes/' + id};
  }),
}));

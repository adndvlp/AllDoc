# AllDoc — SDD de TypeScript

**Estado:** propuesta de diseño para revisión; no autoriza aún cambios en AllDoc.  
**Fecha:** 29 de noviembre de 2026.  
**Identificador:** `typescript` · **Fuente de contenido:** `specs/typescript.md`.

## 1. Punto de partida y alcance

### Objetivo y versiones

TypeScript es un lenguaje basado en JavaScript con análisis estático de tipos. AllDoc debe permitir consultar la sintaxis, comprender qué comprueba el compilador, identificar diagnósticos y practicar con código editable. El resultado de un programa depende del JavaScript emitido y del entorno que lo ejecuta; una interfaz o una aserción de tipo no valida por sí sola un valor recibido en ejecución. Se distinguirán tres operaciones: comprobar tipos, emitir JavaScript y ejecutar JavaScript. [P1, pp. 14–20; O1, O4]

**Decisiones propuestas:**

| Dimensión | Referencia |
| --- | --- |
| Lenguaje y documentación | TypeScript **7.0**, revisión local propuesta `7.0.2`. El libro principal declara cubrir 7.0; Microsoft anunció 7.0 el 22/07/2026 y el repositorio registra 7.0.2. [P1, p. 13; O2] |
| Motor de práctica inicial | API JavaScript de TypeScript **6.0.3**, paquete `typescript@6.0.3` fijado en el runtime de práctica (no en el sitio completo). TypeScript 7.0 es nativo y no ofrece la API anterior; Microsoft documenta coexistencia mediante `@typescript/typescript6`. No se presume que la CLI nativa funcione en navegador. [O2, O3, O4] |
| Compatibilidad | Núcleo común 6.0/7.0; cada diferencia se marca en su ejemplo. La beta 7.1 no forma parte del perfil base. Si divergen los diagnósticos o la emisión, mantener resultados por versión y limitar el botón integrado a la variante acreditada. [O2, O3] |
| Destino inicial | `ES2022`, no `ESNext` por defecto. Bibliotecas de tipos explícitas; no son polyfills. Ejecutar JS con el motor del navegador en un Worker dedicado. [O5] |
| Entorno local de referencia | Node.js 24.x propuesto, versión de parche fijada al implementar; npm con lockfile, `tsc -p .`, ejecución del JS emitido. Para ejemplos de navegador con DOM, usar un documento HTML propio y servidor estático local. |
| Sitio | Docusaurus, React, TypeScript, MDX, CodeMirror, Cloudflare Pages y origen separado en Workers Static Assets, según [G]. No actualizar la versión de TypeScript del sitio por introducir este perfil. |

**Prerrequisitos del lector:** variables, funciones, objetos, arrays, control de flujo y módulos básicos de JavaScript; nociones de terminal para proyectos locales. Incluir una transición desde JavaScript y referencias cruzadas a sus conceptos, sin convertir TypeScript en un duplicado del catálogo de JavaScript. No exigir React, Node.js ni conocimientos de compiladores para las primeras fichas.

**Dentro del alcance:** tipos elementales, inferencia, compatibilidad, objetos e interfaces, funciones, uniones, narrowing, genéricos, manipulación avanzada de tipos, utilidades, clases, módulos y declaraciones, interoperabilidad JS, asincronía, iteradores, decoradores, configuración, pruebas, depuración y proyectos. API DOM, Node, JSX/TSX y paquetes externos son perfiles de uso, no propiedades intrínsecas de TypeScript. Los temas de frameworks se limitan al tipado y a proyectos pequeños; React/Angular completos, librerías específicas, bundlers en profundidad, diseño de compiladores, despliegue backend y metaprogramación extrema quedan fuera de la primera versión del catálogo.

### Inventario y tratamiento del material adjunto

Las páginas indicadas son páginas físicas del PDF, no necesariamente la numeración impresa. Se usa P1 como columna vertebral contemporánea y los otros libros para progresión y ejemplos. La referencia normativa operativa será Handbook, TSConfig y notas de versión, no los tutoriales históricos. Las explicaciones y ejemplos de AllDoc serán propios, sin copiar textos o fragmentos de los libros.

| ID / material | Edición y contenido identificado | Destino y tratamiento |
| --- | --- | --- |
| P1 · `the-concise-typescript-book.pdf`, Simone Poggiali, 165 pp. | Declara TS 7.0 (p. 13); índice pp. 6–13; introducción y emisión pp. 14–21; herramientas y configuración pp. 22–30. Incluye tipos avanzados, utilidades, clases, genéricos, interoperabilidad, decoradores, `using`, atributos de importación e `import defer`. | Base para G01–G19. Reordenar los operadores por prerrequisitos, separar narrowing de tipos compuestos, separar herramientas de sintaxis. Revisar versión y soporte efectivo de las propuestas y de las APIs antes de publicar. |
| P2 · `typescript-manual-valverde.pdf`, Emmanuel Valverde Ramos y Pedro Hernández-Mora de Fuentes, 112 pp. | Material de época TS 2.0/ES2016 (versión exacta no declarada en el índice; metadatos PDF 2016). Índice pp. 2–3; tipos pp. 12–29; módulos, automatización y decoradores al final. | Conservar progresión y familias de ejemplos: G01–G07, G10–G14, G17. Trasladar `let`, `const`, flechas, destructuración, IIFE, bucles y promesas a G02/G05/G13/G14. Actualizar enums de cadena, tuplas, inferencia, guardas, `private`, emisión y decoradores. No recomendar `tsd`. |
| P3 · `typescript-introduccion-adictos-trabajo.pdf`, 9 pp. | Tutorial de etapa anterior a ES6 generalizado; versión no indicada. pp. 2–5: tipos, clases/interfaces, módulos, genéricos; pp. 5–9: `.d.ts`, compilador, Grunt/Gulp y emisión AMD. | G01, G03–G07, G10–G12, G17. Conservar el ejemplo conceptual de varios archivos y la comparación TS/JS; sustituir el flujo principal AMD/RequireJS por ESM; mantener historial en nota, no comandos antiguos como receta vigente. |
| P4 · `typescript-para-principiantes-envato-tuts.pdf`, 54 pp. | Compilación de tutoriales de distintas épocas; p. 4 muestra 0.8.1-1; pp. 20–54 cubren introducción, tipos, interfaces, clases y genéricos, sin versión única acreditada. | G01, G03–G07, G10, G16. Conservar los ejemplos pequeños y contrastes válidos/inválidos; separar errores de compilación y de ejecución; corregir referencias `.js` como entradas de `tsc` en los ejemplos que deberían ser `.ts`; no reutilizar instaladores obsoletos. |
| P5 · `typescript-aprendizaje.pdf`, 124 pp., recopilación Stack Overflow Documentation / RIP Tutorial | Cap. 1 lista hasta 2.4.1 (27/06/2017, PDF p. 11); índice pp. 2–9, licencia/aviso p. 10. Caps. 3–24: arrays, declaraciones, configuración, null, decoradores, depuración, enums, tests, funciones, genéricos, paquetes, interfaces, clases, módulos, mixins y guards. Caps. 25–30: AngularJS, SystemJS, React, RequireJS y webpack. | G01–G07, G10–G12, G15–G19. Conservar familias de pruebas y proyectos, actualizar tooling; TSLint, AngularJS, loaders y REPL antiguos solo como contexto histórico/migración. No copiar recetas ni asumir que versiones actuales de las herramientas son compatibles con las de la recopilación. |
| P6 · `fuentes-para-hacer-crawl-y-scrap.txt` | Tres URLs; páginas de repositorios y artículo consultadas, sin fijar commit de los repositorios ni hacer crawl recursivo. | S1–S3: complemento para secuencia de tipos, aplicaciones avanzadas y legibilidad/pruebas. No sustituyen a O1–O9 ni amplían automáticamente el alcance a todos sus capítulos. |

### Correcciones y huecos que debe resolver el temario

| Afirmación o enfoque del material | Tratamiento en AllDoc |
| --- | --- |
| P2, pp. 5, 12–15: sin anotación se presupone `any`; tipado estático descrito como garantía de ausencia de errores. | G03/G04: distinguir inferencia, `noImplicitAny`, `any` explícito y límites de la comprobación estática. [O1, O5] |
| P2, pp. 14, 16–17: `let` con literal se presenta como tipo literal fijo; acceso fuera de tupla y enums solo numéricos. | G03/G04/G09: comparar ampliación de literales, `const` y `as const`; diagnósticos de índice fijo; enum numérico y de cadena, variantes y mapeo inverso. [O1] |
| P2, p. 5 frente a P4, p. 9 y P1, pp. 17–18: un error impediría emitir JS. | G01/G16: mostrar el caso con `noEmitOnError: true` y contrastar una emisión permitida de forma explícita en un ejemplo controlado. El panel no ejecutará automáticamente con errores. [O5] |
| P2/P4/P5: `private` como accesibilidad; casts descritos como conversión, `void` incluyendo `null` sin condiciones. | G03/G06/G10: separar aserciones de conversiones, `private` de `#private`, `void` de `undefined` y `never`; explicar el contexto `strictNullChecks`. [O1] |
| P2/P3/P5: decoradores tradicionales y metadatos, AMD, `module` antiguo, `target: es5`, `tsd`, TSLint. | G11/G12/G15–G17: decoradores estándar vs `experimentalDecorators`; ESM y CJS en perfiles separados; notas de migración para opciones eliminadas en 7.0; `@types`, npm scripts y herramientas actuales solo con versiones verificadas. [O2, O3, O6] |
| P1, pp. 20–28 y 23–24: mezcla el historial de targets y APIs con 7.0. | Etiquetar versiones. No atribuir la API JS de 6.0 a 7.0; no usar ES3/ES5 en el perfil principal, no prometer que bajar `target` instala APIs del runtime. [O2, O3, O5] |
| Huecos respecto de cursos antiguos. | Completar `unknown`, `satisfies`, acceso indexado, `keyof`, utilidades, mapped/conditional/template literal types, `infer`, `import type`, controles estrictos, diagnóstico por versión y validación de datos externos. [P1, índice; O1, O5, O7] |

### Bloques de publicación

- **A — Fundamentos:** G01–G05. Primera publicación editorial posterior al punto 1; código local autocontenido y resultados esperados.
- **B — Modelado y tipos:** G06–G10. Objetos, narrowing, genéricos, enums y clases.
- **C — Tipos avanzados y código modular:** G11–G14. Transformaciones de tipos, módulos/declaraciones, errores y asincronía/iteración.
- **D — Proyectos y variantes:** G15–G19. Decoradores, compilador, herramientas, plataformas y ejercicio integrador.
- **E — Práctica:** transversal a A–D; habilitar por ejemplo únicamente después del prototipo técnico y de la integración. La publicación editorial no espera al motor.

## 2. Temario y dependencias

El orden de los grupos es pedagógico; los identificadores G01–G19 son exclusivos del SDD y no se muestran en la navegación. Cada fila del árbol contiene títulos visibles y claves explícitas. La clave completa de la ficha se compone como `typescript/<grupo>/<ficha>`. `definicion` se repite entre grupos de forma intencional; no dentro de un mismo grupo. Las notas de variantes viven con el concepto que las explica.

### G01 — Introducción (`introduccion`)

**Prerrequisitos:** JavaScript básico. **Bloque:** A. **Objetivo:** Distinguir lenguaje, compilador y runtime. **Base:** P1 pp. 14–24; P2–P5 introducción; O1–O5.

- Definición — `definicion`
- Qué es TypeScript — `que-es-typescript`
- TypeScript frente a JavaScript — `typescript-vs-javascript`
- Instalación local de tsc — `instalacion-tsc`
- Hola mundo — `hola-mundo`
- Comprobar tipos y emitir JavaScript — `comprobacion-y-emision`
- Diagnósticos del compilador — `diagnosticos`
- Versiones y compatibilidad — `versiones`

### G02 — Sintaxis y fundamentos de JavaScript (`sintaxis`)

**Prerrequisitos:** G01. **Bloque:** A. **Objetivo:** Consultar sintaxis compartida, destacando el efecto sobre tipos. **Base:** P1 pp. 20–21; P2 índice y pp. 21–27; O1.

- Definición — `definicion`
- let, const y var — `declaraciones`
- Ámbito y sombreado — `ambito`
- Operadores y coerción — `operadores`
- Template literals — `template-literals`
- Desestructuración — `desestructuracion`
- Spread y rest en valores — `spread-rest`
- if, switch y bucles — `control-de-flujo`
- for...in y for...of — `for-in-for-of`
- Optional chaining (?.) — `optional-chaining`
- Nullish coalescing (??) — `nullish-coalescing`

### G03 — Tipos básicos (`tipos-basicos`)

**Prerrequisitos:** G01–G02. **Bloque:** A. **Objetivo:** Identificar valores y tipos, incluidas ausencias y tipos especiales. **Base:** P1 índice pp. 8–9; P2 pp. 13–20; P4 pp. 26–34; P5 cap. 22; O1.

- Definición — `definicion`
- string — `string`
- number — `number`
- boolean — `boolean`
- bigint — `bigint`
- symbol — `symbol`
- null y undefined — `null-undefined`
- any — `any`
- unknown — `unknown`
- void — `void`
- never — `never`
- object, Object y {} — `object`
- Arrays (T[] y Array<T>) — `arrays`
- ReadonlyArray y readonly T[] — `readonly-arrays`
- Tuplas — `tuplas`
- Tuplas opcionales, rest y etiquetadas — `tuplas-variantes`
- Tipos literales — `tipos-literales`
- Wrappers frente a primitivos — `wrappers`

### G04 — Sistema de tipos e inferencia (`sistema-de-tipos`)

**Prerrequisitos:** G03. **Bloque:** A. **Objetivo:** Explicar asignabilidad y diferencias entre declarar, inferir y afirmar. **Base:** P1 índice pp. 7–8; P4 pp. 7–9; O1, O5, O7.

- Definición — `definicion`
- Anotaciones de tipo — `anotaciones`
- Inferencia de tipos — `inferencia`
- Tipado contextual — `tipado-contextual`
- Widening y literal inference — `widening`
- Aserción as y sintaxis angular — `aserciones`
- as const — `as-const`
- satisfies — `satisfies`
- Aserción no nula (!) — `non-null-assertion`
- Tipos como conjuntos — `tipos-como-conjuntos`
- Tipado estructural y asignabilidad — `tipado-estructural`
- Espacios de tipos y valores — `tipos-y-valores`
- Compatibilidad y límites del análisis — `compatibilidad`

### G05 — Funciones (`funciones`)

**Prerrequisitos:** G03–G04. **Bloque:** A. **Objetivo:** Tipar entradas, salidas y callbacks. **Base:** P1 índice pp. 9–12; P2 pp. 27–29; P4 pp. 11–13; P5 cap. 11; O1.

- Definición — `definicion`
- Declaraciones y expresiones — `declaraciones`
- Parámetros y retorno — `parametros-y-retorno`
- Parámetros opcionales — `opcionales`
- Valores por defecto — `predeterminados`
- Parámetros rest — `rest`
- Funciones flecha — `arrow-functions`
- this y parámetro this — `this`
- Callbacks y firmas de función — `callbacks`
- Firmas de llamada y construcción — `call-construct-signatures`
- Sobrecargas — `overloads`
- Funciones que retornan void o never — `void-never`
- IIFE y closures — `iife-closures`

### G06 — Objetos, alias e interfaces (`objetos-e-interfaces`)

**Prerrequisitos:** G03–G05. **Bloque:** B. **Objetivo:** Modelar objetos y contratos estructurales. **Base:** P1 índice pp. 8–10; P2 interfaces; P3 pp. 3–5; P4 pp. 35–41; P5 cap. 15; O1.

- Definición — `definicion`
- Tipos de objeto — `tipos-de-objeto`
- Alias type — `type-alias`
- Interfaces — `interfaces`
- Propiedades opcionales (?) — `opcionales`
- Propiedades readonly — `readonly`
- Firmas de índice — `index-signatures`
- Excess property checks y freshness — `excess-property-checks`
- Tipos débiles — `weak-types`
- Extender interfaces — `extends`
- Composición por intersección — `intersection-composition`
- Declaration merging — `declaration-merging`
- interface frente a type — `interface-vs-type`
- Exactitud de propiedades opcionales — `exact-optional-property-types`

### G07 — Uniones y narrowing (`uniones-y-narrowing`)

**Prerrequisitos:** G03–G06. **Bloque:** B. **Objetivo:** Refinar tipos con evidencia de valores y flujo de control. **Base:** P1 índice pp. 8–9; P2 type union/guards; P5 caps. 6,20,22; O1.

- Definición — `definicion`
- Union types (|) — `union-types`
- Intersection types (&) — `intersection-types`
- strictNullChecks — `strict-null-checks`
- Análisis de flujo de control — `control-flow-analysis`
- typeof — `typeof`
- Truthiness — `truthiness`
- Igualdad y comprobación de null — `equality`
- Operador in — `in`
- instanceof — `instanceof`
- Predicados is — `type-predicates`
- Funciones de aserción (asserts) — `assertion-functions`
- Uniones discriminadas — `discriminated-unions`
- Exhaustividad con never — `exhaustividad`
- switch (true) — `switch-true`

### G08 — Genéricos (`genericos`)

**Prerrequisitos:** G04–G07. **Bloque:** B. **Objetivo:** Conservar relaciones de tipos y restringir operaciones. **Base:** P1 índice pp. 7,10–11; P2 pp. 29 y ss.; P3 p. 5; P4 pp. 48–53; P5 cap. 12; O1.

- Definición — `definicion`
- Funciones genéricas — `generic-functions`
- Inferencia y argumentos de tipo — `inferencia`
- Alias e interfaces genéricas — `generic-types`
- Restricciones extends — `constraints`
- keyof como restricción — `keyof-constraint`
- Parámetros por defecto — `defaults`
- Parámetros const — `const-type-parameters`
- Narrowing contextual de genéricos — `contextual-narrowing`
- Varianza y anotaciones in/out — `variance`
- NoInfer<T> — `no-infer`

### G09 — Enumeraciones (`enumeraciones`)

**Prerrequisitos:** G03–G08. **Bloque:** B. **Objetivo:** Distinguir enums con valor en runtime y alternativas literales. **Base:** P1 índice p. 8; P2 pp. 17–18; P4 pp. 32–33; P5 cap. 9; O1.

- Definición — `definicion`
- Enums numéricos — `numeric-enums`
- Enums de cadena — `string-enums`
- Enums heterogéneos — `heterogeneous-enums`
- Miembros constantes y calculados — `computed-members`
- Reverse mapping — `reverse-mapping`
- const enum — `const-enum`
- Enums ambientales — `ambient-enums`
- Objetos as const frente a enum — `enum-vs-as-const`

### G10 — Clases (`clases`)

**Prerrequisitos:** G05–G08. **Bloque:** B. **Objetivo:** Tipar objetos con comportamiento, diferenciando comprobación y ejecución. **Base:** P1 índice p. 10; P2 clases; P3 pp. 3–5; P4 pp. 42–47; P5 caps. 16,17,21; O1.

- Definición — `definicion`
- Campos y métodos — `campos-y-metodos`
- constructor y new — `constructor`
- Inicialización estricta — `strict-property-initialization`
- public, private y protected — `access-modifiers`
- Campos privados # — `private-fields`
- readonly en clases — `readonly`
- Parameter properties — `parameter-properties`
- get y set — `accessors`
- Auto-accessors — `auto-accessors`
- this y tipos polimórficos — `this`
- Herencia extends y super — `herencia`
- override y noImplicitOverride — `override`
- implements — `implements`
- Clases abstractas — `abstract`
- Miembros y bloques static — `static`
- Constructores privados y protegidos — `constructores-restringidos`
- Clases genéricas — `generic-classes`
- Sobrecarga de métodos y constructores — `overloads`
- Mixins — `mixins`

### G11 — Manipulación de tipos (`manipulacion-de-tipos`)

**Prerrequisitos:** G06–G09. **Bloque:** C. **Objetivo:** Construir tipos a partir de tipos y valores; casos de composición. **Base:** P1 índice pp. 9,11–13; O1, O7.

- Definición — `definicion`
- keyof — `keyof`
- typeof en posición de tipo — `type-query`
- Indexed access types (T[K]) — `indexed-access-types`
- Tipos a partir de módulos — `import-types`
- Mapped types — `mapped-types`
- Modificadores de tipos mapeados — `mapped-modifiers`
- Key remapping con as — `key-remapping`
- Conditional types — `conditional-types`
- Distributividad — `distributive-conditional-types`
- infer — `infer`
- Template literal types — `template-literal-types`
- Index signatures con patrones — `template-index-signatures`
- Tipos recursivos — `recursive-types`
- Conditional types recursivos — `recursive-conditional-types`
- Variadic tuple types — `variadic-tuples`
- Partial<T> — `partial`
- Required<T> — `required`
- Readonly<T> — `readonly`
- Record<K,T> — `record`
- Pick<T,K> — `pick`
- Omit<T,K> — `omit`
- Exclude<T,U> — `exclude`
- Extract<T,U> — `extract`
- NonNullable<T> — `non-nullable`
- Parameters<T> — `parameters`
- ConstructorParameters<T> — `constructor-parameters`
- ReturnType<T> — `return-type`
- InstanceType<T> — `instance-type`
- Awaited<T> — `awaited`
- ThisParameterType<T> — `this-parameter-type`
- OmitThisParameter<T> — `omit-this-parameter`
- ThisType<T> — `this-type`
- Uppercase<T> — `uppercase`
- Lowercase<T> — `lowercase`
- Capitalize<T> — `capitalize`
- Uncapitalize<T> — `uncapitalize`

### G12 — Módulos y declaraciones (`modulos-y-declaraciones`)

**Prerrequisitos:** G06–G11. **Bloque:** C. **Objetivo:** Separar contratos estáticos, resolución y carga de módulos. **Base:** P1 índice pp. 11–13; P2/P3 módulos; P5 caps. 4,13,18,19; O1, O2, O8.

- Definición — `definicion`
- Scripts frente a módulos — `script-vs-module`
- export e import nombrados — `named-import-export`
- Export default — `default-export`
- Reexportaciones y barrels — `reexports`
- import type y export type — `type-only-import-export`
- import() dinámico — `dynamic-import`
- Atributos de importación (with) — `import-attributes`
- import defer — `import-defer`
- ESM frente a CommonJS — `esm-commonjs`
- Extensiones .ts, .mts, .cts y .js — `extensiones`
- Resolución nodenext y bundler — `module-resolution`
- Namespaces — `namespaces`
- declare y ambient declarations — `ambient-declarations`
- Archivos .d.ts — `declaration-files`
- Directivas triple slash — `triple-slash`
- Module augmentation — `module-augmentation`
- @types y DefinitelyTyped — `types-packages`
- Publicación de declaraciones — `publishing-types`
- Migración JS con allowJs y checkJs — `javascript-migration`
- JSDoc y TSDoc — `jsdoc-tsdoc`

### G13 — Errores y validación (`errores-y-validacion`)

**Prerrequisitos:** G05–G08. **Bloque:** C. **Objetivo:** Modelar resultados y validar entradas no confiables. **Base:** P1 índice p. 12; P5 cap. 2; O1, O5.

- Definición — `definicion`
- throw y Error — `throw-error`
- try, catch y finally — `try-catch-finally`
- unknown en catch — `unknown-catch`
- Errores personalizados — `custom-errors`
- JSON.parse y datos unknown — `parse-json`
- Validación en runtime — `runtime-validation`
- Patrón Result y errores tipados — `result-pattern`
- @ts-expect-error y @ts-ignore — `ts-directives`

### G14 — Asincronía e iteración (`asincronia-e-iteracion`)

**Prerrequisitos:** G05–G08 y G13. **Bloque:** C. **Objetivo:** Tipar operaciones asíncronas sin depender de servicios reales. **Base:** P1 índice p. 12; P2 promesas/generators/async await; O1, O5.

- Definición — `definicion`
- Promise<T> — `promise`
- then, catch y finally — `promise-methods`
- async y await — `async-await`
- Promise.all y Promise.allSettled — `promise-all`
- Promise.race y Promise.any — `promise-race-any`
- Errores asíncronos — `async-errors`
- Iterable e Iterator — `iterables-iterators`
- Symbol.iterator — `symbol-iterator`
- Generadores y yield — `generators`
- Generadores asíncronos — `async-generators`
- for await...of — `for-await-of`

### G15 — Decoradores y gestión de recursos (`decoradores-y-recursos`)

**Prerrequisitos:** G10–G14. **Bloque:** D. **Objetivo:** Separar sintaxis moderna, legado y APIs del runtime. **Base:** P1 índice pp. 10,13; P2 decoradores; P5 cap. 7; O6.

- Definición — `definicion`
- Decoradores estándar (@) — `standard-decorators`
- Decoradores de clase — `class-decorators`
- Decoradores de métodos — `method-decorators`
- Decoradores de campos — `field-decorators`
- Decoradores de accesores — `auto-accessor-decorators`
- Context y addInitializer — `decorator-context`
- Composición y orden — `decorator-order`
- experimentalDecorators — `legacy-decorators`
- Decoradores de parámetros — `parameter-decorators`
- Metadatos de decoradores — `decorator-metadata`
- using y Symbol.dispose — `using`
- await using y Symbol.asyncDispose — `await-using`

### G16 — Compilador y configuración (`compilador-y-configuracion`)

**Prerrequisitos:** G01–G15 (lectura de opciones básicas desde G01). **Bloque:** D. **Objetivo:** Controlar perfiles reproducibles y distinguir CLI de API. **Base:** P1 pp. 22–30; P2 instalación; P3 pp. 6–9; P5 caps. 5,23; O2–O5.

- Definición — `definicion`
- tsc y tsc --init — `tsc-cli`
- tsconfig.json — `tsconfig`
- files, include y exclude — `files-include-exclude`
- extends y configuración compartida — `extends`
- target — `target`
- lib — `lib`
- module y moduleResolution — `module`
- strict — `strict`
- noImplicitAny y strictFunctionTypes — `strict-options`
- noUncheckedIndexedAccess — `no-unchecked-indexed-access`
- exactOptionalPropertyTypes — `exact-optional-property-types`
- noEmit y noEmitOnError — `emit`
- rootDir y outDir — `directories`
- declaration y declarationMap — `declarations`
- sourceMap — `source-maps`
- types y typeRoots — `types`
- paths y resolución — `paths`
- isolatedModules y verbatimModuleSyntax — `isolated-modules`
- erasableSyntaxOnly — `erasable-syntax-only`
- skipLibCheck — `skip-lib-check`
- esModuleInterop — `es-module-interop`
- importHelpers y tslib — `import-helpers`
- incremental y watch — `incremental-watch`
- Project references y tsc -b — `project-references`
- Diagnósticos por versión — `diagnostics`
- Opciones obsoletas en 6.0 y 7.0 — `deprecated-options`
- Compiler API y Language Service — `compiler-api`

### G17 — Herramientas, depuración y pruebas (`herramientas-y-pruebas`)

**Prerrequisitos:** G12, G16. **Bloque:** D. **Objetivo:** Ejecutar proyectos locales y comprobar su comportamiento. **Base:** P1 instalación; P2/P3 automatización; P5 caps. 8,10,14,24,27,30; S3.

- Definición — `definicion`
- npm, package.json y lockfile — `npm`
- Scripts build/check/test — `scripts`
- Depuración con source maps — `debugging`
- Pruebas unitarias — `unit-tests`
- Pruebas de tipos — `type-tests`
- Cobertura — `coverage`
- Linting y formato — `lint-format`
- Bundlers y transpiladores — `bundlers`
- Migración de tooling antiguo — `legacy-tooling`

### G18 — Entornos y aplicaciones (`entornos-y-aplicaciones`)

**Prerrequisitos:** G12–G17. **Bloque:** D. **Objetivo:** Aplicar perfiles de compilación a runtimes reales sin mezclarlos. **Base:** P1 índice pp. 12–13; P5 caps. 13,25–30; O5, O8, O9.

- Definición — `definicion`
- TypeScript en navegador — `browser`
- DOM y eventos tipados — `dom`
- Fetch y validación de respuestas — `fetch`
- TypeScript en Node.js — `nodejs`
- Type stripping en Node — `node-type-stripping`
- Sistema de archivos y procesos — `node-apis`
- Paquetes externos — `external-packages`
- JSX y TSX — `jsx-tsx`
- Tipado de props y eventos React — `react-types`
- Interoperabilidad con frameworks — `frameworks`

### G19 — Ejercicios integradores (`ejercicios`)

**Prerrequisitos:** G01–G18 según variante. **Bloque:** D. **Objetivo:** Combinar conceptos y comprobar sus límites. **Base:** Síntesis propia a partir de P1–P5, S2–S3 y O1.

- Definición — `definicion`
- Catálogo de productos tipado — `catalogo-tipado`
- Validar pedidos externos — `validar-pedidos`
- Servicios asíncronos simulados — `servicio-asincrono`
- Proyecto ESM de pedidos — `proyecto-esm`
- Pruebas y refactorización — `pruebas-refactorizacion`
- Variante DOM o Node — `variante-dom-node`

**Inventario propuesto: 19 grupos y 280 fichas** (incluye las 19 fichas Definición). Las fichas de configuración que referencian un concepto ya explicado (p. ej., `exactOptionalPropertyTypes`) tendrán un enfoque de opción y remitirán a la semántica; no duplicarán sus ejemplos ni su identidad. Los operadores con doble significado (`typeof`, `extends`, `as`) tendrán búsquedas y enlaces cruzados según su posición sintáctica.

### Reglas de progresión y ejercicios

- G01 presenta un archivo mínimo y una configuración fija; G16 explica cada opción en profundidad. G02 usa `?.` y `??` de manera introductoria; G07 formaliza nulabilidad. G03 muestra `never` y G07 lo aplica a exhaustividad. G08 presenta `keyof` como restricción; G11 lo desarrolla formalmente. No exigir leer una ficha posterior para ejecutar la introducción.
- En G11, cada utilidad tiene su propia ficha y al menos un ejemplo positivo y uno que discrimine un error de tipo. `NoInfer<T>` se define en G08 y se indexa también desde el grupo G11. Los ejemplos deben explicar tanto el tipo obtenido como una observación verificable del compilador; no imprimir tipos como si fueran valores.
- Ejercicio de G19: catálogo de pedidos de una librería. A: calcular totales tipados. B: modelar estados y entidades, encontrar por ID con un genérico y comprobar exhaustividad. C: construir DTOs con `Pick`/`Omit`, validar JSON `unknown`, simular consulta asíncrona y separar archivos. D: proyecto ESM, pruebas unitarias y de tipos, variante DOM o Node con requisitos propios. Las primeras tres fases pueden ser ejemplos de un archivo; el proyecto ESM es local hasta verificar su cargador virtual. El dataset y resultados se concretan en §4.
- No se asignan rutas de catálogo distintas al mismo concepto por aparecer en Lenguajes y en otra área. Una ficha de otra herramienta enlaza la canónica o la referencia desde su propia aplicación específica.

## 3. Contrato editorial y navegación

**Fuente versionada:** `specs/typescript.md` (contenido futuro, distinto de este SDD). `# TypeScript` como título, `##` para grupo, `###` para ficha, `####` para ejemplo. Cada grupo comienza con `### Definición`. Los encabezados visibles no llevan numeración. Los grupos deben disponer de clave estable; la forma de serializar esa clave se ajustará al parser real del repositorio. Cada ficha incluye **Clave**, **Definición**, **Búsqueda**, **Para recordar** y **Nota** cuando aclare una trampa o variante. Cada ejemplo declara objetivo, código/pasos, requisitos, resultado esperado y, si aplica, diagnóstico y corrección. Las referencias cercanas podrán ser enlaces a Handbook y notas de versión; no incluir material de origen sin revisar su licencia.

**Identidad y representación propuesta:**

| Campo | Contrato |
| --- | --- |
| Grupo/ficha | `typescript/<grupo>/<ficha>`; claves ASCII, minúsculas, guiones, únicas en su ámbito; sin claves derivadas de títulos traducidos. |
| Ejemplo | Identificador estable dentro de ficha (p. ej. `total-valido`), código de lenguaje `ts`, `tsx`, `js`, `json`, `bash` según contenido. |
| Requisitos | Versión de TS, `target`, `lib`, perfil (`ts-worker`, `local-node`, `local-dom`, `local-project`, `typecheck-only` como nombres propuestos), archivos y dependencias; no inferir ejecución por encontrar un bloque `ts`. |
| Resultado | `stdout`, `diagnostic`, `typecheck`, `emit`, `runtime-error`, `effect`, `test` o `procedure` como clasificación conceptual, no formato de parser confirmado. |
| Habilitación | Registro de capacidades y evidencia por ejemplo/perfil/version; predeterminado local. La ficha puede tener varias variantes con acciones distintas. |
| Búsqueda | Título, alias en español e inglés, símbolos/sintaxis, opciones y códigos TS pertinentes; preservar `keyof`, `T[K]`, `?.`, `#`, `TS2345`, etc., aunque el tokenizador de texto los normalice. |

No se exige introducir todos esos campos en Markdown si el generador existente los resuelve en un manifiesto lateral; en punto 1 validar la forma que ya utiliza AllDoc. La siguiente ficha es un ejemplo de **contenido editorial**, no una ficha que se haya añadido al sitio. Los rótulos adicionales de ejecución son propuesta que debe mapearse al contrato existente.

````markdown
# TypeScript

## Funciones

### Definición

**Clave:** `definicion`

**Definición:** Una función reúne instrucciones reutilizables. TypeScript puede
comprobar los tipos de sus argumentos y del resultado antes de ejecutarla.

**Búsqueda:** función, function, parámetros, retorno, function type

**Para recordar:** Los tipos de parámetros y retorno no validan los valores por sí solos en ejecución.

### Parámetros y retorno

**Clave:** `parametros-y-retorno`

**Definición:** Las anotaciones de parámetros delimitan los argumentos aceptados
por el comprobador. La anotación tras `)` indica el tipo de retorno.

**Búsqueda:** parámetros tipados, return type, function, number, TS2345

**Para recordar:** Si TypeScript puede inferir el retorno, la anotación no siempre es necesaria.

**Nota:** Una aserción `as` no convierte un texto en número.

#### Calcular el importe

**Objetivo:** Comprobar dos parámetros numéricos y mostrar el importe.

**Requisitos:** TypeScript 7.0.2 local, perfil ES2022 de la guía de práctica;
TypeScript 6.0.3 en navegador cuando se acredite. Sin dependencias externas.

```ts
function total(precio: number, cantidad: number): number {
  return precio * cantidad;
}
console.log(total(25, 3));
```

**Resultado esperado:** `75`. Cambiar el segundo argumento a `4` produce `100`.

#### Detectar un argumento incorrecto

**Objetivo:** Verificar que una cadena no satisface un parámetro `number`.

**Requisitos:** Mismo perfil, `strict: true`, `noEmitOnError: true`.

```ts
function total(precio: number, cantidad: number): number {
  return precio * cantidad;
}
console.log(total(25, "4"));
```

**Resultado esperado:** error TS2345 en el segundo argumento; referencia:
`Argument of type 'string' is not assignable to parameter of type 'number'.`
No ejecutar el JS. Sustituir `"4"` por `4` para obtener `100`.

**Fuente:** [More on Functions](https://www.typescriptlang.org/docs/handbook/2/functions.html).
````

### Navegación y búsqueda

Rutas propuestas (adaptar al generador de rutas existente, no introducir otra convención sin verificar):

- `/apuntes/lenguajes/typescript/` — entrada del lenguaje; grupos contraídos por defecto, salvo el activo cuando se llega directamente a una ficha.
- `/apuntes/lenguajes/typescript/funciones/` — resolver a la ficha Definición del grupo mediante el mecanismo canónico del sitio; no crear dos documentos indexados.
- `/apuntes/lenguajes/typescript/funciones/definicion/` — destino canónico de ejemplo.
- `/apuntes/lenguajes/typescript/funciones/parametros-y-retorno/` — ficha canónica; los ejemplos podrían usar ancla estable `#calcular-el-importe` si el parser lo admite.
- `/apuntes/lenguajes/typescript/manipulacion-de-tipos/return-type/` — ficha de consulta directa.

Pruebas de aceptación: carga directa y recarga desde Pages de la URL profunda; expandir solo las ramas necesarias de Lenguajes → TypeScript → Funciones; selección correcta y scroll visible, volver al listado sin expandir todos los grupos, teclado y foco; búsqueda por `TypeScript`, `satisfies`, `tipo de retorno`, `ReturnType`, `TS2345`, `?.` y `T[K]`; favoritos y recientes apuntan a la misma clave en todas las entradas y persisten tras recarga. Comparar con perfiles existentes de JavaScript/SQL/Rust sin modificar sus claves. Si una ruta cambia después de publicarse, preservar redirección/alias y migración de identificador; antes de publicar basta validar ausencia de colisiones.

### Resultados editoriales comprobables

- Éxito de tipos: salida explícita del comprobador sin diagnósticos de error; para comparar tipos usar un fixture `type Equal<A,B> = ...` + `Expect<T extends true>` cuando sea apropiado, o asignabilidad positiva/negativa, no una impresión ficticia de tipos. Un `@ts-expect-error` debe ir acompañado de una prueba de que el error no queda oculto al quitarlo (y TS2578 si deja de producir error).
- Error intencional: una variante independiente, diagnóstico real, fichero/línea/columna, código y corrección; no obligar a que el texto traducido coincida entre versiones. Si el compilador emite aun con errores en una comparación didáctica, indicarlo de forma explícita y no reutilizar JS de una ejecución anterior.
- Error de runtime: `TypeError`, `Error`, `RangeError`, etc., con propiedad verificable; distinguirlo del error de tipos. No fijar stacks exactos entre motores JS.
- Resultados deterministas: entradas literales, fechas ISO y zona fija si procede, ordenación explícita, promesas simuladas con orden garantizado. Para `Promise.race` no basar el criterio en temporizaciones reales; controlar resolución y verificar la propiedad relevante.
- Todos los resultados de referencia del temario están pendientes de validación con las versiones objetivo salvo la evidencia local limitada de §8. No convertir el resultado esperado en evidencia observada automáticamente.

## 4. Datos, archivos y proyectos

### Modelo de práctica

Se adopta el enfoque de ejemplos autocontenidos (como Rust en [G]), no un dataset global obligatorio. Para ejemplos de tipos simples, incluir literales en `main.ts`. Para ejercicios de negocio relacionados (G06–G08, G10–G14, G19), reutilizar una **semilla de dominio** versionada; la práctica de cada ficha recibe una copia, no datos persistentes de otras fichas. No mostrar **Datos** si el código ya contiene los literales. Si posteriormente se ofrece proyecto con semilla editable separada, habilitar una pestaña/sección Datos encima del editor con `seed.ts`/JSON, lectura y reinicio; requiere prueba del perfil multiarchivo.

Semilla propuesta (código original, importable o copiable al archivo único). Precios en centavos enteros, moneda MXN únicamente como ejemplo; evitar errores de punto flotante en los totales.

```ts
export type Estado = "pendiente" | "pagado" | "cancelado";
export interface Producto {
  readonly id: string;
  nombre: string;
  precioCentavos: number;
  stock: number;
  categoria?: "libros" | "papeleria";
}
export interface Cliente { readonly id: string; nombre: string; email?: string }
export interface Linea { productoId: string; cantidad: number }
export interface Pedido {
  readonly id: string;
  clienteId: string;
  estado: Estado;
  lineas: Linea[];
}
export function crearSemilla() {
  const productos: Producto[] = [
    { id: "p1", nombre: "Cuaderno", precioCentavos: 2500, stock: 10, categoria: "papeleria" },
    { id: "p2", nombre: "Guía", precioCentavos: 12000, stock: 0, categoria: "libros" },
    { id: "p3", nombre: "Lápiz", precioCentavos: 500, stock: 25 },
  ];
  const clientes: Cliente[] = [
    { id: "c1", nombre: "Ana", email: "ana@example.invalid" },
    { id: "c2", nombre: "Luis" },
  ];
  const pedidos: Pedido[] = [
    { id: "o1", clienteId: "c1", estado: "pagado", lineas: [
      { productoId: "p1", cantidad: 2 }, { productoId: "p3", cantidad: 3 }
    ] },
    { id: "o2", clienteId: "c2", estado: "pendiente", lineas: [{ productoId: "p2", cantidad: 1 }] },
    { id: "o3", clienteId: "c1", estado: "cancelado", lineas: [] },
  ];
  return { productos, clientes, pedidos };
}
```

Relaciones: `Pedido.clienteId → Cliente.id`, `Linea.productoId → Producto.id`; una persona puede tener varios pedidos, un producto puede aparecer en varias líneas. La semilla separa IDs de valores, y `crearSemilla()` evita que mutaciones de una ejecución contaminen la siguiente. Para validar datos externos, usar fixtures separados: ID desconocido `p9`, cantidad cero/negativa/no entera, precio en texto, estado no admitido, `null`, propiedad opcional ausente, líneas vacías y productos duplicados. No introducir datos inválidos en la semilla válida. El pedido cancelado vacío sirve como caso de borde; el pendiente sin stock debe ser rechazado por la operación de reserva, no por el cálculo de importe nominal.

| Operación integradora | Resultado de referencia |
| --- | --- |
| `find` por `p1` y por `p9`, con narrowing de `undefined` | Cuaderno y caso no encontrado |
| Total nominal de `o1` y `o2` | 6500 y 12000 centavos; `o3` da 0 |
| Filtrar pedidos pagados y sumar | 6500 centavos |
| Productos sin stock / clientes sin email | `p2` / `c2` |
| `Pick<Producto, "id" | "nombre">` y `Partial<Producto>` | Tipo comprobado; no eliminar propiedades en ejecución sin proyección explícita |
| Unión discriminada `Result<T>` sobre JSON | Éxito con entradas válidas, error descriptivo con estado incorrecto o referencias inexistentes |
| `Promise<Pedido[]>` con respuesta local simulada | Tres pedidos; variante rechazo controlado, sin HTTP |
| Reserva sobre pedido `o2` | Error de negocio por stock cero; no mutar la semilla original |

### Proyecto local mínimo reproducible

Usar una carpeta independiente `ejemplos/typescript/total/` (ruta editorial de ejemplo, no ruta comprobada en el repo). Preparación desde esa carpeta:

```bash
npm init -y
npm pkg set type=module
npm install --save-dev --save-exact typescript@7.0.2
npx tsc --version
```

Crear `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022"],
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "noEmitOnError": true,
    "moduleDetection": "force",
    "verbatimModuleSyntax": true,
    "types": [],
    "rootDir": "src",
    "outDir": "dist",
    "sourceMap": true
  },
  "include": ["src/**/*"]
}
```

- `src/main.ts`: variante de §3.
- `src/host.d.ts`: `declare const console: { log(...args: unknown[]): void; error(...args: unknown[]): void; warn(...args: unknown[]): void };` (adaptador educativo mínimo; no reemplaza `@types/node` en proyectos Node).
- `package.json` y `package-lock.json`: conservar la versión exacta de compilador y lockfile generado. En clones usar `npm ci`.
- `dist/`: salida generada, no se edita. El directorio deberá estar limpio en la prueba de emisión inválida; si no, un JS viejo puede permanecer.

```bash
npx tsc -p . --pretty false && node dist/main.js
npx tsc -p . --noEmit --pretty false
```

El primer comando debe imprimir `75` para el código válido. El segundo termina sin error en el caso válido, o muestra TS2345 y código de salida distinto de cero en el caso incorrecto. No pasar simultáneamente `-p` y nombres de archivo. Para reproducir exactamente la API JS del perfil de navegador, crear una copia independiente e instalar `typescript@6.0.3` en vez de 7.0.2; verificar la versión de cada ejecución. No cambiar el compilador del sitio.

### Proyecto multiarchivo de G19

Estructura (cada archivo queda junto a los pasos de su ejemplo al implementarlo):

```text
pedidos-ts/
  package.json             # type: module; scripts check, build, test
  package-lock.json        # versiones resueltas
  tsconfig.json            # NodeNext, ES2022, strict, noEmitOnError
  src/
    domain.ts              # tipos Estado, Producto, Cliente, Linea y Pedido
    seed.ts                # crearSemilla(), importa tipos desde ./domain.js
    service.ts             # totalPedido(), buscarPorId<T>(), reserva y validación
    main.ts                # importa seed y service; imprime resultados de o1/o2
    service.test.ts        # node:test y node:assert/strict; fixtures nuevos
    type-tests.ts          # pruebas de tipos en archivo sin efectos, no ejecutarlo
```

Preparar desde `pedidos-ts/` igual que el proyecto mínimo. Instalar `@types/node@24` con `--save-dev --save-exact` y fijar el parche resuelto en lockfile (no se ha seleccionado todavía un parche). Cambiar `types` a `["node"]`, quitar `host.d.ts` si se hubiera copiado, añadir scripts `check: tsc -p . --noEmit`, `build: tsc -p .`, `test: node --test dist/service.test.js`. En los `.ts`, los imports ESM relativos usan `.js` porque es el nombre emitido; `import type` para tipos. [O8]

```bash
npm install --save-dev --save-exact @types/node@24
npm run check && npm run build && npm test
node dist/main.js
```

Resultado: pruebas de `o1 = 6500`, `o2 = 12000`, reserva sin stock rechazada, IDs desconocidos controlados; `main.js` imprime `o1: 6500` y `o2: 12000` en ese orden. Los tests usarán `assert.equal`/`assert.throws` y la salida de Node test runner (no afirmar número de tests antes de implementarlos). Para pruebas negativas usar fixtures o `@ts-expect-error` bajo comprobación; no ejecutar código intencionalmente inválido. El ejemplo completo debe ser ejecutado con las versiones fijadas en el punto 13.

### Variantes de proyecto y requisitos locales

| Variante | Archivos y preparación | Comando/observación de cierre |
| --- | --- | --- |
| DOM | `index.html`, `src/main.ts` selecciona `#total` y comprueba `null`, `tsconfig.json` con `lib: ["ES2022","DOM"]`, `module: ESNext`, `moduleResolution: bundler`, salida `dist/`; incluir `script type="module" src="./dist/main.js"`. No incluir `host.d.ts` si `DOM` declara `console`. | `npx tsc -p .` desde raíz; `python3 -m http.server 8000` (Python 3) desde raíz, abrir `http://localhost:8000/`; texto visible `6500`. No automatizar contra DOM de AllDoc. |
| Node / fs | Proyecto NodeNext anterior; `src/main.ts` importa `node:fs/promises`; fixture `data/pedido.json`, ruta relativa al directorio de ejecución o `import.meta.url` documentada; `@types/node` fijado. | `npm run build && node dist/main.js` desde raíz; imprime ID válido, error controlado al faltar el archivo. |
| Declaración de JS | `src/format.js` implementación `export function formato(n) { return String(n); }`, `src/format.d.ts` declaración `export function formato(n: number): string;`, `src/main.ts`, ajustar `allowJs` y copia de JS o distribuir implementación con proyecto. Si `allowJs` entra en conflicto con el mismo `.d.ts`, mantener JS de proveedor fuera de `src` en `vendor/` e importarlo desde allí; comprobar layout final. | Verificar `formato(6500)` y error al pasar texto; también comprobar que el JS exista en runtime. |
| JSX/React | `src/App.tsx`, `src/main.tsx`, `index.html`, `tsconfig.json` con `jsx: react-jsx`, `lib` DOM, `moduleResolution: bundler`, `noEmit` para chequeo, proyecto con bundler y `react`, `react-dom`, sus tipos y versiones fijados al implementar. | `npm ci`, `npm run check`, `npm run build`, `npm run dev` definidos en package.json; inspeccionar props y texto visible. Versiones y plantilla quedan pendientes, sin prometer comandos de un paquete aún no elegido. |
| Legado CJS/decoradores | Carpeta independiente, `.cts` o `type: commonjs` y configuración NodeNext para CJS; decoradores legacy con `experimentalDecorators: true`; `emitDecoratorMetadata` y biblioteca de reflexión solo si la variante realmente la necesita. | `npx tsc -p .` y ejecutar salida `.cjs` o `.js` según perfil; contrastar con decoradores estándar sin mezclar opciones. |
| `using`, `await using`, atributos e `import defer` | `lib` de disposables compatible, comprobación de API en runtime, polyfill explícito si requerido; para atributos/import defer, entorno y loader compatibles con la sintaxis emitida. | Evidencia de orden de liberación o evaluación diferida real; si el runtime no admite la variante, mantener como explicación y pasos para un entorno acreditado. [O6] |

Cada variante avanzada tendrá su propio `README`/pasos completos dentro de la ficha cuando se implemente. Los ejemplos de módulos no se mostrarán como ejecutables si el cargador no resuelve exactamente sus archivos.

### Estado y reinicio

Persisten borrador, archivos de proyecto (cuando se acrediten), selección de ejemplo y opciones editoriales permitidas por ficha/perfil, con almacenamiento del sitio y política existente. No persistir globals, objetos mutados, promesas pendientes ni consola del Worker entre ejecuciones. Cambiar de ficha guarda borrador y restaura el suyo; abrir otro ejemplo no sobrescribe un borrador sin confirmación. **Reiniciar ejemplo** restaura el código/archivos/semilla versionados tras confirmación si hay cambios; **Reiniciar entorno** destruye Workers y resultados, conserva borrador. Ninguna acción ejecuta de forma implícita. Migraciones de versión conservan el texto y marcan resultados antiguos como obsoletos.

## 5. Ejecución y alternativas de navegador

### Elección del motor

**Propuesta:** usar el compilador oficial JavaScript de TypeScript 6.0.3 con un sistema de archivos virtual en memoria (`@typescript/vfs` o un `CompilerHost` propio) y ejecutar únicamente su salida JavaScript en un Worker aislado. VFS se utiliza en las herramientas web de TypeScript y permite creación de programas, emisión y servicios de lenguaje; eso acredita la viabilidad de la API, no su integración con AllDoc. [O4]

No usar `ts.transpileModule` como único comprobador: transforma un archivo sin ofrecer la comprobación semántica de un programa completo. Esto invalidaría precisamente los ejemplos de tipos. El candidato debe entregar diagnósticos reales mediante el programa o Language Service, incluida comprobación sintáctica, semántica y de opciones, y obtener la emisión desde la misma instantánea de fuente y opciones. [O4]

| Alternativa | Capacidades y costes | Decisión propuesta |
| --- | --- | --- |
| Compiler API de TS 6.0.3 + VFS | JS, sin WASM obligatorio; librerías `.d.ts` de la misma versión; diagnóstico semántico, emisión, completado y hover; archivos virtuales y paquetes solo si están registrados. TS Apache-2.0, código VFS MIT según repositorios, confirmar archivos de distribución. Carga del compilador y libs potencialmente de varios MB; CPU/RAM del chequeo, especialmente de tipos recursivos. [O4, O10] | Candidato principal. Empaquetar versión exacta de VFS y lockfile; sin carga desde CDN externo. |
| API JS 6.0.3 + `CompilerHost` propio | Misma semántica y licencia del compilador; menor dependencia adicional, mayor responsabilidad sobre resolución, caché, versiones de documentos y libs transitivas. | Alternativa si VFS no encaja con el empaquetado/CSP; mismas pruebas. |
| `transpileModule` o Babel/SWC/esbuild | Emiten JS desde sintaxis TS; no sustituyen al análisis semántico completo. Esbuild tiene transformación TS sin type checking; WASM u otros artefactos si se usa su variante de navegador, coste y licencia de esa versión a verificar. [P1, p. 23; O4, O11] | No como motor de tipos. Evaluar esbuild-wasm para bundling multiarchivo solo si es necesario, con comprobación TS separada. No añadir dependencia en el primer perfil. |
| TS 7.0.2 nativo y futuro port web | CLI nativa en Go; API anterior no disponible en 7.0. No hay en este SDD artefacto web compatible con el contrato comprobado. [O2] | CLI local de referencia. Reevaluar un port web/API posterior únicamente con artefacto oficial fijado, licencia, tamaño y pruebas de paridad; no bloquear publicación. |
| TypeScript Playground oficial | Editor web que usa tooling de TypeScript para explorar TS/JS emitido. Depende del servicio externo para cargar su aplicación y recursos; versión elegible según su propia UI. [O4] | Enlace externo complementario, no sustituye el panel ni acredita la ejecución local aislada de AllDoc. |
| Node.js, tsx o ts-node en el equipo del lector | Runtime Node y herramienta local. La eliminación de tipos incorporada en Node no hace chequeo y su compatibilidad con sintaxis que requiere transformación depende de la versión; `tsc` sigue siendo necesario para verificar tipos. [P5 cap. 1; O9] | Pasos locales. No incluir Node simulado, servidor remoto, instalación npm durante la práctica ni entorno nativo en la primera versión. |

### Perfil de práctica inicial (`ts-worker`)

- Fuente editable: archivo virtual `main.ts`; programa completo por ejecución, sin imports de runtime ni dependencias externas. Se permiten `export {}` o exports locales; se tratará como módulo para evitar globals accidentales. Los módulos reales entre archivos esperan el punto 15.
- Compilación: `target: ES2022`, `module: ESNext`, `moduleResolution: bundler`, `strict: true`, `moduleDetection: force`, `noEmitOnError: true`, `types: []`, `lib: ["ES2022"]`, `verbatimModuleSyntax: true`, `sourceMap: true`. Perfil propio y explícito; las fichas de opciones pueden usar presets separados, no modificación libre de todas las opciones del compilador. No establecer `skipLibCheck` como remedio a una biblioteca faltante. Fijar opciones de 6.0/7.0 que afecten el comportamiento mostrado y verificar con las versiones exactas. Los ejemplos de `noUncheckedIndexedAccess` y `exactOptionalPropertyTypes` activan cada opción en variante separada.
- Biblioteca de tipos: empaquetar `lib.es2022.d.ts` y todo el cierre de sus referencias, con nombres y hashes exactos. Añadir `/host.d.ts` mínimo de §4 para consola. Si se admiten timers, declararlos con firmas precisas y probarlos en un preset posterior. No incluir `DOM`, `@types/node`, `fetch` ni APIs de almacenamiento por defecto. Declaraciones no equivalen a restricciones de seguridad; la CSP y el aislamiento son independientes. [O5]
- Se acepta JavaScript ES2022 que el motor real pueda ejecutar. Si una API de runtime no está disponible en un navegador soportado, usar detección y variante local o polyfill explícito; no ocultar el fallo mediante `as any`.
- Proyectos con tipos externos: instalar dependencias durante construcción del artefacto aprobado, no desde el código del lector. El primer perfil no admite resolución npm, URLs, imports dinámicos de red, alias arbitrarios, módulos Node ni archivos externos. Los imports de tipos de una declaración virtual solo se habilitan cuando el VFS real los resuelva. Los `enum` y parameter properties se emiten con el compilador; no confundirlos con mero borrado de anotaciones.

Flujo previsto:

```text
Ficha + ejemplo + perfil + borrador
        ↓ (acción Ejecutar)
Instantánea inmutable de fuente y opciones → Worker de compilación
        ↓ diagnósticos + JS + mapa (si hay emisión válida)
Broker aislado → Worker de ejecución desechable
        ↓ console / resultado de tipo / error de ejecución / fin
Panel Resultado (runId, revisión, versión, duración, truncado)
```

El Worker de compilación puede quedar caliente y cachear bibliotecas tras la primera carga. Se crea un programa de la revisión elegida; no se reutiliza un JS de otra revisión. Si hay `DiagnosticCategory.Error` o `emitSkipped`, no ejecutar. Si hay warnings, conservarlos, y solo ejecutar si no hay errores. Para `typecheck-only`, no se crea Worker de ejecución y el resultado es la comprobación real. Para ejemplos de emisión, mostrar JS emitido (texto) y diagnósticos; permitir casos comparativos con `noEmitOnError: false` exclusivamente en preset de emisión, sin ejecutar JS inválido. Se considera completada una práctica de tipo aunque no tenga stdout, si el compilador acredita el criterio.

### Matriz de cobertura por ejemplo y entorno

**Estado actual:** ninguna familia está acreditada en el navegador de AllDoc. Todas las acciones se muestran como **Ejecutar en tu entorno** hasta superar las pruebas. Los candidatos no son compromisos de cobertura automática por grupo.

| Ejemplo o familia (referencia del árbol) | Requisitos | Evidencia en navegador | Acción prevista | Comprobación pendiente |
| --- | --- | --- | --- | --- |
| G01–G05: funciones, arrays, literales, operaciones y control de flujo | `main.ts`, ES2022 y host mínimo | Pendiente; prueba local parcial §8 | Local → **Probar este ejemplo** | Punto 6: editar `total(25,3)`, obtener 75/100 y TS2345; Punto 7: panel real. |
| G03–G11: tipos, interfaces, narrowing, generics, utilidades | VFS + programa/checker, mismo `lib`; presets estrictos | Pendiente | Local → **Probar este ejemplo** con resultado de tipos | Punto 8: TS2322, TS2339, TS2345, error de exhaustividad; comprobaciones positivas, completado y hover. |
| G09–G10: enum, clase, `#private`, parameter properties | Emitir JS transformado, ES2022 | Pendiente | Local → **Probar este ejemplo** | Punto 8: comparar enum emitido, `private`/`#private`, error y resultado real. |
| G13: JSON, validación y excepción | Sin red, fixture inline | Pendiente | Local → **Probar este ejemplo** | Punto 10: validar inválidos y distinguir excepción JS vs diagnóstico TS. |
| G14: promesas y generadores | Worker, Promise/Iterator, contrato de fin asíncrono | Pendiente | Local → **Probar este ejemplo** | Punto 10: `await`, rechazo, orden, `for await`, timeout y cancelación. No habilitar timers libres sin prueba. |
| G15: decoradores estándar, legacy | Opciones y libs separadas; context/helpers; metadatos y librería si aplica | Pendiente | Local; candidato solo para variantes autocontenidas | Punto 14: orden de aplicación y salida; TS5.0+ estándar no admite decoradores de parámetros como legacy. [O6] |
| G15: using/await using | `ESNext.Disposable` o lib equivalente y runtime compatible/polyfill probado | Pendiente | Local; candidato por variante | Punto 14: comprobar orden de disposición y error real. |
| G12/G19: ESM multiarchivo, import type, `.d.ts` + JS, namespace | VFS con archivos y cargador controlado; `namespace` autocontenido puede tratarse en Punto 8 | Pendiente | Local → candidato multiarchivo | Punto 15: resolución, import editado, archivo ausente y runtime, sin red ni ciclos no soportados. |
| G12: atributos de importación, `import defer`, CJS, dynamic import | Loader y runtime compatibles; versión explícita | No acreditado | Local | Puntos 11 y 15: acreditar solo subvariantes; nunca declarar ejecución de `require` en Worker sin implementación. |
| G16–G17: tsc CLI, `tsconfig`, watch, npm, build, tests, debugger, proyectos | CLI de Node/nativa, sistema de archivos, herramientas externas | No aplica al perfil base | Local | Punto 12: comandos, código de salida, sourcemaps y prueba de tipos. Las opciones puras pueden tener un preset probado. |
| G18: DOM y eventos | Documento HTML, DOM, navegador propio | No disponible en Worker de base | Local | Punto 13: página propia y efecto visible. No tocar el DOM del sitio. |
| G18: Node fs/process, type stripping, paquetes nativos | Node y tipos/paquetes locales | No aplica | Local | Punto 13: versión exacta, fixtures, salidas y errores. |
| G18: JSX/React | TSX, React y ReactDOM, bundler, dependencias y DOM | No acreditado | Local | Punto 13: proyecto y build reales. No reutilizar React de AllDoc para evaluar código ajeno. |
| G19: catálogo autocontenido / proyecto ESM completo | Semilla inline o proyecto de §4 | Pendiente | Local → candidato para variantes verificadas | Punto 10 y Punto 15: total, validación, import y pruebas por entorno. |

### Prueba técnica acotada (punto 6)

Construir un harness mínimo, fuera del panel definitivo, en origen aislado de práctica y con artefactos versionados. La prueba debe usar el motor elegido, no respuestas simuladas ni la salida de un build previo. Criterios:

1. Registrar `ts.version === "6.0.3"`, versión VFS, opciones y hashes. Crear VFS con `/main.ts` y libs locales; confirmar que no faltan declaraciones. Compilar el código de §3 desde el texto recibido por mensaje, ejecutar JS y observar `75`. Editar a `4`, observar `100`, confirmar que `runId` cambia.
2. Editar a `"4"`, obtener TS2345 con posición real y sin ejecución ni JS antiguo. Añadir un error de sintaxis (por ejemplo `const x: = 1`) y una excepción válida a nivel de tipos (`throw new Error("prueba")`), verificar estados distintos. Validar un caso type-only como `const n: number = "x"` (TS2322). Comparar los diagnósticos base con la CLI 6.0.3 y 7.0.2 en fixtures equivalentes.
3. Cargar todos los recursos estáticos. Bloquear red en el navegador (contexto offline o interceptación de solicitudes externas) sin recargar la página; repetir con modificación y error. Registrar solicitudes y distinguir caché/preparación de ejecución. No prometer un arranque en frío completamente offline; si se pide posteriormente, exige cacheado explícito. Confirmar que ninguna fuente editable viaja a un servidor.
4. Probar bucle infinito, avalancha de consola, resultado circular, excepción, cancelación durante chequeo y durante ejecución, revisión obsoleta y recuperación. Probar `fetch`, WebSocket, import externo, acceso a almacenamiento de sitio, mensajes falsos, acceso a DOM, nested Worker y capacidad de comunicación entre sesiones. Si la política no impide acceso/egreso requerido, no habilitar código arbitrario hasta resolverlo.
5. Matriz real: Chromium y Firefox estables, Safari/WebKit, y al menos un navegador móvil representativo (Safari iOS y/o Chrome Android según la matriz de AllDoc). Registrar versión exacta de navegador/SO/dispositivo, no asumir que WebKit automatizado equivale a Safari real. Verificar normal y offline, Worker módulo/Blob y CSP; si falla un navegador, mantener fallback local en ese caso.
6. Medir preparación fría/caliente, tiempo compilación/ejecución, bytes transferidos y descomprimidos por JS/libs, memoria cuando exista API de medición o profiler (marcar N/D si no), carga inicial de la página antes de abrir el panel y persistencia de caché. Registrar limitaciones y comparación con JS/SQL/Rust. Evidencia propuesta: `verification/typescript-point-6.md`, logs de pruebas, manifiesto de artefactos y HAR sin código/secretos.

**Presupuestos iniciales a revisar, no mediciones:** 64 KiB de fuente por archivo en perfil único, 2 s de ejecución JS y 10 s de compilación tras preparación; 200 eventos o 64 KiB de salida por ejecución, el primero que se alcance; arranque en frío con indicador/cancelación y objetivo de 5 s en dispositivo de referencia y red moderada; 0 bytes del compilador en la carga inicial del sitio. No fijar un límite duro de memoria que el navegador no garantiza; controlar tamaño de archivos, número de archivos, duración y reciclaje de Workers. Medir si 2 s permite ejemplos asíncronos; los presets prolongados requerirán límite propio. No relajar CSP del sitio para mejorar tiempos.

## 6. Integración con el editor de AllDoc

### Panel contextual, estados y acciones

Reutilizar el panel de práctica existente, sin crear una aplicación aparte ni un iframe de Playground de terceros. La selección de una ficha actualiza el contexto de perfil; **Probar este ejemplo** (solo si acreditado) carga fuente y requisitos, recupera el borrador y enfoca el editor. Si no está acreditado, ofrecer pasos locales y copia de código; un fallo de preparación no oculta esos pasos.

- **Editor:** CodeMirror con sintaxis TypeScript; archivo completo (o proyecto completo con entrypoint fijo en fase multiarchivo). No ejecutar una selección por defecto: puede depender de contexto de tipos y de otras declaraciones. El botón y el atajo de ejecución existente tienen la misma semántica. Seleccionar texto solo para copiar/editar. Atajo propuesto si no existe: Ctrl/Cmd+Enter, verificar conflictos y accesibilidad en punto 7.
- **Resultado:** estados `sin ejecutar`, `preparando`, `comprobando tipos`, `ejecutando`, `finalizado`, `error de compilación`, `error de ejecución`, `cancelado`, `tiempo excedido`, `error de infraestructura`; labels equivalentes según componentes existentes. Mostrar versión del compilador, perfil/target, revisión y duración; diagnósticos con categoría, `TSxxxx`, ruta, línea y columna; mensajes de consola `log/warn/error` con orden de llegada, valor serializado limitado. Una salida vacía es válida; para casos de tipos mostrar “Sin errores de compilación”, no inventar stdout. Para un error esperado, mostrar el diagnóstico real y una indicación separada de que coincide con el resultado de la ficha.
- JS emitido como vista secundaria de Resultado (solo si hay emisión), no como editor que cambie de fuente silenciosamente. Sourcemaps se usan para ubicación de runtime si el mapeo se acredita; de lo contrario etiquetar la ubicación como JS emitido.
- Cualquier edición marca resultado anterior como obsoleto hasta ejecutar otra vez. El resultado pertenece a la instantánea enviada; si el usuario edita durante una ejecución, puede conservarse como resultado de la revisión anterior con etiqueta visible, pero no atribuirse a la nueva. Las ejecuciones antiguas no pueden sobrescribir las actuales. Cambiar de ficha cancela la ejecución activa y restaura su borrador al regresar; cambio de perfil respeta los demás borradores.
- Los ejemplos asíncronos usarán una entrada explícita `async function main(){...}` y `await main()` en módulo, o una convención equivalente verificada. El import del módulo se resuelve después de su top-level await; las promesas sin esperar y temporizadores libres no se consideran completados mágicamente. No mantener un Worker de usuario vivo tras fin; si se amplía a timers/eventos, definir protocolo y prueba específicos. Capturar error/rechazo no controlado observado durante la ejecución; no depender de un delay para simular fin.

### Sugerencias verificables

Reutilizar autocompletado de CodeMirror para palabras clave y snippets de sintaxis. Separar sugerencias léxicas de sugerencias semánticas. Con Language Service 6.0.3, mantener un VFS por sesión de compilación, con snapshots por fichero y contador de versión, llamar `getCompletionsAtPosition` y `getCompletionEntryDetails` (y opcionalmente `getQuickInfoAtPosition`) para símbolos, miembros y tipos. [O4] No sugerir Node/DOM en perfil sin esas bibliotecas; si el compilador sugiere un import que no puede ejecutar el perfil, no insertar autoimports de runtime externos.

Pruebas: en `const p = { nombre: "Cuaderno", precio: 25 }; p.` aparecen `nombre` y `precio`; cambiar a tipo distinto actualiza propuestas; escribir `p.nom` y aceptar reemplaza solo `nom`; comprobar cursor, selección, acentos y posiciones UTF-16, y rechazar respuesta si la revisión cambió. `Math.` muestra miembros de ES2022; `document` y `process` no tienen completado semántico válido por las libs base. Al situar cursor sobre `p.precio` mostrar `number` si hover está acreditado; probar `getQuickInfoAtPosition` en unión estrechada. Sintaxis TSX solo en perfil correspondiente. Si el servicio falla, mantener sugerencias léxicas etiquetadas y permitir ejecución/diagnósticos si su motor funciona; no fingir IntelliSense.

### Hosting, carga diferida y aislamiento

AllDoc en Cloudflare Pages conserva su CSP. Servir recursos de práctica desde Workers Static Assets en un origen dedicado sin cookies, tokens ni datos privados. No ejecutar código TypeScript en un Cloudflare Worker servidor: el nombre Worker de hosting no significa el Web Worker de ejecución. [G, O12]

Propuesta de manifiesto estático (rutas conceptuales, ajustar al despliegue existente):

```text
/typescript/6.0.3/<hash>/manifest.json
/typescript/6.0.3/<hash>/compiler-worker.js
/typescript/6.0.3/<hash>/compiler.bundle.js
/typescript/6.0.3/<hash>/libs.bundle.json
/typescript/6.0.3/<hash>/broker.html
/typescript/6.0.3/<hash>/broker.js
/typescript/6.0.3/<hash>/runner-worker.js
/typescript/6.0.3/<hash>/LICENSES.txt
```

Bundle confiable e inmutable del compilador/VFS, cierre de libs, hashes, versiones, licencias y manifest schema. Cache-Control inmutable para URLs con hash; puntero de versión con revalidación. MIME correctos para JS/JSON; CORS mínimo para recursos que realmente se lean entre orígenes; `X-Content-Type-Options: nosniff`; no credenciales ni comodines con cookies. Configurar `_headers` para respuestas estáticas; si existe lógica Worker, verificar cabeceras efectivas en esa ruta. [O12] Cargar CodeMirror y motor solo al abrir/ejecutar; agrupar libs para evitar decenas de peticiones; al cerrar, cancelar y liberar ejecución y, según política medida, mantener compilador caliente con caducidad. Fallo de versión/hash, descarga parcial u offline sin precarga: no ejecutar, mostrar reintento/fallback.

**Frontera de confianza propuesta:**

- Página AllDoc nunca hace `eval`, `new Function`, `import()` de código del lector ni ejecuta JS emitido en el hilo de React. Un Worker por sí solo no es una frontera de seguridad completa: tiene APIs de red y, según origen, de almacenamiento. [O13]
- Broker confiable en origen aislado que crea sus Workers conforme a la política del navegador (no asumir que `new Worker(urlCrossOrigin)` funciona). Evaluar iframe de origen separado con `sandbox` y permisos mínimos, y runner en origen opaco si la matriz de Worker/Blob lo admite. Si la separación de origen obliga a habilitar `allow-same-origin`, documentar por qué y garantizar origen de runner sin credenciales ni almacenamiento compartido con código privilegiado. No habilitar `allow-top-navigation`, popups, formularios ni permisos no requeridos. La CSP del frame/Worker y los assets de runner deben comprobarse en respuestas reales. [O13]
- Compilación confinada a VFS; nunca exponer host filesystem, network resolver o un `ts.sys` del servidor. El compilador es código confiable y recibe fuente como texto. Runner desechable carga un módulo JS emitido mediante Blob local u otra alternativa de ejecución acreditada. Mantener separados permisos del compilador, broker y runner. Propuesta CSP del runner: `default-src 'none'; connect-src 'none'; worker-src 'none'; script-src blob:` (adaptar solo lo mínimo al método de arranque); no `unsafe-eval` en la página. El broker necesita permitir su Worker confiable y los recursos exactos del manifiesto; no comparte permisos de red con el runner. Probar `importScripts`, imports externos, WebSocket, `fetch`, XHR, nested Workers, service workers, storage/IndexedDB/Cache, BroadcastChannel y fuga entre ejemplos. Si el origen o la CSP heredada no permite aislarlos como se exige, cambiar arquitectura (origen opaco o compartimento de capacidades verificado) o limitar a comprobación de tipos/local. No depender de borrar globals para proteger información privada.
- Transporte con `MessageChannel` de capacidad privada entre broker y runner y otro canal validado entre broker y página; validar origen/source inicial y handshake aleatorio; si origen opaco requiere `targetOrigin: "*"` solo en bootstrap sin secretos y con validación `source`/nonce, transferir puerto privado y no aceptar mensajes arbitrarios posteriores. Runner no recibe puerto de compilación, cookies, acceso a favoritos, borradores de otras fichas ni claves. Encapsular puerto del runner en bootstrap antes de cargar módulo no confiable, ignorar mensajes por canal global. No considerar la salida de código del lector como dato confiable; renderizar como texto (no HTML) y escapar rutas/mensajes. Validar esquema, tamaño, `sessionId`, `runId`, `revision` y tipo del mensaje; broker fija identidad, no aceptar identidad elegida por el programa. Cerrar puertos al cancelar/cambiar de sesión.
- Formato conceptual: `{ protocolVersion, sessionId, runId, revision, kind, payload }`, payload validado por tipo. Separar `prepare`, `compile`, `cancel`, `complete`, `diagnostics`, `emit`, `log`, `runtime-error` y `infra-error`. Solicitudes de sugerencias tienen su propio identificador y revisión. Ningún mensaje del programa ejecutado autoriza navegación, descarga, petición del sitio ni cambio de preferencias.
- Supervisión externa al Worker: al superar límite o cancelar, `terminate()`, cerrar canales, invalidar runId y liberar Blob URLs; si el compilador se bloquea con tipos complejos, destruirlo y recrearlo conservando el borrador. Serializar consola con profundidad/tamaño acotados, incluyendo BigInt y referencias circulares, sin invocar getters deliberadamente; límites también en broker y receptor. Evitar mensajes grandes y flooding (comprobar límites fuera del código no confiable). La terminación evita que un bucle bloquee el UI, pero no garantiza un límite absoluto de memoria. Validar que el panel permanece utilizable. No almacenar logs indefinidamente.

### Pruebas de integración de interfaz y regresiones

- Abrir desde ficha, volver por ruta directa, navegar a SQL/Rust/JavaScript y regresar; verificar selección, foco, restauración, cancelación y ninguna descarga del compilador antes de necesitarlo. Preservar borradores del sitio durante errores/offline.
- Desktop, tablet y móvil (p. ej. 320/375/768/1280 px; portrait/landscape, zoom 200%): no desbordamiento horizontal del panel por consola o diagnósticos, scroll interno, botones accesibles, código largo legible. No quitar atajos existentes; navegación Tab, Escape, Ctrl/Cmd+Enter, lector de pantalla y anuncio de estado sin saturar. El usuario puede copiar JS/TS y diagnósticos sin ejecutar.
- Probar límites, tiempos, errores de red, archivos corruptos, versión no disponible y un motor no soportado; fallback local conserva instrucciones, y reintentar no pierde edición. Confirmar que el build de Docusaurus y TypeScript del sitio no arrastran dependencias de runtime al bundle inicial ni cambian SSR/hidratación.
- Para el origen real de Pages y Static Assets: inspeccionar CSP/CORS, carga en frío/caliente, una ejecución offline, no egreso del runner, rechazo de mensajes de origen indebido. No usar solo mocks como evidencia de seguridad o ejecución. Los mocks sirven para estados UI, no para certificar el compilador.

## 7. Secuencia de entregas y TDD

Los puntos siguientes son unidades de implementación que requieren petición expresa del usuario. No se han ejecutado contra AllDoc. Los identificadores P1–P6 entre corchetes corresponden a **fuentes adjuntas**, no a puntos de implementación. Para tickets, usar `punto-01`, `punto-02`, etc.

| Punto | Entregable y alcance | Dependencias | Prueba roja (fallo observable esperado) | Criterio de cierre y evidencia |
| --- | --- | --- | --- | --- |
| 1 | Inventario, árbol y contrato de `specs/typescript.md`, ficha mínima de §3 y registro de lenguaje. Comparar con parser/menú de AllDoc. | SDD acordado, acceso al repo | Test del generador espera TypeScript, grupo Funciones, `parametros-y-retorno`, campos y ruta; actualmente no existen. También rechaza claves repetidas, grupo sin Definición y ejemplos sin resultado. | Generación mínima, rutas y búsqueda de TS2345 pasan; validar árbol y prerrequisitos, y confirmar formato real de las claves/metadatos. Guardar snapshot de catálogo. |
| 2 | Publicar bloque A: G01–G05, fundamentos y funciones. | 1 | Test de inventario detecta fichas ausentes; fixture de función válida/inválida carece de salida o diagnóstico esperado. | Generación completa del bloque A, CLI de referencia en ejemplos seleccionados (75, 100, TS2345, TS2322). Pasos locales por defecto y ruta directa/búsqueda. |
| 3 | G06–G08: objetos, narrowing y genéricos. | 2 | Ausentes fichas de `interface`, unión discriminada y genérico; fixture de objeto incorrecto/narrowing exhaustivo falla contra expectativa. | Catálogo de B parcial; ejemplos correctos y errores comprobados (`readonly`, propiedad extra, restricción de genérico, `never`); semilla básica y referencias cruzadas. |
| 4 | G09–G10: enums y clases. | 3 | No hay contraste enum cadena/numérico ni privacidad estática/runtime. | Publicación restante B; comprobar enum numérico con reverse mapping, string enum sin mapeo inverso, visibilidad, herencia, `#private`, mixin; registrar emisión y errores. |
| 5 | G11: manipulación de tipos y utilidades. | 3, 4 | Falta ficha por utilidad; prueba `Expect` de `Pick` y `ReturnType` no encuentra contrato. | Cada utilidad del árbol tiene clave, explicación propia y prueba de tipo positiva/negativa; tipos recursivos limitados y errores explicados. |
| 6 | Prototipo real de compilador JS 6.0.3, VFS, Worker de compilación y runner aislado. | 1, 2 (independiente de 3–5) | Harness no puede compilar el texto enviado, no observa 75/100 o no produce TS2345; prueba offline/aislamiento falla. | Todos los criterios de §5: manifiesto versionado, evidencia de edición, diagnóstico, offline, aislamiento, cancelación y métricas. Registrar navegadores aprobados; si falla, no habilitar integración. |
| 7 | Integración CodeMirror → Resultado y perfil `ts-worker` inicial; activar ejemplos A acreditados. | 2, 6 verde | E2E abre la ficha y no prepara código/ejecuta revisión incorrecta; no se conserva borrador al cancelar. | Rutas y panel reales, diagnóstico navegable, ejecución de archivo completo por botón/atajo, persistencia y UI responsive; fallback, build/tipos y regresiones. |
| 8 | Ampliar práctica a B/G11: tipos semánticos, clase/enum y sugerencias. | 3–5, 7 | E2E acepta un tipo inválido, no produce resultado type-only, o completado no reemplaza rango correcto. | Checker real y fixtures por familia; comparar CLI 6/7, actualizar revisión de sugerencias, validar `readonly`, exhaustividad, `NoInfer`, emisión y límites. Activar solo ejemplos acreditados. |
| 9 | G13–G14: errores, validación, promesas e iteradores (publicación editorial). | 3, 5 (G12 no es prerrequisito para estas fichas autocontenidas) | Faltan fichas, un JSON inválido no tiene caso de prueba, o rechazo no tiene criterio. | Ejemplos locales con entradas válidas/inválidas y promesas deterministas, `for await` con iterador; resultados registrados. |
| 10 | Ampliar runner a ejemplos G13–G14 y G19 autocontenidos, sin red. | 7–9 | Resultado se da por finalizado antes de `await`; `throw` se confunde con diagnóstico o la semilla mutada se reutiliza. | Fin asíncrono real, rechazo, cancelación, timeout, serialización y seed fresco; total 6500, fixture inválido controlado; solo activar ejemplos que pasan. |
| 11 | G12: módulos, `.d.ts`, namespaces e interoperabilidad JS (completa C). | 3, 5 | Proyecto ESM no encuentra archivos/tipos; catálogo no distingue `import type` de import de runtime. | Pasos locales ESM/CJS separados; validar resolución, declaraciones publicadas y migración JS; notas de compatibilidad de `import defer` y atributos según versión. |
| 12 | G16–G17: CLI, configuración, tooling, pruebas y depuración. | 2, 11 | Prueba del proyecto no distingue noEmit de emisión; `npm run check` o test no existe. | Comandos reproducibles, lockfile, diagnósticos con opciones, evidencia de prueba unitaria/de tipos y source map; comparar salida sin error y con error. Registrar versiones. |
| 13 | G18–G19: entornos y proyectos integradores, plantillas reproducibles. | 9, 11, 12 | Build/proyecto no tiene módulos o dependencia; falta test del caso sin stock/DOM nulo. | Proyecto ESM completo y tests reales; DOM local, Node y JSX con herramientas/versiones fijadas; separar variantes acreditadas y pendientes. Acciones locales. |
| 14 | G15: decoradores y disposables; ampliación de práctica si procede. | 4, 9, 12 (para navegador: 8, 10) | Fixture mezcla legacy/estándar, no acredita orden de decoración/liberación ni error de parámetro. | Publicación D completa; versiones y opciones separadas, ejecución local; activar subconjunto de navegador únicamente tras verificar runtime, libs y helpers. |
| 15 | Evaluar y, si supera pruebas, integrar práctica multiarchivo (G12/G19). | 8, 10, 11, 13 | Modificar `service.ts` no cambia `main.ts`, import ausente no genera diagnóstico o carga una URL externa. | VFS/proyecto editable, resolución acotada y ejecución del grafo, imports de tipo eliminados, no egreso, archivos ausentes/error, reset y persistencia. Limitar módulos/ciclos/paquetes no soportados. Si no es seguro o viable, documentar decisión local definitiva. |
| 16 | Auditoría de cobertura, compatibilidad, navegación y rendimiento; cierre de alcance. | 1–14; 15 resuelto o aplazado | Inventario contiene enlaces rotos, ejemplo sin evidencia con botón integrado o regresión de otro perfil. | Todos los ejemplos publicados tienen requisito y resultado; capacidades enlazadas a evidencia; pruebas de rutas, UI, runtime, seguridad, builds y regresión; lista de pendientes justificada. |

**Orden de ejecución posible:** 1 → 2 → 6 → 7 para acreditar pronto la primera práctica; 3 → 4 → 5 pueden avanzarse editorialmente tras 2 aun si 6 está bloqueado. Luego 8; 9 → 10; 11 → 12 → 13 y 14; 15 opcional según evidencia; 16. El árbol de navegación permanece en orden pedagógico, no en orden de implementación. La numeración se conserva para solicitar puntos individualmente.

### Política TDD y evidencias

- Antes de cambiar comportamiento, escribir prueba que falle por la funcionalidad ausente; registrar comando, salida y causa. No cuenta como rojo una instalación fallida, navegador ausente o timeout de CI sin relación con el comportamiento. Resolver infraestructura o registrar bloqueo. Mantener la misma aserción al pasar a verde; no reemplazar una prueba por un mock que oculta el fallo.
- Al implementar, inspeccionar `package.json`, scripts y suite existente. Usar sus comandos reales de lint, typecheck, tests y build; no inventar nombres de scripts de AllDoc. Añadir fixtures de ejemplos válidos/negativos, test de catálogo/rutas, integración del motor y E2E del panel en el framework existente. Para los proyectos de §4 usar los comandos concretos de esos proyectos.
- En pruebas de contenido, parametrizar inventario por bloque y comprobar unicidad de claves, Definición primera, prerrequisitos válidos, rótulos obligatorios, anclas/enlaces, fences válidos y escaping de MDX (por ejemplo `<T>` y `{}`). Los generados no se editan a mano. Comprobar que cada ejemplo apunta a su fixture/archivo y a su perfil correcto; fallar ante `browser` sin evidencia registrada.
- En pruebas de diagnóstico, verificar código, severidad, fichero y posición relevante; texto de referencia por versión, sin snapshots frágiles de redacción. Recompilar con fuente corregida y exigir salida/ausencia de error. Usar tests de tipo y runtime separados. En la CLI limpiar salida antes de comprobar `noEmitOnError`. Probar al menos un caso donde el tipo no garantiza la validez real de JSON.
- En el runner, ejecutar código editado del motor real en Chromium/Firefox/WebKit y móvil según alcance. Pruebas específicas de CSP, origen, offline, cancelación, mensajes inválidos y egress; registrar limitaciones, no desactivar controles por conveniencia. Verificar estado del UI y conservación del texto con errores. Medir tamaño/duración y comparar con presupuestos.
- En cada punto verificar regresiones relevantes de otros lenguajes: un caso de ejecución existente de JS/SQL/Rust, cambio de contexto, borradores, búsqueda y favoritos, no carga de assets TS al abrir otros perfiles, build y types del sitio. Si no hay test previo, crear la prueba que defina la expectativa antes de cambiar integración.
- Evidencia versionada propuesta `verification/typescript-point-<n>.md`: commit, fecha, versión exacta de compilador/runtime/navegador/SO, opciones, fixtures, comando rojo y verde, salida real o referencia al log, artefactos/tamaños, desviaciones, pruebas omitidas y motivo. No registrar secretos, código privado del usuario ni HAR sin depurar.

## 8. Decisiones pendientes y referencias

### Registro de decisiones

| ID | Decisión propuesta / cuestión pendiente | Evidencia que la resuelve | Impacto |
| --- | --- | --- | --- |
| D01 | 7.0.2 como referencia editorial y local; 6.0.3 como motor JS independiente. No usar la beta. | Confirmar paquetes exactos, versión API, paridad de fixtures en 6/7, deprecaciones. | Puntos 1, 2, 6, 8, 12. Si falla una variante, etiquetar versión y conservar local. |
| D02 | Claves y rutas canónicas del árbol; forma de metadatos del Markdown y perfiles. | Inspección del repo, SDDs SQL/Rust, parser y generador; validación de una ficha. | Bloquea punto 1, no la revisión de este SDD. Adaptar representación, no identidad. |
| D03 | Compilador JS + VFS frente a host propio; módulo Blob y origen del runner. | Prototipo real §5, artefactos y CSP, pruebas de aislamiento y offline. | Bloquea 7–10 y activaciones de navegador. Mantener pasos locales. |
| D04 | Versiones de VFS, bundler (si se usa), Node y paquetes React/Node/types. | Lockfile, licencias, compilación de proyectos y tamaños en dispositivo de referencia. | Puntos 6, 12, 13, 15. No instalar `latest` en ejecución. |
| D05 | Límites de CPU, tamaño, almacenamiento del runner y soporte móvil. | Métricas frías/calientes, pruebas de abuso y UI; revisar políticas existentes. | 6, 7, 10, 15. Reducir alcance si aislamiento insuficiente. |
| D06 | Sugerencias semánticas y presets avanzados. | Language Service real, rango de reemplazo y resultados por revisión; casos strict y noUncheckedIndexedAccess. | 8. Fallback léxico si el servicio falla. |
| D07 | Compatibilidad de decoradores modernos/legacy, disposables, `import defer` y atributos. | Versión, emisión, API runtime y resultado real para cada entorno. | 11, 14, 15. No activar casos sin evidencia. |
| D08 | Alcance multiarchivo, DOM y paquetes. | Prototipo de VFS/cargador, resolución cerrada, tests offline y aislamiento. DOM requeriría diseño separado con documento propio, no el de AllDoc. | 15 y posibles ampliaciones futuras; no bloquea bloque D editorial. |
| D09 | Licencias, versiones de fuentes y herramientas históricas. | Revisar atribuciones y licencias de paquetes, fuente original de cada ejemplo reutilizado (se propone no copiar ejemplos), fecha/commit de S1–S3 si se hace crawl. | 1, 12, 16. Usar textos y código originales. |

**Decisiones que requieren conformidad antes de implementar:** confirmar el alcance de 19 grupos y 280 fichas, y el criterio de doble versión (7.0.2 local / 6.0.3 integrado) sujeto a la prueba técnica. Las demás decisiones son hipótesis revisables por punto, no preguntas que bloqueen la entrega del documento. No se ha consultado el repositorio de AllDoc ni los archivos internos referenciados en la guía (`sql-sdd.md`, `rust-sdd.md`, `guia-apuntes-herramientas.md`, `practice-sdd.md`, `practice-runtime-deployment.md`); no estaban entre los archivos adjuntos accesibles. Se conocen únicamente sus descripciones en [G]. Por ello las rutas exactas del código, esquema del parser, scripts, integración y CSP actuales siguen pendientes de inspección. No se ha implementado ningún punto ni publicado contenido en el sitio.

### Evidencia de ejecución disponible en esta elaboración

Se realizó una prueba local de la ficha de §3, no del sitio. Entorno disponible: Node.js `v22.16.0`, npm `10.9.2`, TypeScript global `5.8.3`, Linux del entorno de trabajo. Se creó una carpeta temporal con `package.json` (`type: module`), `tsconfig.json` y `src/host.d.ts` como en §4. No se descargó ni ejecutó el motor 6.0.3/7.0.2; su prueba sigue pendiente. Se ejecutó `tsc -p . --pretty false && node dist/main.js` usando la CLI disponible, no la propuesta de destino.

| Revisión del fixture | Observación real (TS 5.8.3) |
| --- | --- |
| `total(25, 3)` | stdout `75` |
| `total(25, 4)` | stdout `100` |
| `total(25, "4")`, salida previa eliminada | `src/main.ts(4,23): error TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.` Código de salida `1`; no se generó `dist/main.js`. |

Tamaño de referencia medido del archivo `lib/typescript.js` de la instalación global 5.8.3: **9 066 411 bytes**, **1 638 043 bytes** al comprimir con `gzip -c`. No es el tamaño de distribución final, no incluye VFS/libs/Workers, no mide carga ni RAM en navegador, y no debe extrapolarse a 6.0.3. No se hizo benchmark de AllDoc ni una prueba offline ni de CSP. No existe aún evidencia para habilitar **Probar este ejemplo** en ninguna familia. Las pruebas del SDD son criterios de aceptación futuros, no una lista de pruebas aprobadas.

### Referencias consultadas y decisiones respaldadas

**Guía y material principal (archivos adjuntos al proyecto):**

- [G] `guia-sdd-lenguajes.md`, secciones 1–8: formato, contexto AllDoc, ejecución, navegación, entregas y TDD.
- [P1] Simone Poggiali, *The Concise TypeScript Book*, edición española PDF, declara TypeScript 7.0 (p. 13; metadatos del PDF 20/09/2026); índice pp. 6–13 y capítulos correspondientes. [Repositorio del libro](https://github.com/gibbok/typescript-book). Base del alcance contemporáneo y lista de utilidades, no garantía de comportamiento por versión.
- [P2] Emmanuel Valverde Ramos y Pedro Hernández-Mora de Fuentes, *TypeScript*, `typescript-manual-valverde.pdf`, PDF 112 pp., metadatos 2016; índice pp. 2–3. Fuente de progresión, sintaxis histórica y contraste con TS moderno. Licencia indicada en p. 4 CC BY-NC-ND 4.0; no reproducir/adaptar el texto para AllDoc.
- [P3] *Introducción a Typescript*, `typescript-introduccion-adictos-trabajo.pdf`, 9 pp. Interoperabilidad, módulos y emisión, pp. 5–9. Versión exacta no identificada.
- [P4] *TypeScript para Principiantes*, `typescript-para-principiantes-envato-tuts.pdf`, 54 pp. Primeros pasos, tipos, interfaces, clases, genéricos. Incluye ejemplos de TS 0.8.1-1 y una serie posterior; sin edición única confirmada.
- [P5] *Aprendizaje TypeScript*, `typescript-aprendizaje.pdf`, 124 pp.; capítulos 1–30, lista histórica hasta TS 2.4.1. Recopilación no oficial con licencia CC BY-SA indicada en p. 10. Fuente de variantes y pruebas; ejemplos originales en AllDoc.
- [P6] `fuentes-para-hacer-crawl-y-scrap.txt`: lista de tres sitios, se revisaron sus páginas de entrada. No se realizó scraping recursivo.

**Fuentes oficiales y técnicas** (consultadas el 29/11/2026; Handbook y TSConfig son documentación viva, por lo que el criterio final es la ejecución de la versión fijada):

- [O1] [TypeScript Handbook y documentación](https://www.typescriptlang.org/docs/index.html), [Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html), [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html), [Creating Types from Types](https://www.typescriptlang.org/docs/handbook/2/types-from-types.html): sintaxis, inferencia, compatibilidad y progresión de tipos.
- [O2] Microsoft, [Announcing TypeScript 7.0](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/) (22/07/2026), [releases del compilador](https://github.com/microsoft/TypeScript/releases): versión estable de referencia, implementación Go, coexistencia y opciones retiradas.
- [O3] Microsoft, [Announcing TypeScript 6.0](https://devblogs.microsoft.com/typescript/announcing-typescript-6-0/) y [Announcing TypeScript 7.1 Beta](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1-beta/) (20/10/2026): transición de API/CLI, cambios de defaults y deprecaciones; no incorporar beta como versión base.
- [O4] [TypeScript VFS](https://www.typescriptlang.org/dev/typescript-vfs/), [Using the Compiler API](https://github.com/microsoft/TypeScript/wiki/Using-the-Compiler-API), [Playground oficial](https://www.typescriptlang.org/play/): viabilidad de compilación y Language Service en VFS, distinción transformación/chequeo, alternativa externa.
- [O5] [TSConfig Reference](https://www.typescriptlang.org/tsconfig/), [noEmitOnError](https://www.typescriptlang.org/tsconfig/noEmitOnError.html), [lib](https://www.typescriptlang.org/tsconfig/lib.html), [strict](https://www.typescriptlang.org/tsconfig/strict.html): opciones, bibliotecas, tipos, emisión y perfiles.
- [O6] Notas de versión [5.0](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-0.html), [5.2](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-2.html) y [5.9](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-9.html): decoradores estándar y legacy, disposables/metadatos e `import defer` como sintaxis con requisitos de runtime.
- [O7] [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html), [Utility Types](https://www.typescriptlang.org/docs/handbook/utility-types.html): fichas de manipulación y utilidades; completar con pruebas de tipo por versión.
- [O8] [Modules: Choosing Compiler Options](https://www.typescriptlang.org/docs/handbook/modules/guides/choosing-compiler-options.html): configuración por runtime, resolución y módulos.
- [O9] Node.js, [Modules: TypeScript](https://nodejs.org/api/typescript.html), [documentación de Node 22.18](https://nodejs.org/download/release/v22.18.0/docs/api/typescript.html): type stripping, restricciones y necesidad de chequeo separado. Consultar docs de Node 24 fijado al implementar; la página principal es móvil.
- [O10] [microsoft/TypeScript](https://github.com/microsoft/typescript) (Apache-2.0), [microsoft/TypeScript-Website](https://github.com/microsoft/TypeScript-Website) (código MIT, documentación CC BY 4.0): licencias de referencia para artefactos; inspeccionar el paquete exacto y avisos en punto 6.
- [O11] [esbuild — Content Types](https://esbuild.github.io/content-types/): transformación TS sin chequeo semántico; posible complemento, no motor base.
- [O12] Cloudflare, [Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/) y [Headers](https://developers.cloudflare.com/workers/static-assets/headers/): publicación estática y cabeceras. CSP/CORS reales del sitio no comprobadas.
- [O13] MDN, [Worker constructor](https://developer.mozilla.org/en-US/docs/Web/API/Worker/Worker), [CSP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy), [CSP sandbox](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/sandbox): requisitos de origen, permisos y restricciones de red; base para la arquitectura propuesta y pruebas, no certificación de seguridad.

**Complementos indicados en el adjunto P6:**

- [S1] [typescript-book, melissarofman](https://github.com/melissarofman/typescript-book): guía complementaria de TypeScript; página de entrada, sin edición/commit fijados. Apoya secuencia de aprendizaje, no semántica por versión.
- [S2] [Nelio Software — Uso avanzado de TypeScript, paso a paso con un ejemplo real](https://neliosoftware.com/es/blog/uso-avanzado-de-typescript-parte-1/): la URL original redirige a la primera parte; referencia complementaria para orientar un ejercicio aplicado. El dominio de pedidos de §4 es original.
- [S3] [clean-code-typescript](https://github.com/3xp1o1t/clean-code-typescript): ideas de legibilidad y mantenimiento como complemento de G17/G19; no fuente normativa ni código a reproducir. Commit no fijado.

**Resultado de este SDD:** alcance editorial definido, hipótesis técnicas explícitas y plan de comprobación por punto. La aceptación del diseño permite empezar por el punto 1, no habilita automáticamente el motor ni da por verificadas las rutas del sitio.

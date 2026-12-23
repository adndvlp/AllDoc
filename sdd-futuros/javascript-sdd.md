# AllDoc — SDD de JavaScript

> Estado: propuesta para revisión, no implementación. Fecha de corte: 2026-11-29. Fuente de contenido prevista: `specs/javascript.md`. Identidad: `javascript`.

## 1. Punto de partida y alcance

**Objetivo.** Construir una referencia de consulta rápida, en español, desde la sintaxis elemental hasta la programación asíncrona, los objetos y las aplicaciones web; permitir editar y ejecutar ejemplos de forma incremental sin convertir AllDoc en un IDE general. La navegación, favoritos, recientes, búsqueda y práctica compartirán la identidad de cada concepto. Se conserva Docusaurus, React, TypeScript, MDX, CodeMirror, Cloudflare Pages y el origen separado de Cloudflare Workers Static Assets, conforme a la guía adjunta [S0].

**Referencia normativa:** ECMAScript 2026 (ECMA-262, 17.ª edición, junio de 2026, [R1]). No se confunde la edición del estándar con el soporte real de un motor. Base editorial propuesta: ES2015–ES2024 (incluyendo antecedentes ES5 cuando expliquen código existente), con fichas de ES2025 y ES2026 etiquetadas y activadas solamente tras comprobar la característica en el entorno correspondiente. Las propuestas TC39 no incorporadas a una edición se excluyen de la cobertura estable. ECMA-402 rige `Intl`; HTML, DOM y Fetch son especificaciones del host; Node.js añade sus propios módulos y resolución [R1–R6].

**Requisitos del lector:** ningún lenguaje previo para el bloque A; HTML y CSS elementales antes del bloque D; terminal y gestión de archivos antes de F. En el sitio basta un navegador compatible; para práctica local de lenguaje y Node, rama Node.js 24 LTS como objetivo reproducible (fijar el parche en la entrega 1, no asumir que todos los motores ofrecen ES2026). El navegador usa su propio motor (V8, SpiderMonkey o JavaScriptCore según producto), no Node.js ni TypeScript. npm administra paquetes; un transpilador cambia sintaxis y un polyfill puede suplir APIs concretas, no implementa automáticamente todas las características [R2, R6].

### Inventario y tratamiento de fuentes

Las ocho obras adjuntas orientan la secuencia y los ejemplos; se consultaron sus índices, introducciones y pasajes pertinentes, no se presenta esto como lectura exhaustiva de cada página. Los identificadores de fuente se usan en todo el documento y se resuelven en §8. Los ejemplos aquí son nuevos.

| ID | Material y edición | Destino y transformación |
| --- | --- | --- |
| E | `javascript-elocuente-cuarta-edicion.pdf`, Marijn Haverbeke, 4.ª ed., 2024, traducción de Midudev | Columna vertebral: caps. 1–3 → A; 4–6, 8–9 → B; 10–11 → C; 13–15 y 18 → D; 17 y 19 → E; 20–21 → F. Los proyectos 7, 12, 16, 19 y 21 inspiran ejercicios propios; no se reproducen sus enunciados. |
| F | `la-guia-del-profesor-frisby.pdf`, traducción española, edición sin fecha explícita en el índice; caps. 2–13 | Funciones de primera clase, pureza, currificación, composición, estructuras algebraicas → A, B y G. Maybe, IO y Task son abstracciones didácticas, no objetos globales ECMAScript. No importar el antiguo entorno Node 10 recomendado para construir el libro. |
| CSS | `css3-javascript-avanzado.pdf`, Jordi Collell Puig, UOC PID_00176160, fecha no identificada en portada | §§3–7 → H, §8 → E. Selectores y estilos enlazan con CSS. Prototype, YUI, MooTools, Raphaël y otras bibliotecas del material se conservan como contexto histórico, no dependencias base. |
| J | `jquery-fundamentos.pdf`, Rebecca Murphey y adaptación de Leandro D’Onofrio, agosto 2013 | §0.2 → A/B; §§0.3–0.12 → H; delegación, AJAX, módulos y eventos también alimentan D/C. Se actualizan métodos contra la referencia oficial de la biblioteca [R10]. |
| A | `javascript-asincronismo.pdf`, Charly Cimino, versión 2023.08.06, pp. 3–40 | C: callbacks, event loop, promesas, async/await; D: XHR/Fetch. El diagrama de p. 13 ilustra pila, APIs y cola; se completa con tareas y microtareas del estándar HTML. Se sustituye la dependencia de APIs públicas por ejemplos autocontenidos y un servidor local cuando sea imprescindible. |
| U | `javascript-uoc.pdf`, Jordi Collell Puig y Anna Ferry Mestres, PID_00254185; contenido situado en ES2017 | §2 → A/B/C/G; §§3–5 → H. Se distingue `const` de inmutabilidad y se corrigen los casos de alcance e inicialización (véase abajo). |
| I | `javascript-introduccion-eguiluz.pdf`, Javier Eguíluz Pérez, 7 junio 2008, versión incompleta | Caps. 1–4 → A/B; 5–8 → D/E; 9 → depuración B. Se conserva la progresión, no el modelo XHTML/IE ni APIs antiguas como recomendación principal. |
| G | `javascript-inspirate.pdf`, Ulises Gascón González, v1.0.2, 2019-01-11 | Caps. 2–10 → A/B/C; 11–12 → D; ejercicios de pseudocódigo, documentación y consola → A/G. |
| W | `fuentes-para-hacer-crawl-y-scrap.txt` | Se verificaron MDN y JavaScript.info como índices complementarios. Las otras URL quedan en el registro de expansión; no se realizó un crawl masivo ni se afirma haber leído esos recursos. |

**Correcciones y huecos identificados:** U §2.2.1, pp. 9–10: leer un identificador inexistente provoca `ReferenceError` (salvo casos como `typeof` de un nombre no declarado); `const x;` es `SyntaxError` en una declaración ordinaria, no una constante con valor `undefined`; una referencia constante puede apuntar a un objeto mutable. I §1.7: los saltos de línea sí pueden influir en ASI. A p. 10: asincronía no equivale a paralelismo; la ejecución por agente no excluye otros agentes o trabajo del host; los temporizadores no garantizan una hora exacta. A usa la denominación inconsistente «ES6 2017»: `Promise` es ES2015 y `async`/`await` ES2017. J §0.1.3: no imponer un único bundle ni scripts al final de HTML; documentar `defer` y módulos. Complementos normativos: BigInt, Symbol, TDZ, nullish coalescing, campos privados, métodos no mutantes, módulos modernos, cancelación, Intl, iteradores modernos y características recientes [R1–R5]. Las correcciones se comprueban con ejemplos de referencia propios.

**Límites propuestos:** A es el primer bloque publicable; B–H amplían cobertura por dependencia. No se implementa una ficha por cada API de la plataforma web ni un curso completo de React/Angular/Vue/TypeScript, D3, servidores productivos, bases de datos o despliegue de aplicaciones. Si ya existen en otra sección, enlazar sin duplicar. Node y jQuery son perfiles/contextos separados, no dialectos del lenguaje. No se importarán textos ni ilustraciones de las fuentes; revisar licencias antes de reutilizar cualquier fragmento (E CC BY-NC/MIT para código; A/U/I incluyen restricciones NC/ND, CSS BY-SA, G BY-NC-SA).

## 2. Temario y dependencias

Árbol propuesto en orden pedagógico. Cada grupo lleva clave única; cada ficha lleva clave local estable, con identidad global `javascript/<grupo>/<ficha>`. Cada grupo empieza con `Definición [definicion]`; los nombres entre corchetes son claves, no parte del título visible. Las referencias citadas por grupo indican el origen pedagógico; las adiciones modernas se verifican contra [R1–R3] y su compatibilidad por ejemplo. Si una ficha reúne métodos estrechamente relacionados, contiene variantes separadas y términos de búsqueda para cada método; separar en fichas propias al comprobar que la consulta lo requiere, preservando alias de ruta. Bloques A–H se publican por los puntos de §7.

### Introducción a JavaScript — `introduccion`

Bloque A · Prerrequisitos: ninguno · Base: E introducción; G caps. 1–3; U §2.

- Definición [`definicion`]
- ECMAScript y JavaScript [`ecmascript`]
- Motores y runtimes [`motores-y-runtimes`]
- Consola y primer programa [`console-log`]
- Scripts y módulos [`script-y-modulo`]
- Versiones y compatibilidad [`versiones`]
- Herramientas de desarrollo [`herramientas`]

### Sintaxis y estructura — `sintaxis`

Bloque A · Prerrequisitos: introduccion · Base: E cap. 2; I caps. 1–3.

- Definición [`definicion`]
- Expresiones y sentencias [`expresiones-sentencias`]
- Identificadores y palabras reservadas [`identificadores`]
- Comentarios [`comentarios`]
- Bloques [`bloques`]
- Punto y coma e ASI [`asi`]
- Modo estricto [`strict-mode`]

### Variables y ámbito — `variables`

Bloque A · Prerrequisitos: sintaxis · Base: E caps. 2–3; U §2.2; G cap. 10.

- Definición [`definicion`]
- let [`let`]
- const [`const`]
- var [`var`]
- Ámbito léxico [`scope`]
- Hoisting [`hoisting`]
- Zona muerta temporal [`tdz`]
- globalThis [`global-this`]

### Valores y tipos — `tipos`

Bloque A · Prerrequisitos: variables · Base: E cap. 1; G caps. 3, 6–9.

- Definición [`definicion`]
- Primitivos y objetos [`primitivos-objetos`]
- undefined [`undefined`]
- null [`null`]
- Boolean [`boolean`]
- Number [`number`]
- BigInt [`bigint`]
- String [`string`]
- Symbol [`symbol`]
- typeof [`typeof`]
- Conversión explícita [`conversion`]
- Coerción implícita [`coercion`]
- Truthy y falsy [`truthy-falsy`]
- Identidad y paso de valores [`identidad`]

### Operadores — `operadores`

Bloque A · Prerrequisitos: tipos · Base: E caps. 1–2; G cap. 4.

- Definición [`definicion`]
- Aritméticos [`aritmeticos`]
- Asignación [`asignacion`]
- Incremento y decremento [`incremento-decremento`]
- Comparación relacional [`relacionales`]
- Igualdad estricta y flexible [`igualdad`]
- Object.is [`object-is`]
- Lógicos [`logicos`]
- Nullish coalescing (??) [`nullish-coalescing`]
- Operador ternario [`ternario`]
- Encadenamiento opcional (?.) [`optional-chaining`]
- Operadores bit a bit [`bitwise`]
- Precedencia y asociatividad [`precedencia`]

### Control de flujo — `control-flujo`

Bloque A · Prerrequisitos: operadores · Base: E cap. 2; G caps. 4–5.

- Definición [`definicion`]
- if / else [`if-else`]
- switch [`switch`]
- for [`for`]
- while [`while`]
- do...while [`do-while`]
- break [`break`]
- continue [`continue`]
- Etiquetas [`labels`]

### Funciones — `funciones`

Bloque A · Prerrequisitos: control-flujo · Base: E caps. 3, 5; G cap. 10; F cap. 2.

- Definición [`definicion`]
- Declaración function [`function`]
- Expresión de función [`function-expression`]
- Arrow functions [`arrow-functions`]
- Parámetros y argumentos [`parametros`]
- Parámetros por defecto [`default-parameters`]
- Rest parameters [`rest-parameters`]
- return [`return`]
- arguments [`arguments`]
- Funciones como valores [`first-class`]
- Callbacks [`callbacks`]
- Pila de llamadas [`call-stack`]
- Closures [`closures`]
- Recursión [`recursion`]
- IIFE [`iife`]

### Números y Math — `numeros`

Bloque B · Prerrequisitos: tipos, funciones · Base: E caps. 1, 4; G cap. 6.

- Definición [`definicion`]
- NaN e Infinity [`nan-infinity`]
- Number.isNaN [`number-isnan`]
- Number.isFinite [`number-isfinite`]
- Number.isInteger y Number.isSafeInteger [`enteros-seguros`]
- parseInt [`parse-int`]
- parseFloat [`parse-float`]
- Precisión y redondeo [`precision`]
- toFixed [`to-fixed`]
- Math.abs [`math-abs`]
- Math.floor, ceil, round y trunc [`math-redondeo`]
- Math.min y Math.max [`math-min-max`]
- Math.pow y Math.sqrt [`math-potencias`]
- Math.random [`math-random`]
- Operaciones BigInt [`bigint-operaciones`]

### Cadenas de texto — `cadenas`

Bloque B · Prerrequisitos: tipos, funciones · Base: E caps. 1, 4–5; G cap. 7.

- Definición [`definicion`]
- Template literals [`template-literals`]
- length y acceso a caracteres [`length`]
- Unicode y UTF-16 [`unicode`]
- at y charAt [`at-char-at`]
- includes [`includes`]
- startsWith y endsWith [`starts-ends-with`]
- indexOf y lastIndexOf [`index-of`]
- slice [`slice`]
- substring [`substring`]
- split [`split`]
- replace [`replace`]
- replaceAll [`replace-all`]
- trim [`trim`]
- toLowerCase y toUpperCase [`cambio-mayusculas`]
- padStart y padEnd [`pad`]
- normalize [`normalize`]

### Arrays — `arrays`

Bloque B · Prerrequisitos: funciones, tipos · Base: E caps. 4–5; G cap. 8.

- Definición [`definicion`]
- Literales e índices [`literales-indices`]
- Array.isArray [`is-array`]
- length y huecos [`length-huecos`]
- Array.from y Array.of [`from-of`]
- push [`push`]
- pop [`pop`]
- shift [`shift`]
- unshift [`unshift`]
- splice [`splice`]
- slice [`slice`]
- concat [`concat`]
- join [`join`]
- includes [`includes`]
- indexOf [`index-of`]
- at [`at`]
- sort [`sort`]
- reverse [`reverse`]
- toSorted, toReversed, toSpliced y with [`metodos-no-mutantes`]
- Spread en arrays [`spread`]
- Desestructuración de arrays [`destructuring`]
- Arrays multidimensionales [`multidimensionales`]

### Objetos y propiedades — `objetos`

Bloque B · Prerrequisitos: arrays, funciones · Base: E caps. 4, 6; G cap. 9.

- Definición [`definicion`]
- Literales de objeto [`literales`]
- Acceso por punto y corchetes [`acceso-propiedades`]
- Propiedades calculadas [`propiedades-calculadas`]
- Métodos [`metodos`]
- this [`this`]
- call [`call`]
- apply [`apply`]
- bind [`bind`]
- in y Object.hasOwn [`existencia-propiedades`]
- delete [`delete`]
- Object.keys [`keys`]
- Object.values [`values`]
- Object.entries [`entries`]
- Object.fromEntries [`from-entries`]
- Object.assign [`assign`]
- Spread de objetos [`spread`]
- Desestructuración de objetos [`destructuring`]
- Copia superficial y anidada [`copias`]
- Descriptores y defineProperty [`descriptores`]
- Object.freeze y Object.seal [`freeze-seal`]
- getters y setters [`accessors`]

### Map, Set y colecciones débiles — `colecciones`

Bloque B · Prerrequisitos: objetos · Base: E cap. 6; MDN referencia.

- Definición [`definicion`]
- Map [`map`]
- Map.set, get, has y delete [`map-operaciones`]
- Set [`set`]
- Set.add, has y delete [`set-operaciones`]
- Operaciones de conjuntos [`set-operaciones-conjuntos`]
- WeakMap [`weak-map`]
- WeakSet [`weak-set`]
- Igualdad SameValueZero [`same-value-zero`]

### Iteración y funciones de orden superior — `iteracion`

Bloque B · Prerrequisitos: arrays, objetos, colecciones · Base: E caps. 5–6; F caps. 2–3.

- Definición [`definicion`]
- for...of [`for-of`]
- for...in [`for-in`]
- forEach [`for-each`]
- map [`map`]
- filter [`filter`]
- reduce [`reduce`]
- reduceRight [`reduce-right`]
- find [`find`]
- findIndex [`find-index`]
- findLast y findLastIndex [`find-last`]
- some [`some`]
- every [`every`]
- flat [`flat`]
- flatMap [`flat-map`]
- Object.groupBy y Map.groupBy [`group-by`]
- Iterables y Symbol.iterator [`iterables`]
- Iteradores [`iteradores`]
- Generadores (function* / yield) [`generadores`]
- Helpers de Iterator [`iterator-helpers`]

### Prototipos y clases — `prototipos-clases`

Bloque B · Prerrequisitos: objetos, iteracion · Base: E cap. 6; U §2.2.

- Definición [`definicion`]
- Cadena de prototipos [`prototipos`]
- Object.create [`object-create`]
- Object.getPrototypeOf [`object-get-prototype-of`]
- Función constructora y new [`new`]
- instanceof [`instanceof`]
- class [`class`]
- constructor [`constructor`]
- Campos públicos y privados [`campos`]
- static [`static`]
- extends [`extends`]
- super [`super`]
- Sobrescritura y polimorfismo [`polimorfismo`]
- Composición de objetos [`composicion`]

### Errores y depuración — `errores`

Bloque B · Prerrequisitos: funciones, objetos · Base: E cap. 8; I cap. 9.

- Definición [`definicion`]
- SyntaxError [`syntax-error`]
- ReferenceError [`reference-error`]
- TypeError [`type-error`]
- RangeError [`range-error`]
- Error y cause [`error-cause`]
- throw [`throw`]
- try...catch [`try-catch`]
- finally [`finally`]
- Errores personalizados [`errores-personalizados`]
- debugger y breakpoints [`debugger`]
- console.assert y pruebas [`assert`]

### JSON y serialización — `json`

Bloque B · Prerrequisitos: objetos, errores · Base: E cap. 4; A p. 3.

- Definición [`definicion`]
- JSON.stringify [`stringify`]
- JSON.parse [`parse`]
- replacer y reviver [`replacer-reviver`]
- Límites y referencias circulares [`limites-json`]
- structuredClone (API del host) [`structured-clone`]

### Fechas e internacionalización — `fechas-intl`

Bloque B · Prerrequisitos: numeros, cadenas · Base: G cap. 6; ECMA-402.

- Definición [`definicion`]
- Date [`date`]
- getTime y timestamp [`timestamp`]
- Métodos UTC y locales [`utc-local`]
- ISO 8601 y toISOString [`iso`]
- Intl.NumberFormat [`number-format`]
- Intl.DateTimeFormat [`date-time-format`]
- Intl.Collator [`collator`]
- Intl.Segmenter [`segmenter`]
- Temporal (ES2026) [`temporal`]

### Expresiones regulares — `regex`

Bloque B · Prerrequisitos: cadenas, errores · Base: E cap. 9.

- Definición [`definicion`]
- RegExp y literales [`regexp`]
- Clases de caracteres [`clases-caracteres`]
- Cuantificadores [`cuantificadores`]
- Anclas [`anclas`]
- Grupos y capturas [`grupos`]
- Alternancia [`alternancia`]
- Flags [`flags`]
- test [`test`]
- exec [`exec`]
- match y matchAll [`match`]
- search [`search`]
- replace con expresiones [`replace`]
- Lookahead y lookbehind [`lookaround`]
- Unicode y RegExp.escape [`unicode-escape`]
- Estado lastIndex [`last-index`]

### Módulos y organización — `modulos`

Bloque C · Prerrequisitos: funciones, objetos, errores · Base: E cap. 10; U §2.2; MDN Modules.

- Definición [`definicion`]
- export nombrado [`export`]
- export default [`export-default`]
- import estático [`import`]
- Alias y reexportación [`reexport`]
- import() [`dynamic-import`]
- import.meta [`import-meta`]
- Dependencias y ciclos [`ciclos`]
- Script clásico frente a ESM [`script-vs-esm`]
- CommonJS frente a ESM [`commonjs`]
- Paquetes y resolución [`resolucion`]
- Import attributes [`import-attributes`]

### Asincronismo y promesas — `asincronismo`

Bloque C · Prerrequisitos: funciones, errores, modulos · Base: E cap. 11; A pp. 3–40.

- Definición [`definicion`]
- Síncrono y asíncrono [`sync-async`]
- Event loop [`event-loop`]
- Tareas y microtareas [`microtareas`]
- setTimeout y clearTimeout [`timeout`]
- setInterval y clearInterval [`interval`]
- queueMicrotask [`queue-microtask`]
- Callback hell [`callback-hell`]
- Promise y estados [`promise`]
- then [`then`]
- catch [`catch`]
- finally [`finally`]
- Promise.resolve y Promise.reject [`resolve-reject`]
- Promise.all [`all`]
- Promise.allSettled [`all-settled`]
- Promise.race [`race`]
- Promise.any [`any`]
- Promise.withResolvers [`with-resolvers`]
- async [`async`]
- await [`await`]
- Top-level await [`top-level-await`]
- Secuencial y concurrente [`secuencial-concurrente`]
- Rechazos no manejados [`unhandled-rejection`]
- AbortController (API del host) [`abort-controller`]
- for await...of y generadores async [`async-iterables`]

### JavaScript en el navegador — `navegador`

Bloque D · Prerrequisitos: modulos, asincronismo · Base: E cap. 13; I cap. 1; G cap. 11.

- Definición [`definicion`]
- Window y document [`window-document`]
- script, defer y async [`script-defer-async`]
- DOMContentLoaded [`dom-content-loaded`]
- URL y URLSearchParams [`url`]
- location y history [`location-history`]
- navigator [`navigator`]
- alert, confirm y prompt [`dialogos`]
- Orígenes y contextos seguros [`origenes`]

### DOM — `dom`

Bloque D · Prerrequisitos: navegador, objetos · Base: E cap. 14; I cap. 5; G cap. 11.

- Definición [`definicion`]
- Nodos y elementos [`nodos`]
- getElementById [`get-element-by-id`]
- querySelector [`query-selector`]
- querySelectorAll [`query-selector-all`]
- NodeList y HTMLCollection [`colecciones-dom`]
- parentElement, children y siblings [`recorrido`]
- closest y matches [`closest-matches`]
- textContent [`text-content`]
- innerHTML e inserción segura [`inner-html`]
- createElement [`create-element`]
- append y prepend [`append-prepend`]
- remove y replaceWith [`remove-replace`]
- Atributos y dataset [`atributos`]
- classList [`class-list`]
- style y getComputedStyle [`estilos`]
- DocumentFragment [`fragment`]
- MutationObserver [`mutation-observer`]

### Eventos del navegador — `eventos`

Bloque D · Prerrequisitos: dom, funciones · Base: E cap. 15; I cap. 6; G cap. 11.

- Definición [`definicion`]
- addEventListener [`add-event-listener`]
- removeEventListener [`remove-event-listener`]
- Event.target y currentTarget [`target`]
- Captura y burbujeo [`propagacion`]
- preventDefault [`prevent-default`]
- stopPropagation [`stop-propagation`]
- Delegación [`delegacion`]
- Eventos de teclado y puntero [`teclado-puntero`]
- CustomEvent y dispatchEvent [`custom-event`]
- once y signal [`opciones-listener`]

### Formularios — `formularios`

Bloque D · Prerrequisitos: eventos · Base: E cap. 18; I cap. 7.

- Definición [`definicion`]
- value y checked [`valores`]
- input y change [`input-change`]
- submit [`submit`]
- FormData [`form-data`]
- Validación HTML [`validacion-html`]
- checkValidity y reportValidity [`validity`]
- setCustomValidity [`custom-validity`]
- Accesibilidad y mensajes [`accesibilidad`]

### HTTP, Fetch y AJAX — `http`

Bloque D · Prerrequisitos: asincronismo, json, formularios · Base: E cap. 18; A pp. 16–40; G cap. 12.

- Definición [`definicion`]
- Métodos, cabeceras y estados [`http`]
- fetch [`fetch`]
- Request y Response [`request-response`]
- response.json y response.text [`response-body`]
- GET y parámetros [`get`]
- POST con JSON [`post-json`]
- AbortController y cancelación [`cancelacion`]
- Errores HTTP y de red [`errores-http`]
- CORS [`cors`]
- XMLHttpRequest [`xhr`]
- Subida con FormData [`upload`]
- Streams de respuesta [`streams`]
- Simulación de API [`simulacion-api`]

### Almacenamiento y archivos web — `almacenamiento`

Bloque E · Prerrequisitos: dom, json, http · Base: E cap. 18; MDN Web APIs.

- Definición [`definicion`]
- localStorage [`local-storage`]
- sessionStorage [`session-storage`]
- IndexedDB [`indexed-db`]
- Blob [`blob`]
- File y FileReader [`file`]
- URL.createObjectURL [`object-url`]
- Cuotas y privacidad [`cuotas`]

### Canvas y animación — `canvas`

Bloque E · Prerrequisitos: dom, eventos · Base: E caps. 17, 19; CSS §8.

- Definición [`definicion`]
- Canvas 2D [`contexto-2d`]
- Rectángulos y trazados [`formas`]
- Texto e imágenes [`texto-imagenes`]
- Transformaciones [`transformaciones`]
- requestAnimationFrame [`animation-frame`]
- Coordenadas y escalado [`coordenadas`]
- SVG frente a Canvas [`svg-canvas`]

### Web Workers y concurrencia — `workers`

Bloque E · Prerrequisitos: asincronismo, modulos · Base: A pp. 4–5, 10; MDN Workers.

- Definición [`definicion`]
- Dedicated Worker [`dedicated-worker`]
- postMessage y structured clone [`post-message`]
- Transferables [`transferables`]
- terminate [`terminate`]
- Worker de módulo [`module-worker`]
- SharedWorker [`shared-worker`]
- Service Worker [`service-worker`]
- SharedArrayBuffer y Atomics [`shared-memory`]

### Node.js — `nodejs`

Bloque F · Prerrequisitos: modulos, asincronismo, json · Base: E caps. 20–21; Node API.

- Definición [`definicion`]
- Instalación y CLI [`cli`]
- REPL [`repl`]
- process y argumentos [`process`]
- Variables de entorno [`env`]
- CommonJS y require [`require`]
- ESM en Node [`esm`]
- npm y package.json [`npm`]
- Lockfile y npm ci [`lockfile`]
- node:fs y fs/promises [`fs`]
- node:path [`path`]
- Buffer [`buffer`]
- EventEmitter [`event-emitter`]
- Streams [`streams`]
- node:http [`http`]
- Event loop de Node [`event-loop`]
- worker_threads [`worker-threads`]
- node:test y assert [`test`]

### Programación funcional — `funcional`

Bloque G · Prerrequisitos: iteracion, objetos, asincronismo · Base: F caps. 2–13; E cap. 5.

- Definición [`definicion`]
- Funciones puras [`puras`]
- Efectos secundarios [`efectos`]
- Inmutabilidad [`inmutabilidad`]
- Aplicación parcial [`aplicacion-parcial`]
- Currying [`currying`]
- Composición y pipe [`composicion`]
- Pointfree [`pointfree`]
- Memoización [`memoizacion`]
- Maybe y Either [`maybe-either`]
- Functores [`functores`]
- Mónadas y chain [`monadas`]
- Aplicativos [`aplicativos`]
- Traverse y sequence [`traverse-sequence`]
- Semigrupos y monoides [`monoides`]
- Firmas Hindley-Milner como notación [`firmas`]

### Metaprogramación y datos binarios — `metaprogramacion`

Bloque G · Prerrequisitos: prototipos-clases, iteracion · Base: MDN Reference; E cap. 6.

- Definición [`definicion`]
- Reflect [`reflect`]
- Proxy [`proxy`]
- Símbolos conocidos [`well-known-symbols`]
- ArrayBuffer [`array-buffer`]
- TypedArray [`typed-array`]
- DataView [`data-view`]
- Gestión de recursos explícita (using) [`using`]
- WeakRef y FinalizationRegistry [`weak-ref`]

### Calidad y herramientas — `calidad`

Bloque G · Prerrequisitos: errores, modulos, nodejs · Base: E cap. 8; G cap. 10; U §2.3.

- Definición [`definicion`]
- Pruebas unitarias [`unitarias`]
- Pruebas asíncronas [`pruebas-async`]
- Casos de borde [`casos-borde`]
- JSDoc [`jsdoc`]
- Lint y formato [`lint`]
- Transpilación y polyfills [`transpilacion`]
- Bundlers [`bundlers`]
- Rendimiento y medición [`rendimiento`]
- Seguridad de dependencias [`dependencias`]

### jQuery (biblioteca) — `jquery`

Bloque H · Prerrequisitos: dom, eventos, http · Base: J §§0.3–0.12; U §3; CSS §4.

- Definición [`definicion`]
- $ y ready [`ready`]
- Selectores y filtros [`selectores`]
- Encadenamiento [`encadenamiento`]
- Recorrido [`recorrido`]
- attr y prop [`attr-prop`]
- text y html [`text-html`]
- addClass y css [`estilos`]
- on y off [`eventos`]
- Delegación [`delegacion`]
- Efectos [`efectos`]
- $.ajax [`ajax`]
- Deferred [`deferred`]
- Plugins [`plugins`]
- Migración a APIs nativas [`migracion`]

### Ecosistema y migración — `ecosistema`

Bloque H · Prerrequisitos: jquery, nodejs, calidad · Base: U §§4–5; CSS §§5–8; J §0.10.

- Definición [`definicion`]
- Vanilla JavaScript [`vanilla`]
- React, Vue y Angular (referencias) [`frameworks`]
- TypeScript (referencia) [`typescript`]
- Bibliotecas históricas [`historicas`]
- D3 y visualización [`visualizacion`]

**Inventario propuesto:** 34 grupos y 433 fichas, incluyendo las definiciones. Los grupos y fichas no se numeran en el menú.

### Hitos integradores y orden de publicación

| Bloque | Resultado del lector y ejercicio original | Requisitos |
| --- | --- | --- |
| A | Calculadora de totales: recorrer precios en centavos, aplicar descuento por umbral y extraer una función; resultado 27000 para subtotal 30000 y descuento 10 %. | `main.js`, consola; sin paquetes. |
| B | Inventario de biblioteca: filtrar disponibles, calcular préstamos, agrupar por categoría, ordenar sin mutar y serializar. Casos vacíos y datos inválidos. | `main.js`, semilla de §4; ECMAScript y consola. |
| C | Consultar inventario simulado, componer funciones ESM y resolver solicitudes concurrentes con recuperación de un rechazo. | `main.mjs`, `inventario.mjs`, promesas; temporizadores del host. |
| D | Buscador de libros accesible: formulario, filtrado, contador, delegación, carga HTTP y estados de error. | HTML/CSS/JS, servidor HTTP local; sin Internet. |
| E | Guardar preferencias y representar un resumen de préstamos con Canvas; calcular un agregado en un Worker. | Origen local, APIs web según ficha; sin credenciales. |
| F | CLI que lee JSON y devuelve resumen; servidor local de consulta y pruebas unitarias. | Node.js 24 LTS, archivos locales, `node:test`; sin paquetes externos. |
| G | Refactorizar cálculo a funciones puras, composición y validación explícita; comparar solución imperativa y funcional con las mismas pruebas. | ECMAScript, semilla; Node para suite local. |
| H | Migrar un filtro jQuery a DOM y Fetch nativos; comparar equivalencia de resultados, no de implementación. | HTML/JS, versión de jQuery fijada si se utiliza, servidor local. |

## 3. Contrato editorial y navegación

El contenido se redactará en `specs/javascript.md` (no en este SDD). El generador existente de AllDoc debe transformar `## Grupo`, `### Ficha`, `#### Ejemplo` en catálogo y presentación. No se añade un segundo formato editorial sin validar el parser real. Para cada grupo, registrar su clave conforme al mecanismo actual; para cada ficha, **Clave**, **Definición**, **Búsqueda**, **Para recordar**, **Nota** opcional. En cada ejemplo: **Objetivo**, **Requisitos**, código con lenguaje de fence (`javascript`, `html`, `css`, `json`, `bash`), **Resultado esperado** y pasos o archivos cuando proceda. Las fichas pueden contener más de un ejemplo si cambian sus requisitos.

Metadatos propuestos por ejemplo (adaptar al contrato real de práctica, sin exigir que se incluyan como campos Markdown nuevos): `exampleId`, `profile`, `entry`, `files`, `goal` (script/module), `ecmaEdition` si relevante, `requires`, `expected`, `fixtureVersion`, `verificationStatus` y referencia de evidencia. El estado se define por ejemplo y perfil, no por ficha entera. `verificationStatus` inicia en `pending`, pasa a `verified` solo con evidencia de texto editado ejecutado y controles de aislamiento, o queda `local-only`. Los controles no se deducen del fence.

### Ficha de muestra (contenido de specs/javascript.md)

````markdown
## Variables y ámbito

### const

**Clave:** `const`

**Definición:** Declara una vinculación de ámbito de bloque que, una vez inicializada, no puede reasignarse.

**Búsqueda:** const, constante, binding, reasignación, TypeError, SyntaxError, variable, mutabilidad

**Para recordar:** La vinculación no cambia; las propiedades de un objeto referenciado pueden cambiar.

**Nota:** `const` no congela objetos. Una declaración ordinaria requiere inicializador.

#### Modificar una propiedad

**Objetivo:** Distinguir mutación de reasignación.

**Requisitos:** ECMAScript 2015 o posterior; script con consola; sin archivos adicionales.

```javascript
const libro = { disponibles: 2 };
libro.disponibles -= 1;
console.log(libro.disponibles);
```

**Resultado esperado:** `1`.

#### Reasignación no permitida

**Objetivo:** Identificar el error al reasignar una constante.

**Requisitos:** ECMAScript 2015 o posterior; script con consola.

```javascript
const cantidad = 2;
cantidad = 3;
```

**Resultado esperado:** `TypeError` durante la ejecución. El mensaje literal depende del motor. Si se necesita reasignar la variable, usar `let`.

#### Declaración sin inicializador

**Objetivo:** Distinguir un error sintáctico de uno de ejecución.

**Requisitos:** ECMAScript 2015 o posterior; script.

```javascript
const cantidad;
```

**Resultado esperado:** `SyntaxError` al analizar el programa. Corregir con `const cantidad = 2;`.
````

Referencia semántica de la muestra: [R1, cláusulas 14.3 y 9.1; R2, Statements/const]. En el punto 1 se incorporará una ficha Definición antes de la muestra en la fuente real; aquí se aísla la muestra para no fingir que ya existe un catálogo. Hasta acreditar la integración, el lector ejecuta estos fragmentos como archivos `main.js` independientes con `node main.js` o como scripts en una página HTML local. No se concatenan entre sí.

### Rutas e identidad

- Índice: `/apuntes/lenguajes/javascript/`.
- Grupo (si el router real tiene página de grupo): `/apuntes/lenguajes/javascript/variables/`, resolución a su primera ficha o página de índice conforme al router existente.
- Ficha: `/apuntes/lenguajes/javascript/variables/const/`; definición: `/apuntes/lenguajes/javascript/variables/definicion/`.
- Ejemplo: ancla estable dentro de la ficha, por ejemplo `#reasignacion-no-permitida`; su identificador no depende del título traducido ni del ordinal.
- Menú: grupos contraídos inicialmente; entrada por URL profunda y navegación atrás/adelante expanden el ancestro correspondiente y resaltan la ficha. La acción manual de contraer permanece hasta otro cambio de ruta que exija mostrarla.
- Índice de búsqueda: título, clave, grupo, términos equivalentes en español/inglés, tokens exactos (`?.`, `??`, `=>`, `===`, `Promise.all`, `TypeError`), API calificada y alias. `Array.prototype.map` y `Map` deben distinguirse; `this` y `globalThis` no son sinónimos. Buscar `const`, `constante` y `reasignación` recupera la misma ficha; la búsqueda de `SyntaxError` ofrece también la ficha de diagnóstico.
- Favoritos/recientes usan identidad canónica, no URL contextual ni perfil. Si la misma ficha se enlaza desde Frontend, Node u otra área, se reutiliza contenido y borrador por `exampleId + profile` con enlace canónico; las variantes genuinas conservan sus propios ejemplos.

Prueba de aceptación editorial: parsear la muestra con el generador real, exigir campos, unicidad, primer hijo Definición y resultado por ejemplo; abrir la ruta en recarga directa, verificar grupo expandido, consulta por token y alias, favorito y reciente sin duplicados. Todavía no se ejecutó contra AllDoc.

## 4. Datos, archivos y proyectos

### Datos independientes y semilla reproducible

A/B básicos llevan valores explícitos en cada fragmento. No dependen de variables introducidas en una ficha previa. Para arrays, objetos, Map, Set, JSON, programación funcional, asincronismo y el buscador web, se propone el dataset `biblioteca-v1`, en español, sintético y sin datos personales. Se sirve como recurso estático versionado y puede descargarse/copiarse para el entorno local; su representación JS se entrega al editor como archivo visible de solo lectura inicial o copia editable explícita. No usar una base SQL ni inferir tipos estáticos del JSON.

```json
{
  "libros": [
    {"id":"L1","titulo":"Álgebra","categoria":"ciencia","precioCentavos":12000,"stock":2,"autorId":"A1","etiquetas":["matemáticas","digital"]},
    {"id":"L2","titulo":"JavaScript","categoria":"tecnologia","precioCentavos":18000,"stock":0,"autorId":"A2","etiquetas":["web","digital"]},
    {"id":"L3","titulo":"Algoritmos","categoria":"tecnologia","precioCentavos":15000,"stock":3,"autorId":"A2","etiquetas":["web"]},
    {"id":"L4","titulo":"Historias","categoria":"literatura","precioCentavos":0,"stock":1,"autorId":null,"etiquetas":[]},
    {"id":"L5","titulo":"Álgebra II","categoria":"ciencia","precioCentavos":12000,"stock":1,"autorId":"A1","etiquetas":["matemáticas"]}
  ],
  "autores": [{"id":"A1","nombre":"Autor A"},{"id":"A2","nombre":"Autor B"}],
  "prestamos": [
    {"id":"P1","libroId":"L1","fecha":"2024-01-15T12:00:00Z","devuelto":true},
    {"id":"P2","libroId":"L1","fecha":"2024-02-01T12:00:00Z","devuelto":false},
    {"id":"P3","libroId":"L3","fecha":"2024-02-02T12:00:00Z","devuelto":false}
  ]
}
```

Contrato: `id`, `titulo`, `categoria`, `nombre` son cadenas; `stock` y `precioCentavos` enteros no negativos seguros; `etiquetas` array de cadenas; `autorId` cadena o `null`; `fecha` cadena ISO UTC; `devuelto` boolean. Las claves de libros y autores son únicas; préstamos apuntan a libros y los autores no nulos existen. No se recalcula stock desde préstamos: stock es la cantidad disponible actual. Las fechas son fijas y los importes enteros evitan errores binarios de coma flotante en operaciones monetarias sencillas.

| Operación representativa | Resultado de referencia |
| --- | --- |
| `libros.filter(l => l.stock > 0).map(l => l.id)` | `["L1","L3","L4","L5"]` |
| `libros.reduce((n,l) => n+l.stock,0)` | `7` |
| Valor de stock `sum(precioCentavos * stock)` | `81000` centavos |
| Frecuencia por categoría | ciencia 2, tecnologia 2, literatura 1 |
| Etiquetas únicas (orden de primera aparición) | matemáticas, digital, web |
| Unión por autor mediante Map | L4 sin autor; A1 con L1/L5, A2 con L2/L3 |
| Préstamos no devueltos | P2 y P3 |
| Orden por precio, desempate por id | L4, L1, L5, L3, L2; original sin cambios |

Casos adicionales para pruebas, no contaminar la semilla: lista vacía, clave inexistente, precio negativo, id repetido, campo ausente frente a null, NaN, array disperso, referencia circular (estos tres últimos son fixtures JS, no JSON). Normalizar Unicode según ejercicio, usar `Intl` con locale y zona explícitos; comprobar propiedades, no puntuación localizada dependiente de ICU. Para aleatoriedad usar generador semillado explícito de la prueba o comprobar rango; no afirmar que `Math.random()` es reproducible.

**Estado:** no se comparte el objeto mutable de una ejecución a otra. Cada Ejecutar crea un Worker/realm nuevo y copia la semilla original o el archivo de datos editado, identificado por revisión; los cambios en memoria se descartan. Se conserva el borrador por ejemplo/perfil, selección, pestaña, archivos y edición del dataset al navegar; el panel Datos indica original/modificado y permite restaurar la semilla sin borrar el código. Reiniciar ejecución conserva borradores y vuelve a cargar datos de la revisión seleccionada; Restaurar ejemplo pide confirmación si existen cambios y recupera código y semilla oficiales. No hay persistencia de variables globales, temporizadores o efectos secundarios entre corridas. En local, los archivos que el lector modifica sí persisten; señalarlo.

### Proyectos y comandos locales

Los paths son relativos al directorio del ejemplo. Las dependencias se fijarán en manifest/lockfile si existen. `node --version` debe registrarse; la referencia local propuesta es Node 24 LTS. No se requiere npm para ejecutar archivos JS sin paquetes. Mantener ejemplos completos y copiables aunque el perfil integrado no exista.

| Proyecto | Archivos / finalidad | Desde su raíz / criterio de resultado |
| --- | --- | --- |
| consola | `main.js`, datos literales o `datos/biblioteca.json` leído únicamente si el perfil lo admite | `node main.js`; imprimir salida explícita. En navegador, un `index.html` con script clásico y DevTools. |
| módulos | `main.mjs` importa `./inventario.mjs`; este exporta `totalStock` y una semilla literal o recibe datos como argumento | `node main.mjs`; `7`. Con `index.html` y `<script type="module" src="./main.mjs"></script>` servir por HTTP, no `file://`. |
| web | `index.html` con formulario `#buscar`, `#lista`, `#estado`; `styles.css`; `main.js` ESM; `datos/biblioteca.json` | `python3 -m http.server 8000 --bind 127.0.0.1` desde la raíz; abrir `http://127.0.0.1:8000/`; buscar `Álgebra` muestra L1 y L5. No se necesita servidor de compilación. |
| http | `server.mjs` con `node:http` en loopback y rutas explícitas `/api/libros`, `/api/error` (503), `/api/malformado`; `index.html`, `main.js`, `datos/biblioteca.json` | `node server.mjs`; servir página y API en `http://127.0.0.1:8080/`; 200, 503 y error de parseo controlados. Para CORS, segundo origen local en puerto 8081 con cabecera de origen exacto solo en variante permitida. No publicar el servidor de prueba ni aceptar rutas arbitrarias. |
| worker | `index.html`, `main.js`, `calculo.worker.js` (recibe array de stocks, suma y responde) | servidor estático anterior; respuesta `7`, botón cancelar termina Worker; no requiere `SharedArrayBuffer`. |
| node | `package.json` con `"type":"module"`, `main.js`, `inventario.js`, `datos/biblioteca.json`, `inventario.test.js` | `node main.js`; `node --test`; total 7 y casos vacíos. CLI y fs quedan locales; `npm ci` solo para proyectos con lockfile y dependencias declaradas. |
| jquery | `index.html`, `main.js`, `vendor/jquery.min.js` y licencia o dependencia npm fijada, datos de semilla | servir por HTTP como web; comparar lista filtrada con la variante DOM nativa. Sin CDN en práctica integrada; versión exacta y hash pendientes. |

Ejemplo de proyecto mínimo sin dependencias (objetivo y resultado reproducibles):

`inventario.mjs`

```javascript
export const totalStock = libros => libros.reduce((total, libro) => total + libro.stock, 0);
```

`main.mjs`

```javascript
import { totalStock } from './inventario.mjs';
console.log(totalStock([{ stock: 2 }, { stock: 0 }, { stock: 5 }]));
```

Desde la raíz, `node main.mjs` → `7`; editar `5` a `6` → `8`. Para la ficha de JSON local, copiar la semilla a `datos/biblioteca.json`; leer en Node mediante `readFile(new URL('./datos/biblioteca.json', import.meta.url), 'utf8')` y `JSON.parse`, no presentar `node:fs` como API del navegador.

## 5. Ejecución y alternativas de navegador

### Elección propuesta

JavaScript no necesita un compilador remoto. El candidato principal para `javascript-native` es el motor nativo del navegador en Dedicated Web Worker, con un Worker por ejecución y un puente de confianza en el origen de práctica; permite practicar semántica ECMAScript real y las APIs disponibles en ese host. No se usa `eval` ni `new Function` en la página AllDoc. Para programas clásicos, un bootstrap de confianza carga el archivo editado como script (candidato: `importScripts` de URL Blob generada en el sandbox). Para ESM, se ensaya importación de un módulo Blob con URL virtual identificable o módulo Worker nativo, sin reescribir la semántica con una función envolvente. Los módulos son estrictos por definición; un script clásico conserva sus reglas salvo `"use strict"` explícito. Un proyecto multiarchivo necesitará resolución virtual, no se habilita por simple concatenación [R1–R4, R7].

El Worker no tiene `document` ni `window`, pero sí dispone de otras APIs del host. No constituye por sí solo una frontera de seguridad suficiente: el texto del usuario debe estar en un origen sin privilegios, con política de red y protocolo restrictivos. No ejecutar código libre en el hilo de React ni en un Worker del origen de la aplicación. Véase §6. Si el candidato nativo no pasa aislamiento/cancelación o necesita permisos incompatibles, activar primero `javascript-quickjs` para lenguaje puro y dejar APIs web como locales.

| Alternativa | Motor y alcance | Carga, licencia y límites | Decisión |
| --- | --- | --- | --- |
| Dedicated Worker nativo | Motor del navegador; biblioteca estándar de la edición que realmente soporte; timers, promesas y otras APIs de Worker. Módulos Blob y archivos virtuales sujetos a prueba. | Sin binario de motor adicional (sí bootstrap, editor, datos y puente); memoria administrada por el navegador, sin cuota JS dura por Worker portable. No redistribuye motor. Requiere CSP del Worker/origen, Blob y cancelación. | Preferido para A–C; pendiente de acreditación. |
| QuickJS vía `quickjs-emscripten` | Motor QuickJS compilado a WASM, API de evaluación del texto, runtime separado. El proyecto QuickJS original documenta ES2025; la versión embebida concreta puede diferir; no afirmar equivalencia a ES2026. Promesas requieren bombeo de jobs; módulos mediante loader explícito. Sin DOM, Node, `Intl` u otras APIs salvo prueba/implementación documentada. | MIT [R8, R9]. Permite limitar heap, pila e interrupciones del motor; medir peso JS/WASM comprimido y descomprimido por variante; no reutilizar cifras de binario x86. La licencia se distribuye con los artefactos. Instanciar WASM puede requerir `wasm-unsafe-eval` solo en el origen de práctica; fijar paquete, variante y commit upstream. | Alternativa para núcleo/aislamiento; no presentar timers simulados como event loop nativo. No cargar a la vez ambos motores por defecto. |
| iframe aislado con DOM | Motor nativo, documento HTML, CSS, JS, DOM y eventos. `sandbox="allow-scripts"` sin `allow-same-origin` para contenido no confiable; resultado visual acotado. | Sin WASM adicional; aislamiento de origen, CSP restrictiva, navegación bloqueada. Un bucle puede bloquear el proceso/hilo de renderizado; remover el iframe no es garantía portable de interrupción. Sin almacenamiento/servicios por defecto. | Candidato para D/E/H solo si se acredita recuperación y aislamiento; mientras tanto local. Alternativa más limitada: Worker produce datos y UI confiable renderiza vista, no equivale a ejecutar DOM editado. |
| Node local / playground externo | Node.js 24 LTS; `node:fs`, HTTP, CommonJS, npm, dependencias y APIs nativas; playground de terceros según su documentación. | Node se instala fuera del sitio; verificar licencias y lockfile de paquetes. Un servicio externo puede recibir código y depender de red. | Local explícito; no se promete Node/WASM, instalación npm en navegador ni servicio externo automático. |

**Compatibilidad y versiones:** no fijar una falsa versión de Chrome como versión del lenguaje. Registrar UA, versión real del navegador, API detectada y variante de perfil. ES2025/2026, `Temporal`, `using`, helpers de Iterator, `RegExp.escape`, operaciones nuevas de Set e import attributes requieren ejemplos separados y pruebas de capacidad. Para QuickJS, fijar la versión distribuida en el punto 3b únicamente si se ensaya; la documentación de proveedor no acredita el paquete embebido ni soporte de todas las APIs. Evitar dependencias en CDN en tiempo de ejecución. [R1–R4, R8, R9]

### Matriz de cobertura y acción por ejemplo

Todas las filas candidatas están pendientes de verificación en AllDoc. `P` = **Ejecutar en tu entorno** ahora; **Probar este ejemplo** solo después de acreditar esa fila y sus requisitos. `L` = local (no botón integrado). En todos los casos el código permanece visible y copiable. Las pruebas locales concretas de §8 no cambian por sí solas estos estados.

| Familia | Requisitos / entorno | Evidencia y acción actual | Comprobación que habilita o conserva la acción |
| --- | --- | --- | --- |
| Sintaxis, variables, operadores, funciones, arrays, objetos, regex y JSON | Script Worker nativo, `console`, edición soportada; QuickJS alternativo | P; proveedor, no integración | Salida cambia con edición, errores de análisis/ejecución, estado fresco. |
| this, var global, modo estricto | Script clásico frente a ESM; contexto Worker no Window | P; especificación | Probar casos de `this` global, flecha, módulo y redeclaración; las variantes Window quedan locales. |
| Intl, fechas, ES2025/26 | API presente en versión registrada; timezone/locale explícitos | P | Feature probes, salidas invariantes; si no hay API, mantener local con versión mínima confirmada. |
| Promise, async/await, timers, microtareas | Worker nativo; módulo async cuando se necesite await superior | P | Orden síncrono/microtarea/tarea, rechazo, cancelación y finalización real. QuickJS solo jobs acreditados, no timers equivalentes por defecto. |
| ESM, import/export multiarchivo | Loader virtual restringido, resolución de rutas relativas | P | Editar dependencia, ejecutar módulo, error de ruta real, ciclos y caché fresca. Import remoto y npm quedan L. |
| Fetch con Response/Request o API simulada | Datos autocontenidos; API real de Request/Response si existe | P | Validar parseo/error y dejar explícito qué parte está simulada; sin red. |
| Fetch/XHR HTTP real, CORS, subida | Servidor local, dos orígenes para CORS, sin credenciales | L | Comandos de §4, HTTP 200/503/abort y rechazo por CORS reales; no permitir red arbitraria en Worker. |
| DOM, eventos, formularios, Canvas | Documento aislado, archivos HTML/CSS/JS, interacción del usuario | P para iframe futuro; local ahora | Edición cambia DOM/visualización; bloquear navegación/solicitudes, cancelar ejecución y preservar sitio. No simular DOM con objeto falso. |
| Storage, IndexedDB, archivos del lector, diálogos, history | APIs del documento/origen, permisos, interacción | L | Origen local de pruebas; no conceder permisos ni acceso al almacenamiento del sitio. |
| Dedicated Worker creado por el lector, SharedWorker, Service Worker, Atomics | Host, archivos de Worker, contexto seguro; aislamiento cruzado si requiere SAB | L | Ejecutar en origen local; registrar soporte y `crossOriginIsolated` cuando corresponda. No crear subworkers libres en sandbox base. |
| Node, CommonJS, npm, fs, HTTP, worker_threads | Node 24 LTS y proyecto | L | Ejecutar CLI y pruebas; no sustituir fs por stub etiquetado como Node. |
| FP, Proxy, datos binarios | Núcleo ECMAScript, datos locales, sin paquetes en ejemplos básicos | P | Pruebas de equivalencia y mutación; abstracciones de Frisby propias o paquete local fijado. |
| jQuery y plugins | DOM y dependencia versionada; plugins según requisitos | L/P futuro | Verificar misma versión, carga offline, prueba DOM, no conceder red libre. |

### Prueba técnica acotada (punto 3)

Construir una página de prueba fuera del sitio de producción, dos orígenes distintos equivalentes a Pages/Static Assets, puente y Worker. Probar en Chromium, Firefox y Safari/WebKit; mínimo Chrome Android y Safari iOS antes de anunciar móvil. Capturar versiones reales, fecha, SO, commit, política efectiva, artefactos y comandos. Usar un ejemplo inicial `console.log(2 + 3)` → `5`; editar a `2 + 4` → `6`; `const x;` → SyntaxError; `throw new TypeError('prueba')` → TypeError y línea cuando exista. Probar script con `var`, ESM con `export` si se habilita, `while (true) {}` cancelado y una ejecución sana posterior. Tras preparar y precargar bootstrap/artefactos y fixture, bloquear red a nivel de navegador, ejecutar una edición nueva y luego otra, sin recarga de página; confirmar cero peticiones externas desde código del lector. No se promete arranque offline en una nueva sesión sin cache.

Para asincronismo, módulo de prueba: `console.log('inicio'); queueMicrotask(() => console.log('micro')); await new Promise(r => setTimeout(r, 0)); console.log('fin');` → inicio, micro, fin. No exigir milisegundos exactos. Probar rechazo no manejado, bucle de microtareas, intervalo sin fin y cancelación desde el supervisor. Para módulos, repetir ejemplo de §4 con modificación en dependencia y módulo inexistente; para DOM, probar cambio de texto y bucle infinito, con captura de recuperación o decisión de exclusión. Probar red bloqueada en todos los perfiles que se habiliten, no solo en el caso inicial.

Medir (no inventar): tamaño JS/WASM/fixtures en bytes antes/después de gzip o Brotli, solicitudes, tiempos cold/warm hasta listo y de ejecución (mediana/p95 de al menos 10 corridas), consumo aproximado si la plataforma lo expone, impacto de memoria y recuperación. Presupuesto inicial propuesto: 64 KiB por archivo, 256 KiB por proyecto, 1 MiB de salida total como máximo técnico (UI más estricta en §6), 3 s de ejecución predeterminados, 10 s de preparación en entorno de referencia antes de mostrar recuperación. Ajustar tras evidencia móvil; si se usa QuickJS, ensayar heap de 16 MiB y pila de 512 KiB como valores iniciales, no garantías del proceso. Resultado de cierre: informe `verification/javascript-point-3.md`, tabla por perfil/familia con aprobado, rechazado o bloqueado, nunca activar una familia solo por el resultado de otra.

## 6. Integración con el editor de AllDoc

### Flujo y unidad de ejecución

Reutilizar el panel contextual, catálogo y modelo de borradores existente. No introducir una segunda aplicación de editor. Abrir una ficha no carga motor ni ejecuta código. Al pulsar **Probar este ejemplo** (solo para perfil verificado), abrir panel, resolver `exampleId`, recuperar borrador si existe o inicializar desde el código versionado y seleccionar archivo de entrada; no ejecutar automáticamente. El usuario elige **Ejecutar**. Al cambiar a otro ejemplo/herramienta, guardar el borrador anterior, cancelar o invalidar la ejecución activa, cambiar contexto y mostrar su propio resultado si existe, identificado como histórico. Una revisión de contenido nueva no sobreescribe cambios del lector: ofrecer restaurar o comparar.

Unidad de ejecución: programa completo (script o módulo), con todos los archivos de la revisión seleccionada. No ejecutar selección como si fuera programa independiente: rompería ámbitos, imports y modo de análisis. El botón y el atajo `Ctrl+Enter` / `Cmd+Enter` ejecutan lo mismo; durante una ejecución, deshabilitar una segunda corrida o cancelar explícitamente antes de iniciar otra. Atajo activo solo dentro del panel, sin capturar teclado de la página general. No transformar el texto para devolver automáticamente la última expresión; usar `console.log`/resultado observable explícito.

| Zona | Comportamiento |
| --- | --- |
| Datos (si fixture) | Versión, vista tabular/JSON y estado modificado; restablecer semilla por separado. Los datos utilizados son los de la revisión congelada al iniciar. |
| Editor | CodeMirror JS, selector de archivo si aplica, nombre de perfil, modo script/module y compatibilidad mínima. Mostrar preparación, disponibilidad o error del perfil. Copiar código y restaurar. |
| Resultado | Consola con niveles log/info/warn/error, salida real en orden de recepción, error de análisis/ejecución/rechazo, estado final y duración observada; para DOM acreditado, vista aislada y consola, no HTML insertado en React. |
| Diagnósticos | Nombre, mensaje original, archivo/línea/columna si el motor los ofrece; mapear Blob a path virtual. Diferenciar error sintáctico, excepción, timeout, cancelación, error de host o infraestructura. No inventar posición ni mensaje fijo entre motores. |
| Revisión | `runId`, hash de código y archivos, perfil/versión y hora de ejecución. Si el usuario edita mientras corre, salida etiquetada como revisión anterior; no sustituir el texto editado. |

Estado propuesto: `idle → preparing → ready → running → success/error/cancelled/timeout`; fallo de carga separado (`unavailable`, Reintentar); cambio de contexto invalida `runId`. Preparación cancelable; sin motor cargado para lecturas normales. Para scripts clásicos síncronos, terminar al finalizar el script y drenar el turno de microtareas controlado; no asumir que promesas pendientes arbitrarias han terminado. Para ejemplos asíncronos usar módulos con `await` superior sobre el trabajo esperado o una señal explícita documentada por el adaptador. Si quedan tareas no esperadas, cerrar el Worker y advertir de su cancelación; no esperar indefinidamente un intervalo ni usar un retardo fijo como prueba de finalización. Los ejemplos del event loop que dependan de Script clásico y timers deberán tener contrato de observación específico y verificado. En DOM futuro, la sesión interactiva es distinta: observar eventos hasta Reiniciar/Detener, con límite y recuperación acreditados.

**Sugerencias CodeMirror:** empezar con palabras reservadas y completado local de símbolos basado en el árbol de sintaxis de JavaScript, literales/snippets de `if`, `for`, `function`, `async`, `try` e `import`; agregar lista de APIs por perfil con origen documentado. Probar `con` → `const` y `console`, `libros.ma` → `map` solo si se ha identificado el receptor o se ofrece como sugerencia genérica etiquetada, no como inferencia de tipo garantizada. Variables fuera de alcance no deben presentarse como válidas cuando se ofrezca completado léxico. El editor no es compilador; lint opcional separado de diagnósticos reales. No cargar servidor TypeScript/servicio remoto para completado inicialmente. Validar posición, reemplazo parcial, selección, aceptación por teclado, y ausencia de `document`/`require` como APIs disponibles en el perfil base. La API exacta del paquete CodeMirror y su versión se comprueban contra dependencias del repo en el punto 4; la referencia web respondió 403 durante la consulta.

### Arquitectura propuesta y seguridad

```text
AllDoc (Pages, origen A)
  panel React / catálogo / persistencia de borrador (solo A)
    | mensajes validados, handshake y canal dedicado
    v
  puente de práctica confiable (iframe en origen B sin privilegios)
    | Worker dedicado nuevo, mensajes correlacionados
    v
  ejecución de texto editado (motor nativo o VM QuickJS/WASM)
    | salida acotada; recursos precargados; sin servidor de ejecución
    v
  resultado como datos, nunca HTML del lector en origen A
```

B es un origen estático de práctica separado de A; preferir sitio independiente sin cookies de dominio compartidas ni credenciales. El puente se carga desde una ruta de confianza, por ejemplo `/runtime/javascript/<version>/bridge.html`, con MIME correcto y CSP restrictiva en cabecera. Evaluar `sandbox="allow-scripts"` (origen opaco) y Worker Blob como primera prueba; si no funciona, un puente confiable con origen B explícito puede tener `allow-same-origin` exclusivamente en B separado de A, nunca exponer contenido DOM arbitrario en ese puente. No usar `allow-same-origin` en el iframe que ejecute DOM del usuario. Un Worker de origen B tampoco puede tener datos sensibles, service workers de confianza ni almacenamiento de otros perfiles: comprobar que el contexto no permite escribir o leer estado persistente de otros ejercicios. Si no se logra separación suficiente con el nativo, QuickJS sin puentes peligrosos o práctica local. [R4, R7, R11]

Política propuesta, a validar en navegador real, no copiar literalmente sin conocer orígenes y mecanismo actual:

- A mantiene su CSP actual, amplía `frame-src` solo a B si falta; nunca añade `unsafe-eval` para ejecutar JavaScript del lector. No usa CORS abierto con credenciales.
- B sirve recursos inmutables con hash de contenido (manifest, JS, WASM si aplica, datos), `Content-Type` correcto, `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`, y `frame-ancestors` limitado a A; no confiar en caché para aislar versiones. Los headers de assets se configuran con `_headers` y se comprueban en respuestas desplegadas [R12].
- CSP inicial de puente: `default-src 'none'; script-src 'self' blob:; worker-src blob:; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors <origen-A>`. Ajustar únicamente lo mínimo para carga del bootstrap estático. La política de ejecución debe impedir conexiones y carga de scripts remotos (`fetch`, XHR, WebSocket, import remoto, `importScripts` externo); para Blob Workers comprobar la política heredada. Para Worker con URL normal, CSP en respuesta propia, no asumir herencia. Si la política de puente necesita cargar recursos WASM/JSON, separar fase de preparación confiable y Worker de ejecución con política de red cerrada (precargar y pasar bytes; no dejar `connect-src 'self'` abierto al código editado). `wasm-unsafe-eval` únicamente si se necesita en perfil aislado; nunca `unsafe-eval` global. Una lista de globals borrados no es garantía de seguridad. [R7, R11]
- No permitir lectura de archivos del dispositivo, clipboard, cámaras, micrófono, ubicación, descargas, navegación superior, popups ni formularios externos. En DOM futuro, bloquear también imágenes, fuentes, estilos y navegaciones a red salvo recursos inline/Blob específicamente validados; comprobar navegación del iframe como posible salida de datos. Si no puede impedirse, no habilitar ejecución libre DOM. `SharedArrayBuffer`, subworkers y Service Workers fuera de perfil base; comprobar intentos de creación y persistencia, no suponer que CSP `worker-src blob:` bloquea por sí sola subworkers Blob. Si el nativo no puede limitar esos recursos razonablemente, preferir QuickJS.
- Protocolo versionado y validado: handshake con `event.source`, origen exacto cuando no sea opaco, token de sesión aleatorio y puerto `MessageChannel` transferido tras handshake. Con origen opaco, `targetOrigin="*"` solo cuando es imprescindible para ese frame concreto, sin secretos y con comprobación de fuente/token; nunca aceptar cualquier mensaje de origen `null`. Mensajes `prepare`, `ready`, `run`, `stdout`, `diagnostic`, `complete`, `cancel`, `host-error`; campos `protocolVersion`, `sessionId`, `runId`, `revision`, tamaño, tipo y payload. El supervisor decide estados terminales, valida límites y descarta mensajes tardíos. Si el Worker nativo puede emitir mensajes arbitrarios por `postMessage`, no darles significado privilegiado: canal reservado del adaptador en cierre de confianza, ignorar mensajes directos, no realizar acciones de host pedidas por el código. En QuickJS los puentes son funciones mínimas sin acceso a objetos host. [R11]
- Salida: serializar valores con límites de profundidad, longitud y número de elementos, considerar ciclos, BigInt, Symbol y Error; evitar invocar getters o `toJSON` arbitrarios fuera del sandbox. Cualquier conversión que ejecute código debe hacerse dentro del límite del Worker. React presenta texto escapado; no `dangerouslySetInnerHTML`, URLs activas ni `eval`. Presupuesto de interfaz: 200 mensajes o 64 KiB de texto, truncar de forma explícita; al superar límite de transmisión/rate, terminar Worker. No confiar en un contador dentro de código no confiable.
- Tiempo límite por supervisor fuera del Worker: 3 s por corrida (revisable), botón Detener llama `terminate`, invalida puerto, libera URLs Blob y cancela tareas pendientes; crear Worker nuevo para recuperación sin borrar borrador. También vigilar inicialización, volumen de mensajes, memoria y bucles. Native Worker no ofrece límite duro de heap portable ni protege de todo OOM; si el ensayo de estrés afecta al sitio, no publicar ese perfil. Para QuickJS: interrupción, heap/pila acotados, liberación de handles y contexto; el supervisor sigue siendo necesario para puentes/WASM.
- Carga diferida: primero contenido estático; import del panel, perfil y recursos bajo demanda. Prefetch solo si lo permite el contrato existente; mantener recursos verificados en memoria mientras panel abierto para rerun offline. Manifest con hash, versión de protocolo y assets coherentes; invalidar al cambiar versión. Nunca transmitir código editado a un servicio de ejecución. Persistencia de borrador solo en A, respetando política de almacenamiento existente; no registrar código en telemetría.

Pruebas negativas obligatorias en origen de ensayo: intento de leer DOM/cookies/storage de A, contactar origen A/B y un tercer origen mediante APIs, importar URL externa, crear subworker/Service Worker, navegar/abrir popup en variante DOM, enviar mensajes falsos/de tamaño excesivo, generar salida masiva, bucle infinito y bucle de microtareas, asignaciones excesivas y recuperación. Usar endpoints señuelo locales y confirmar que no recibieron solicitudes (excepto carga inicial autorizada). Probar que no se afecten SQL/Rust u otro perfil. Ningún caso se declara seguro por mera ausencia de error en una única prueba.

### Interfaz, teclado y accesibilidad

Panel conforme al patrón de AllDoc; al abrir, foco en encabezado/editor según navegación; cerrar devuelve foco al botón de origen cuando exista. `Escape` cierra si no hay diálogo que deba gestionarlo primero; no atrapar foco fuera de panel modal ni interferir con scroll. Estados anunciados mediante región viva moderada, sin anunciar cada línea de salida; texto y control de Detener accesibles. Probar ancho de 360 px, 768 px y escritorio, rotación, teclado virtual, scroll horizontal solo en código, selección y copia, tema claro/oscuro, zoom 200 %, foco visible y mensajes de error. Asegurar que los controles no se oculten al girar el dispositivo y que los borradores sobrevivan. Las pruebas visuales no sustituyen las funcionales.

## 7. Secuencia de entregas y TDD

Cada punto se implementa solo cuando el usuario lo solicite. La tabla define condición roja observable antes de cambiar código y criterio de verde; un bloqueo de entorno se registra aparte, no se cuenta como prueba roja. Los bloques de contenido pueden avanzar con ejecución local aunque la integración no haya superado pruebas. Los nombres de scripts de AllDoc son pendientes de inspección del repo: usar los scripts reales, no inventar que `npm test` ya existe. En cada punto registrar `git rev-parse HEAD`, versiones, comando exacto, salida, fallos/omisiones y alcance en `verification/javascript-point-<n>.md`.

| Punto | Entregable y alcance | Dependencias | Prueba roja (antes) | Criterio de cierre y evidencia |
| --- | --- | --- | --- | --- |
| 1 | Inventario, árbol, claves, perfiles propuestos, contrato y ficha Definición/const en `specs/javascript.md` | Guía, fuentes, repo | El catálogo no devuelve ruta `variables/const`, o falta campo/resultado en fixture inválido | Parser real acepta muestra y rechaza fixture inválido; primer hijo Definición, claves únicas, ruta directa, búsqueda alias y ejemplo visible. Registrar rutas y scripts. |
| 2 | Bloque A: 7 grupos; ejemplos básicos locales | 1 | Faltan grupos/fichas o un caso de tipos/flujo no tiene resultado | Todas las fichas A generadas; resultados deterministas, `const`, coerción, scope, recursión y diagnósticos ejecutados localmente; navegación/favoritos/recientes. |
| 3 | Spike Worker nativo de §5, sin conectar producción | 1 | Editar código no altera salida real; timeout no termina; red no está bloqueada | Matriz de motores/navegadores, 5→6, SyntaxError, TypeError, recuperación, rerun offline, pruebas negativas y mediciones; decisión go/no-go. |
| 3b | Spike QuickJS si el 3 falla o cuotas requieren VM | 3 | No hay límite de CPU/heap ni ejecución WASM editada con red bloqueada | Fijar paquete y variante, verificar licencia, ejecutar/editar/error/interrupt/heap/offline y jobs; matriz de diferencias nativo vs VM. Si ninguno pasa, mantener local. |
| 4 | Integración panel, perfil base, borradores y resultado | 1, 2, 3 o 3b aprobado | Probar ejemplo no abre borrador; Ejecutar/atajo difieren o resultado anterior pisa revisión nueva | Lazy load, ejecución real y errores, cancelación/reinicio, sugerencias básicas, persistencia, contexto cruzado, regresión SQL/Rust; build/typecheck y UI. Solo habilitar familias acreditadas. |
| 5 | Bloque B, parte 1: números, cadenas, arrays, objetos, colecciones, iteración | 2 | Falta una ficha o la semilla alterada no cambia el agregado | Validar métodos y mutación/no mutación; fixtures, 7/81000 y casos vacíos; pruebas de soporte por edición. Integrar Datos si 4 está verde. |
| 6 | Bloque B, parte 2: clases, errores, JSON, fechas/Intl, regex | 5 | Falta prototipo/error o pruebas de serialización y zona horaria | Pruebas de clases y errores reales, límites JSON, timezone fija, regex stateful, compatibilidad; ejemplos locales si no pasan en motor. |
| 7 | Bloque C, módulos y asincronismo | 2, 6 | Cambio de dependencia no se refleja, microtarea sale después de tarea o rechazo se pierde | Pruebas locales ESM y Promise; con 4 verde, spike por módulo, loader virtual y async, cancelación, red bloqueada; habilitación selectiva. |
| 8 | Bloque D: navegador, DOM, eventos, formularios, HTTP | 7 | Buscador no filtra o no muestra error 503/red, evento duplica manejador | Proyecto local funcional, prueba DOM por interacción, servidor y casos CORS. Spike iframe separado si se desea; sin prueba de aislamiento/timeout no hay Probar. |
| 9 | Bloque E: almacenamiento, Canvas, Workers | 8 | Reiniciar pierde preferencias locales inesperadamente, Worker no devuelve agregado o vista no cambia | Comandos locales, orígenes/permisos, dibujo y transferencia, cancelación; ampliar perfil solo donde 8 y prueba específica sean verdes. |
| 10 | Bloque F: Node.js | 7 | CLI no lee fixture o suite `node:test` falla en lista vacía | Ejecutar Node 24 fijado, CLI, fs, ESM/CommonJS, servidor loopback, pruebas y paquetes fijados donde apliquen; no activar navegador para API nativa. |
| 11 | Bloque G: funcional, metaprogramación, calidad | 6, 7, 10 para calidad | Composición cambia resultado o muta entrada; falta test de Proxy/datos binarios | Equivalencia, casos de borde, ejemplos algebraicos definidos explícitamente, feature probes para APIs nuevas, comandos de lint/pruebas reales si aplican. |
| 12 | Bloque H: jQuery y ecosistema | 8, 10, 11 | Variante jQuery y nativa no producen misma lista o hay identidad duplicada | Versión y licencia de jQuery fijadas, migración probada, enlaces canónicos de frameworks/TS; sin CDN ni APIs retiradas no señaladas. |
| 13 | Revisión transversal de compatibilidad y despliegue | 1–12 (contenido); perfiles aprobados correspondientes | Ruta profunda falla, manifest/asset desalineado, red abierta o panel rompe otro lenguaje | Validación de todos los ejemplos/acciones, build/typecheck, tests unitarios e integración, e2e y UI responsive, headers reales en preview Pages/Workers, actualización de documentación y matriz de compatibilidad. |

### Matriz mínima de regresión y evidencia

- Editorial: validar sintaxis Markdown, encabezados, campos requeridos, código cercado, resultados, rutas únicas, alias, búsqueda de operadores, recarga directa, menú, favoritos y recientes. Rechazar `exampleId` duplicado y ruta traversal en proyectos virtuales.
- Lenguaje: prueba exacta cuando sea determinista; para NaN usar `Number.isNaN`, para igualdad distinguir `Object.is`, para errores comparar clase/fase y texto no portable solo como evidencia. No afirmar una salida si el motor no la produjo; separar error real del resultado esperado.
- Perfil: capturar versiones y artefactos, editar cada familia, probar diagnósticos, timeout, cancelación, límites de salida, aislamiento, offline tras carga, restauración y borradores. Repetir al actualizar motor, dependencias, CSP o adaptador.
- UI/build: pruebas unitarias del adaptador y parser, integración React, e2e en navegadores acordados, teclado y móvil, compilación TypeScript, build Docusaurus y navegación estática. Probar otras herramientas con la misma infraestructura; errores de red/infraestructura con recuperación. La cobertura debe incluir rutas y contenido publicado, no solo snapshots del árbol.
- Local: Node `node --version`, `node main.js`, `node --check main.js` para script de error de análisis, `node --test` para proyectos. En navegador local, registrar comando de servidor, URL, versión, acción observada y consola. No declarar aprobado el punto solo porque un ejemplo se ejecuta en Node.

## 8. Decisiones pendientes y referencias

### Registro de decisiones

| ID | Propuesta o pregunta abierta | Evidencia requerida | Impacto |
| --- | --- | --- | --- |
| D1 | Aprobar alcance A–H (34 grupos), ES2026 normativo y base ES2015–2024 | Revisión de árbol, catálogo actual, prioridades del usuario | Punto 1; se pueden posponer G/H sin afectar núcleo. |
| D2 | Confirmar esquema editorial, rutas, formato metadata y persistencia del AllDoc existente | `guia-apuntes-herramientas.md`, `practice-sdd.md`, `sql-sdd.md`, `rust-sdd.md`, código real del generador | 1, 4; no disponibles en adjuntos inspeccionados. |
| D3 | Elegir nativo vs QuickJS, confirmar política del puente y Worker | Spike 3/3b con evidencia de aislamiento, consumo, compatibilidad y offline | 4 y ampliaciones; si no pasa, solo local. |
| D4 | Fijar browser matrix y Node 24.x exacto; política de versiones recientes | Versiones de CI y navegadores reales, pruebas de capacidad; documentación de release | 1–13; no anunciar compatibilidad sin prueba. |
| D5 | Loader virtual multiarchivo y finalización asíncrona | Pruebas de import, edición, error y orden de tareas, sin red | 7; single-file y pasos locales pueden avanzar. |
| D6 | DOM interactivo integrado frente a ejecución local | Aislamiento y recuperación incluso con código que bloquea hilo, sin escape de red ni navegación | 8–9, 12; local por defecto. |
| D7 | Dataset propio compartido y reset; formato de almacenamiento existente | Pruebas de semilla, estado, revisión, migración de borrador | 5, 7–11. |
| D8 | Versión de jQuery y dependencias externas, si se habilitan | Referencia oficial, lockfile, licencia, hash y pruebas offline/DOM | 12; no bloquea otros bloques. |
| D9 | Headers exactos, hosting, cache, CSP y límites observados | `practice-runtime-deployment.md`, respuestas de preview reales y pruebas negativas | 3/4/13. |

### Referencias consultadas

**Guía de proyecto y bibliografía adjunta** (los nombres corresponden exactamente a los archivos entregados; ediciones y destinos en §1):

- [S0] `guia-sdd-lenguajes.md`, §§1–8. Estructura, práctica aislada, rutas y TDD.
- [E] Haverbeke, *JavaScript elocuente*, 4.ª ed., 2024. `javascript-elocuente-cuarta-edicion.pdf`, índice PDF pp. 4–12 y capítulos identificados en §1; [edición original](https://eloquentjavascript.net/). Progresión de núcleo, navegador y Node.
- [F] *La guía del profesor Frisby en su mayor parte adecuada para la programación funcional*, traducción española. `la-guia-del-profesor-frisby.pdf`, pp. PDF 2–9, caps. 2–13 y apéndices. Abstracciones funcionales y separación de efectos.
- [CSS] Collell Puig, *CSS3 y Javascript avanzado*, UOC PID_00176160. `css3-javascript-avanzado.pdf`, pp. 3–5, §§4–8. Bibliotecas y Canvas.
- [J] Murphey, D’Onofrio y colaboradores, *Fundamentos de jQuery*, agosto 2013. `jquery-fundamentos.pdf`, índice pp. PDF 2–4, §§0.1–0.12. Orden de biblioteca y migración.
- [A] Cimino, *Asincronismo en JavaScript*, 2023.08.06. `javascript-asincronismo.pdf`, pp. 3–40, especialmente 4–5, 10 y 13; prerrequisitos y modelo de ejecución.
- [U] Collell Puig y Ferry Mestres, *JavaScript*, UOC PID_00254185. `javascript-uoc.pdf`, índice pp. 3–4, §§2–5; correcciones contrastadas en pp. 9–10.
- [I] Eguíluz Pérez, *Introducción a JavaScript*, 2008-06-07. `javascript-introduccion-eguiluz.pdf`, índice pp. 3–4 y §1.7; evolución desde scripts y DOM.
- [G] Gascón González, *JavaScript, ¡Inspírate!*, v1.0.2, 2019-01-11. `javascript-inspirate.pdf`, índice pp. PDF 9–11; orden de práctica y métodos.
- [W] `fuentes-para-hacer-crawl-y-scrap.txt`, 15 URL. MDN y JavaScript.info consultados (véase [R2] y [R13]).

**Referencias oficiales y complementarias de verificación** (consultadas el 2026-11-29; los estándares vivos y documentación de paquetes pueden cambiar; fijar snapshot/versión al implementar):

- [R1] Ecma International: [ECMA-262, historial de ediciones](https://ecma-international.org/publications-and-standards/standards/ecma-262/), [ECMAScript 2026, 17.ª edición](https://262.ecma-international.org/). Norma para tipos, semántica, script/módulo, built-ins y novedades; ECMA-402 citada por la especificación para internacionalización. Consultar sus cláusulas concretas por ficha. [ECMA-402](https://ecma-international.org/publications-and-standards/standards/ecma-402/) queda como referencia adicional a verificar por grupo.
- [R2] MDN: [Guía en español](https://developer.mozilla.org/es/docs/Web/JavaScript/Guide), [Referencia](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference), [panorama del lenguaje](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Language_overview). Sintaxis, objetos estándar y contraste de ejemplos. Consultar tablas de compatibilidad por API al acreditar cada perfil.
- [R3] MDN: [JavaScript modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules), [Using modules on the web](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules/Modules_on_the_web). Diferencias script/ESM, resolución y módulos en navegador/Node.
- [R4] WHATWG: [HTML Standard, Web application APIs](https://html.spec.whatwg.org/multipage/webappapis.html), actualización consultada 27-11-2026. Modelo de tareas, agentes, scripts y event loop del host.
- [R5] WHATWG: [Fetch Standard](https://fetch.spec.whatwg.org/), actualización consultada 20-11-2026. Red, Request/Response, métodos, estados y CORS.
- [R6] Node.js: [Release schedule](https://nodejs.org/en/about/previous-releases), [documentación de la rama 24](https://nodejs.org/docs/latest-v24.x/api/). Selección LTS y APIs propias; parche concreto pendiente de fijar.
- [R7] MDN: [Using Web Workers](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers), [CSP worker-src](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/worker-src). Creación/terminación, host y políticas.
- [R8] Fabrice Bellard: [QuickJS](https://bellard.org/quickjs/), proveedor documenta ES2025 y release 2026-06-04. No confundir esa release con la versión incluida en un wrapper.
- [R9] `quickjs-emscripten`: [README](https://github.com/justjake/quickjs-emscripten), [QuickJSRuntime](https://github.com/justjake/quickjs-emscripten/blob/main/doc/quickjs-emscripten/classes/QuickJSRuntime.md), [MIT](https://github.com/justjake/quickjs-emscripten/blob/main/LICENSE). WASM, jobs, límites, variantes y licencia; versión/artefacto real por fijar.
- [R10] jQuery: [API oficial](https://api.jquery.com/). Validar métodos de la versión elegida, no asumir compatibilidad con el manual de 2013.
- [R11] MDN: [iframe](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe), [sandbox CSP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/sandbox), [postMessage](https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage), [CSP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy). Frontera de origen, protocolo y restricciones de ejecución/red.
- [R12] Cloudflare: [Workers Static Assets headers](https://developers.cloudflare.com/workers/static-assets/headers/), actualización consultada 12-11-2026. Headers, MIME, cache y despliegue estático.
- [R13] [JavaScript.info en español](https://es.javascript.info/). Índice complementario: lenguaje, documentos/eventos/interfaces y artículos avanzados; no fuente normativa.
- [R14] [Referencia CodeMirror](https://codemirror.net/docs/ref/), intento de consulta con respuesta HTTP 403; verificar con versión instalada en el repo antes de especificar imports o API concreta.

**Cola de fuentes de W no consultadas en esta revisión:** You Don’t Know JS ES, JavaScript de Suman Kunwar, Full Stack Open, Clean Code JavaScript ES, DesarrolloWeb, JavaScript Definitivo, tutorial D3, JavaScript Testing Best Practices, CIPFP Batoi, tutorial hispano jQuery, Aprende JavaScript, LenguajeJS y web.dev Learn JavaScript. Conservar las URL originales del TXT para futuras ampliaciones; evaluar licencia, fecha, calidad y pertinencia por grupo. No se les atribuyen afirmaciones en este SDD.

**Documentos de AllDoc mencionados por la guía pero no inspeccionados:** `sql-sdd.md`, `rust-sdd.md`, `verification/rust-point-6.md`, `guia-apuntes-herramientas.md`, `practice-sdd.md`, `practice-runtime-deployment.md`. La arquitectura descrita se basa en [S0], no en una inspección del repositorio. Las decisiones de compatibilidad, parser, seguridad, rutas, CodeMirror y despliegue quedan como criterios de aceptación; no se ha implementado ningún punto del plan.

### Evidencia real obtenida durante la redacción (no equivale a AllDoc)

- Validación estructural del SDD con Python: 8 secciones, 34 grupos, 433 fichas (incluidas definiciones), claves válidas y únicas dentro de cada grupo, prerrequisitos existentes y anteriores en el árbol. No se usó el parser de AllDoc.
- Entorno local de redacción: Node.js `v22.16.0`, V8 `12.4.254.21-node.26`, distinto de la rama objetivo 24. Con `node -e` se ejecutaron independientemente los tres ejemplos `const`: salida `1`, error `TypeError` al reasignar y `SyntaxError` sin inicializador; un nombre inexistente produjo `ReferenceError`. Se verificó el código de salida (0 para éxito, 1 para error).
- Con `node -e` y el JSON de §4 se observaron: libros disponibles L1/L3/L4/L5, stock total `7`, valor `81000`, etiquetas `matemáticas,digital,web` y orden L4/L1/L5/L3/L2. Se compararon programáticamente con los resultados de referencia.
- En directorio temporal se escribieron los dos módulos de §4 y se ejecutó `node main.mjs`: `7`; tras editar `stock: 5` a `stock: 6`: `8`. Sin dependencias externas.
- No se ejecutaron build, parser, integración de AllDoc, perfiles de producción, pruebas de seguridad ni matriz de navegadores. No hay evidencia de rendimiento o tamaño de artefactos; siguen pendientes en el punto 3.

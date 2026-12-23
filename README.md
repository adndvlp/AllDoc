# AllDoc

Biblioteca de fichas para aprender desde cero y consultar ejemplos. Docusaurus, React,
TypeScript y CSS Modules. Solo modo oscuro.

## Añadir una ficha o una tecnología

Empieza en [plantillas/](plantillas/README.md). Puedes añadir un área completa con cuatro archivos Markdown o una ficha con un solo archivo en un grupo de `content/`. Para localizar una carpeta y un orden libre usa `npm run content:list -- pandas/importar-datos` o `npm run content:list -- sql/select`. El generador construye el catálogo, el menú, las palabras de búsqueda, la paginación y los documentos. Para los apoyos visuales y la práctica opcional consulta el [contrato v1](specs/contenido/formato-v1.md).

~~~sh
npm run content:validate
npm run content:generate
npm run content:check
~~~

`validate` y `check` solo leen. `generate` actualiza las salidas que constan en [el manifiesto](src/content/generated/files.json) y comprueba sus huellas. Si detecta un archivo modificado, guarda tus cambios fuera de los generados y aplícalos a la fuente. No hace falta iniciar un servidor para validar ni generar.

Para revisar las fichas sin preparar los motores ejecuta `npm run content:preview -- --solo-lectura` y abre http://127.0.0.1:3000. Para probar el editor usa `npm run content:preview` con el entorno de desarrollo preparado. Cierra la vista con Ctrl+C.

Los [25 cursos de análisis de datos](content/analisis-de-datos) admiten fichas en Markdown. Puedes ver cómo se escribe [una selección en Excel](content/analisis-de-datos/excel/libro-hojas-y-celdas/rangos-y-seleccion.md) o [read_csv de pandas](content/analisis-de-datos/pandas/importar-datos/read-csv.md). SQL y los ocho lenguajes compilados aceptan [ampliaciones con Markdown](specs/contenido/formato-v1.md#ampliar-un-curso-con-fichas-especializadas) y conservan el flujo específico de sus ejemplos originales. Consulta el [estado de la migración](specs/verification/contenido/README.md) y [cómo añadir un bloque o proveedor](specs/contenido/extensiones.md).

Para ver cuántas fichas cumplen ya el contrato desde cero usa `npm run content:audit`. Filtra por tecnología, grupo o ficha con `npm run content:audit -- excel/libro-hojas-y-celdas`. Cada error indica el archivo, la línea y la regla que incumple.

## Ejecutar

Requiere Node.js 22.18 o posterior y acceso al registro de npm.

~~~sh
npm install
npm run prepare:python
npm run prepare:r
npm start
~~~

Abre manualmente http://127.0.0.1:3000, o la dirección que imprima Docusaurus
si utiliza otro puerto. Los comandos start y serve no intentan abrir el navegador
automáticamente, para evitar errores del AppleScript de Chrome en macOS.
La configuración utiliza http://localhost:3000 como URL local; para publicar
más adelante, define SITE_URL.

La práctica SQL ejecuta SQLite WASM en un Worker de otro origen. `npm start`
inicia también el servidor de archivos del runtime en `http://localhost:3001`.
Los datos viven en memoria; los borradores se guardan por separado. pandas
usa Pyodide y Jedi en su propio Worker. R usa WebR 0.6.1 con R 4.6.0 y datos de comercio.
El editor de R descarga el motor al abrir la práctica y carga paquetes adicionales cuando se usan.
`prepare:python` y `prepare:r` descargan y verifican los paquetes antes de compilar.
Para publicar ambos sitios,
consulta [la configuración del runtime](specs/practice-runtime-deployment.md).

## Estructura

~~~text
content/                  # Áreas, tecnologías, grupos y fichas Markdown v1
plantillas/               # Ejemplos para copiar, fuera del catálogo
scripts/content/          # Descubrimiento, validación, publicación y migración
docs/
├── analisis-de-datos/
│   ├── index.mdx
│   ├── excel/
│   │   └── _category_.json
│   ├── power-query/
│   │   └── _category_.json
│   ├── sql/              # Fichas SQL agrupadas por tema
│   ├── pandas/
│   │   ├── _category_.json
│   │   └── dataframe.mdx
│   ├── openpyxl/
│   │   └── _category_.json
│   ├── numpy/
│   │   └── _category_.json
│   ├── scipy/
│   │   └── _category_.json
│   ├── matplotlib/
│   │   └── _category_.json
│   ├── seaborn/
│   │   └── _category_.json
│   ├── sqlalchemy/
│   │   └── _category_.json
│   ├── sqlite3/
│   │   └── _category_.json
│   ├── mysql-connector-python/
│   │   └── _category_.json
│   ├── psycopg/
│   │   └── _category_.json
│   ├── requests/
│   │   └── _category_.json
│   ├── httpx/
│   │   └── _category_.json
│   ├── json/
│   │   └── _category_.json
│   ├── r/
│   │   └── _category_.json
│   ├── power-bi/
│   │   └── _category_.json
│   └── tableau/
│       └── _category_.json
├── desarrollo-web/index.mdx
├── ia/index.mdx
└── lenguajes/
    ├── index.mdx
    └── sql/              # Acceso a las mismas fichas SQL

src/
├── content/             # Áreas, fichas SQL e índice de búsqueda
├── components/          # Fichas y navegación entre áreas
├── css/custom.css       # Tema oscuro y estilos de documentación
├── lib/search.ts        # Búsqueda local, sin servicios externos
├── pages/               # Biblioteca inicial
└── theme/SearchBar/     # Buscador con teclado y carga diferida del índice
~~~

Análisis de datos, Desarrollo web, IA y Lenguajes se eligen desde el encabezado.
El sidebar de cada área muestra solamente sus temas y conceptos.
Análisis de datos se organiza en este orden:

- Excel.
- Power Query.
- SQL.
- Tablas y archivos: Pandas y openpyxl.
- Cálculo científico: NumPy y SciPy.
- Visualización: Matplotlib y Seaborn.
- Conexiones SQL: SQLAlchemy, sqlite3, mysql-connector-python y psycopg.
- Peticiones y formatos: requests, httpx y json.
- R.
- Power BI.
- Tableau.

SQL reúne **153 fichas en 34 grupos**, desde SELECT hasta Transacciones. Las mismas
fichas están en Análisis de datos y Lenguajes. El selector de dialecto muestra
variantes de SQLite, PostgreSQL, MySQL, SQL Server, MariaDB y Oracle SQL.
[SDD de SQL](specs/sql-sdd.md) · [Evidencia de cierre](specs/verification/sql-point-9.md).

Los grupos del catálogo empiezan contraídos. Al abrir una ficha SQL por enlace
directo, el sidebar abre los grupos que contienen esa ficha. pandas reúne 224
fichas nuevas en 33 grupos y conserva el apunte original de DataFrame.
[Temario de pandas](content/analisis-de-datos/pandas).
Pulsar un grupo o una sección despliega o contrae su contenido, sin abrir una página.
Se navega al pulsar un concepto. La agrupación y el orden se definen en
src/content/catalog.ts y sidebars.ts los consume; las carpetas y las rutas de los
apuntes se mantienen.
Desarrollo web e IA tienen su espacio preparado, todavía sin conceptos.

Los iconos se importan individualmente de React Icons (`latest`). Lucide se usa
para la interfaz y los grupos; Simple Icons, Phosphor e Ionicons aportan los logos.
Los SVG de React Icons se incluyen en la compilación y no se solicitan a una API.
La asignación del sidebar está en src/components/TopicIcon/index.tsx.
Power Query, Matplotlib, Seaborn, requests y httpx usan logos de sus fuentes
oficiales o de Devicon; Power BI usa el SVG del repositorio de Microsoft.
openpyxl usa el archivo aportado por el usuario, mostrando el símbolo junto al
nombre del menú. Estos siete archivos se guardan en static/img/topics;
las procedencias y licencias están en SOURCES.md y licenses/ dentro de esa carpeta.
Los SVG se optimizan y los PNG de requests y httpx se reducen a 64 píxeles;
se sirven desde el propio sitio.
Los símbolos oscuros de openpyxl y httpx llevan una base clara para conservar
su legibilidad sobre el fondo negro.
sqlite3, mysql-connector-python y psycopg usan los logos de SQLite, MySQL y
PostgreSQL respectivamente. SQL usa un icono genérico de base de datos.

El selector «Texto» del encabezado cambia el color de los textos destacados,
enlaces, iconos de interfaz y palabras clave del código: Azul, Violeta, Verde,
Ámbar, Cian, Fucsia, Rojo o Blanco. Los colores son vivos y saturados; el azul
es la opción inicial.
El fondo, los paneles y los bloques de código usan siempre negro puro (#000000).
El texto de lectura conserva sus tonos neutros; cadenas, números y comentarios
mantienen los colores de sintaxis Dark+ de VS Code.
La elección se guarda en este navegador y las antiguas paletas se convierten a
su color equivalente. Los colores se definen en src/css/palettes.css.

El encabezado permanece fijo y no hay footer. El contenido y el sidebar ocupan
el espacio restante de la ventana y tienen scroll independiente: cada panel
solo se desplaza cuando su contenido supera la altura disponible. Llegar al
final de un panel no desplaza el otro ni la página completa.

En móvil y tablet de hasta 996 píxeles, un selector de áreas comparte una sola
fila con inicio o menú, búsqueda y color. Los temas se abren en un diálogo con
enlace a inicio; en pantallas más anchas el sidebar permanece visible. El
encabezado crece con el texto y también usa el selector cuando sus áreas no
caben cómodamente. Se respetan las zonas seguras y la altura visible del
navegador. Los selectores se cierran con Esc o al elegir, devolviendo el foco.
Buscador y selectores tienen scroll interno cuando lo necesitan; las consultas
se ajustan al ancho disponible en celulares.

## Pruebas

El desarrollo sigue TDD: primero se escribe una prueba del comportamiento pedido
y se ejecuta sobre la versión actual para comprobar el fallo esperado; después se
implementa el cambio mínimo y se vuelve a ejecutar. La refactorización se realiza
con las pruebas en verde. Para cambios visuales se usan aserciones de comportamiento
y medidas del navegador; actualizar capturas no sustituye esas comprobaciones.

~~~sh
npm test
npm run typecheck
npm run typecheck:tests
~~~

La comprobación nativa adicional del dataset y el ejemplo pandas se ejecuta con
`npm run test:practice-data`. Requiere `python3` con pandas instalado; no instala
paquetes ni forma parte de las dependencias del sitio. Comprueba preparación,
reinicio, columnas, índice, precio numérico y resultado editorial con pandas real.

La suite de Playwright usa Chromium y siete tamaños: celular de 320 y 390 píxeles,
celular horizontal, iPad en vertical y horizontal, laptop y escritorio. Comprueba
navegación, resultados SQL, ausencia de desbordamientos, menús, búsqueda, selección
de color, persistencia, rotación y scroll independiente. Incluye búsqueda compartida,
cargas tardías, reintento, teclado y composición de texto. También comprueba
recientes y favoritos, guardado bloqueado o lleno y sincronización entre dos
pestañas. El catálogo se comprueba en portada y en páginas de área, incluyendo
despliegues independientes y selección de área sin navegar. Las fichas añaden
comprobaciones de compacidad en celular/laptop,
texto al 200%, copia real al portapapeles, resultados accesibles y las ocho paletas;
el encabezado añade vistas normales y ampliadas y el selector móvil de áreas.
Se conservan 102 referencias visuales, incluidas las vistas de DataFrame a tamaño
normal y con texto al 200% en los siete tamaños.

~~~sh
npx playwright install chromium
npm run test:ui:update
npm run test:ui
npm run test:ui:report
~~~

La primera ejecución con `test:ui:update` genera las referencias visuales en
tests/ui/__screenshots__; tras revisarlas, `test:ui` compara contra esas imágenes.
Los resultados JSON se guardan en test-results/results.json; las capturas de errores
y trazas, en test-results/artifacts. La suite compila en .ui-build y levanta su propio
servidor en el puerto 4173, sin usar el servidor de desarrollo del puerto 3000.
Para probar un servidor ya preparado, define PLAYWRIGHT_BASE_URL.

La salida de terminal usa puntos. Una comprobación global detecta si falta Chromium
antes de iniciar las pruebas; si es necesario, ejecuta `npx playwright install chromium`.
En local se detiene tras el primer fallo; el detalle queda en los informes HTML/JSON.

Cada push a `checkpoints` revisa en GitHub las fichas reescritas que cambiaron, en celular
(390×844) y laptop (1280×800): estructura, figuras, ejemplos, texto cortado, errores y la
práctica de cada ejemplo de Excel. Si cambia la presentación, revisa todas las reescritas.
Las capturas quedan en el artefacto `fichas-celular-y-laptop` de
[content-review.yml](.github/workflows/content-review.yml). Para repetirlo en local:

~~~sh
npm run content:visual-scope -- tmp/fichas.json
ALLDOC_FICHAS=tmp/fichas.json npm run test:ui -- tests/ui/content-review.spec.ts --project=celular --project=laptop
~~~

La verificación final ejecuta las pruebas y los tipos, compara la UI contra las
referencias ya revisadas y mide producción frente al baseline del punto 1:

~~~sh
npm run verify:final
~~~

Guarda resultados en `benchmarks/verifications/` y una nueva medición en
`benchmarks/runs/`. No actualiza capturas ni usa el servidor de desarrollo.
`npm run verify:final -- --code-only` valida código y build, dejando explícitamente
pendientes navegador y rendimiento. Procedimiento y límites en
[benchmarks/README.md](benchmarks/README.md).

## Editar un concepto de un curso histórico

Si el curso ya tiene una carpeta en [content/](content/), sigue el [flujo Markdown](plantillas/README.md). Las nuevas áreas y tecnologías se añaden por esa vía. El [adaptador histórico](src/content/legacy/index.ts) mantiene el orden y las ubicaciones de los cursos originales. El [índice común](src/content/indexes.ts) combina sus fichas con el catálogo generado.

Los ejemplos, resultados, recordatorios y notas SQL se editan en los módulos de
[src/content/notes/sql/](src/content/notes/sql/). El índice
[src/content/notes/sql.ts](src/content/notes/sql.ts) reúne los módulos y los vincula
a la metadata por ID global.
[src/content/sql.ts](src/content/sql.ts) conserva la API usada por los MDX.
El temario de pandas se edita en [content/analisis-de-datos/pandas](content/analisis-de-datos/pandas).
Los datos del laboratorio y sus fuentes siguen en [specs/pandas.md](specs/pandas.md).
El ejercicio independiente de [DataFrame](src/content/notes/pandas.ts) conserva su borrador y URL.
Para las nuevas fichas escribe los términos de búsqueda en `busqueda` y ejecuta `npm run content:generate`.
El generador separa los cuerpos por grupo y la portada lee el catálogo.

Las páginas SQL actuales siguen usando
`<SqlConceptCard conceptId="select" />`; también se admite su ID global.
Docusaurus obtiene título, descripción, orden y slug desde la metadata común,
así que esos campos no se repiten en el frontmatter de cada concepto.
`seoDescription` permite conservar una descripción para buscadores diferente
de la definición breve de lectura.

El índice de búsqueda y la navegación utilizan metadata, sin importar los
cuerpos ni las tablas de todas las fichas.

La práctica SQL usa `negocio-relacional@1`, con **13 tablas y 379 filas** sobre
productos, clientes, pedidos, inventario, empleados y otras operaciones de negocio.
El temario de pandas usa `pandas-comercio@1`, con clientes, pedidos, productos,
detalle, leads y dos Series. Su apunte original usa `productos-basico@1` y
conserva sus borradores. Los datos se cargan al preparar cada entorno.
[Guía del dataset relacional](specs/sql/negocio-relacional.md).

La base de práctica está en `src/practice/`: el gestor de sesiones separa
contextos y ejecuciones; `drafts.ts` conserva archivos y revisiones en memoria,
y `indexeddb-drafts.ts` los persiste en la base `alldoc-practice`. Agrupa las
escrituras durante 300 ms y permite `flush()` al cambiar de contexto o desmontar.
Un conflicto entre pestañas deja una copia recuperable; un fallo de guardado
mantiene el texto en memoria. No guarda resultados ni el estado interno del motor.
El control «Practicar SQL/pandas» abre CodeMirror en las fichas compatibles.
Se adapta al espacio del lector: lateral, inferior con separador o modal.
Cada herramienta conserva su código, borradores e historial al cambiar de tamaño
o acento. «Datos» permite inspeccionar las tablas del entorno. Se muestra
encima del editor y la región de resultados aparece debajo después de ejecutar.
Tab sale del editor; Ctrl+Espacio abre sugerencias y las flechas/Inicio permiten
ajustar/restablecer el separador sin arrastrar. Búsqueda y temas suspenden el
modal de práctica y lo reanudan al cerrar, sin apilar ventanas.

«Ejecutar» usa SQLite WASM para SQL y Pyodide para pandas. El autocompletado SQL
sugiere sentencias, tablas y columnas según la consulta y el esquema activo.
pandas combina el análisis de Jedi con sugerencias de columnas. El editor, los
lenguajes y el gestor se descargan al abrir la práctica.
[SDD de práctica](specs/practice-sdd.md).
Para comprobar solo IndexedDB en navegador:

```sh
npm run test:ui -- tests/ui/practice-storage.spec.ts --project=celular --project=laptop
```

`npm run test:ui:practice` ejecuta los recorridos del panel en los siete tamaños;
acepta los argumentos habituales de Playwright, como `-- --project=celular`.

La página SELECT incluye el formato mínimo de referencia. SELECT y FROM se
explican juntos: una variante muestra todas las columnas y otra, varias columnas
concretas. Los ejemplos usan la tabla productos, con nombre, categoría y precio.

La portada tiene un campo de búsqueda. Acepta términos como «filtrar», «cómo
filtrar» o «qué es SELECT», sin distinguir acentos o mayúsculas. El campo y el
diálogo del encabezado comparten consulta, resultados y caché. El índice se
descarga al enfocar el campo o abrir el diálogo, una sola vez; un fallo permite
reintentar. Se muestran diez resultados por lote.

Ctrl K o ⌘ K abre el diálogo. Las flechas recorren resultados, Enter abre el
primero o el enlace enfocado y Esc cierra el diálogo conservando lo escrito.
Elegir un resultado limpia la consulta. Limpiar el campo recupera el contenido
de portada que permanecía oculto mientras se buscaba. La búsqueda no guarda
consultas ni envía datos a un servicio externo.

## Catálogo en portada y páginas de área

Debajo del buscador y los accesos personales aparece el catálogo del área activa,
con el mismo orden, grupos y logos del sidebar. Las filas se despliegan mediante
`details`/`summary` nativos. Abrir SQL muestra sus grupos y pulsar un concepto
abre la ficha. Las herramientas vacías muestran «Sin apuntes todavía».
El catálogo usa el scroll de la página, sin crear otro panel desplazable.

En portada, las áreas del encabezado son botones de selección: cambian el catálogo
y conservan `/`, la consulta y los accesos personales. Cambiar de área contrae sus
categorías. La elección no se guarda y al volver a la portada comienza Análisis de
datos. Buscar y limpiar recupera el catálogo con sus despliegues previos.

En las fichas, los controles de área siguen siendo enlaces a sus páginas. Esas
páginas usan el mismo componente de catálogo, con despliegues independientes del
sidebar. Desarrollo web e IA permanecen vacías, sin contenido inventado. La metadata
está en `src/content/catalog.ts` y la presentación en `src/components/Catalog`.

## Recientes y favoritos

Al abrir una ficha se registra una visita, también desde una URL directa o el
historial del navegador. Los recientes conservan veinte conceptos sin duplicados;
revisitar mueve el concepto al principio. Abrir categorías no registra visitas.
La estrella junto al título guarda o quita un favorito sin mover el contenido.

La portada muestra hasta seis elementos por colección, con una acción para
desplegar el resto. Los favoritos conservan el orden de guardado y sus botones de
quitar mantienen el foco dentro de la sección; al vaciarla vuelve al buscador.
Al escribir se ocultan las colecciones, sin interferir con los resultados.
El diálogo vacío sugiere primero los recientes y después el resto del catálogo,
sin duplicados. Una consulta mantiene su ranking habitual.

Se guardan en `alldoc-recents-v1` y `alldoc-favorites-v1`, con `version: 1` e IDs
globales de la metadata; la paleta usa su clave independiente. Se validan datos,
fechas e IDs antes de usarlos. La inicialización no escribe ni borra colecciones.
Los cambios de otras pestañas actualizan únicamente su colección. Si el guardado
falla, la biblioteca continúa en memoria y muestra «Guardado en esta sesión».
No se añade ningún servicio externo ni dependencia para estas colecciones.

## Referencia de rendimiento y capturas

Para registrar el estado actual antes de implementar el rediseño del
[SDD](specs/alldoc-sdd.md):

~~~sh
npm run baseline
~~~

Compila producción en un directorio aislado, registra tamaños JS/CSS y capturas
en los siete tamaños, y mide las interacciones actuales en laptop y celular
emulado. Guarda las condiciones y la evidencia en una carpeta nueva de
benchmarks/runs/. Una ejecución parcial indica exactamente qué falta.
El procedimiento y las limitaciones de cada métrica están en
[benchmarks/README.md](benchmarks/README.md).

## Versiones latest

Las dependencias iniciales apuntan a la etiqueta latest de npm, no a betas ni
canaries. La instalación genera package-lock.json con las versiones resueltas.
Conserva ese archivo para reproducir la instalación con npm ci.

Para consultar e instalar otra vez las últimas versiones estables de todo el
stack y comprobar que siguen funcionando juntas:

~~~sh
npm run update:stack
~~~

Ese comando actualiza las dependencias directas a latest, guarda sus versiones
exactas y ejecuta tipos, pruebas y compilación. Si npm detecta incompatibilidades
entre paquetes, se detiene; no usa --force ni --legacy-peer-deps.

## Verificar

~~~sh
npm run typecheck
npm test
npm run build
~~~

Las pruebas verifican la búsqueda y ejecutan los ejemplos contra SQLite para
comprobar que los resultados enseñados son correctos.

La compilación produce el sitio estático en build/. Esta primera estructura
está pensada para revisión local; no incluye configuración de despliegue.

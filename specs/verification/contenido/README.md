# AllDoc · Verificación de la autoría en Markdown

17 de diciembre de 2026 · Node 26.13.1 · npm 11.20.0 · macOS · Base anterior `327e95d`

Para crear una ficha empieza por [las plantillas](../../../plantillas/README.md). Para cambiar el lector o el editor usa [la guía de extensiones](../../contenido/extensiones.md). En este registro se pueden comprobar el alcance del [SDD](../../contenido-sdd.md), las excepciones y los pasos para reproducir las pruebas.

## Qué se puede editar

- Las 34 tecnologías originales admiten **una ficha adicional con un solo Markdown**. Un grupo nuevo requiere `_group.md` y `definicion.md`. Para una tecnología se añade `_technology.md` y para un área se añade `_area.md`.
- [25 cursos](F4.md) tienen su fuente en [content/analisis-de-datos](../../../content/analisis-de-datos). La conversión abarcó 776 grupos, 4.797 fichas y 4.824 ejemplos. Los recursos comunes y las fuentes de cada curso se conservan en `specs/`. El ejercicio independiente `pandas/dataframe` mantiene su identidad y su espacio de práctica.
- SQL y los ocho lenguajes compilados conservan las fuentes de sus ejemplos especializados. En SQL las ampliaciones tienen ambas ubicaciones y pueden usar SQLite. En los lenguajes compilados las ampliaciones son de lectura. El [registro por familia](F4.md) indica qué falta para convertir las recetas originales.
- Para una tecnología nueva se puede elegir `practica: python-basico`, `practica: sqlite-negocio` u omitir la práctica. Los cursos convertidos que tienen laboratorio lo heredan. Un motor o una representación inédita requieren implementar su contrato una vez.
- El cambio pedagógico se limitó a tres pilotos. Se probaron las cifras, la legibilidad técnica y la interacción. Queda pendiente observar a principiantes siguiendo los ejemplos y revisar el resto del temario.

## Registros por entrega

| Entrega | Evidencia |
| --- | --- |
| A · Protección de lo publicado | [Inventario](A1.md) y [adiciones compatibles](A2.md) |
| B · Contratos | [Árbol](B1.md), [Markdown](B2.md) y [referencias](B3.md) |
| C · Publicación | [Generación](C1.md), [catálogo](C2.md), [lectura](C3.md) y [autoría completa](C4.md) |
| D · Apoyos visuales | [Hojas](D1.md), [barras](D2.md), [Excel](D3.md) y [Power BI y Tableau](D4.md) |
| E · Práctica opcional | [Registro](E1.md), [inicio](E2a.md), [superficie](E2b.md), [ejecución](E2c.md), [reutilización](E3.md) y [siete motores](E4.md) |
| F · Migración progresiva | [Grupo](F1.md), [curso](F2.md) y [25 registros de traspaso y pendientes](F4.md) |
| G · Fichas desde cero | [Contrato](G1.md), [ruta](G2.md), [maquetas](G3.md), [auditoría](G4.md), [modelo](G5.md), [primer grupo](G6.md), [cursos especializados](G7.md), [grupos de Excel](G8-excel.md), [cierre de Excel](G8-excel-cierre.md) y [grupos de Google Sheets](G8-google-sheets.md) |

Las capturas de [Excel](capturas/excel.png), [Power BI](capturas/powerbi.png) y [Tableau](capturas/tableau.png) corresponden a los ejemplos renderizados. En Excel se comprueba la selección de ocho celdas. En Power BI y Tableau el cálculo independiente usa los archivos del laboratorio y distingue las ventas completadas de la suma de todos los estados. Las [preguntas de comprensión](../../contenido/04-visuales.md#revisión-didáctica-separada) sirven para la próxima revisión.

## Comprobaciones comunes

El inventario histórico [protege las identidades](../../../tests/fixtures/content/protegidos.json) y [su orden relativo](../../../tests/fixtures/content/orden.json). La base conserva 4 áreas, 34 tecnologías, 6.848 fichas, 7.001 rutas de ficha y 19 perfiles activos. Los 153 documentos extra corresponden a la segunda ubicación de SQL.

```sh
npm run content:validate
npm run content:generate
npm run content:generate
npm run content:check
node --experimental-strip-types scripts/content/inventory.mjs
npm run typecheck
npm run typecheck:tests
npm test
npm run test:rust:wasi
npm run build
```

La compilación de producción creó 7.117 páginas HTML. Para cada entrada del inventario se comprobó el HTML publicado en `build/`. Las 7.001 rutas de ficha tenían título de nivel uno y artículo.

Las dos generaciones consecutivas dejaron los archivos iguales. Se verificaron 5.669 salidas y pasaron ambos controles de tipos. Con las dependencias instaladas desde el archivo de bloqueo, `npm ci --offline --no-audit --no-fund` y `content:check` también funcionaron en una copia limpia. La instalación sin conexión requiere disponer de la caché de npm.

La última ejecución de `npm test` registró 903 pruebas. Pasaron 898, ninguna falló y cinco se omitieron por requisitos del entorno. Dos ejercicios de C requieren `threads.h`, uno requiere un Clang con `wasm-ld` y dos pruebas requieren Windows con MSVC. Rust WASI reprodujo las 131 coincidencias del manifiesto de 139 candidatos. Los ocho casos restantes conservan su indicación de ejecución local.

## Prueba de alta desde cero

Prepara una **copia desechable** con las dependencias instaladas y los recursos de práctica de la [guía del proyecto](../../../README.md). Desde el proyecto original indica su ruta en `ENSAYO`. El asistente de prueba rechaza la raíz del proyecto que lo ejecuta. Las plantillas de uso diario no requieren este paso.

```sh
ENSAYO=/ruta/a/una/copia-de-AllDoc
node --experimental-strip-types scripts/content/fixture.mjs "$ENSAYO" --practice --courses --extensions
cd "$ENSAYO"
npm run content:generate
npm run content:check
node --experimental-strip-types scripts/content/inventory.mjs
ALLDOC_CONTENT_FIXTURE=1 ALLDOC_COURSE_FIXTURE=1 ALLDOC_EXTENSIONS_FIXTURE=1 \
  npx playwright test tests/ui/content-authoring.spec.ts tests/ui/content-practice.spec.ts \
  tests/ui/content-courses.spec.ts tests/ui/content-extensions.spec.ts --project=celular --project=laptop
```

La muestra contiene un área, tres tecnologías y 21 fichas adicionales en total. Comprueba el alta de Matemáticas, dos perfiles independientes de Python, una tercera tecnología con SQLite, fichas simples en siete cursos convertidos y ampliaciones de los nueve cursos especializados. El resultado esperado son 6.869 fichas, 7.023 rutas, 22 perfiles y 5.711 salidas del generador. Las ampliaciones válidas se prueban junto al material histórico. Se mantienen las comprobaciones específicas del número de recetas de cada lenguaje y de las variantes de SQL.

Los 26 casos de la muestra pasaron en Chromium con los proyectos celular y laptop. En la última comprobación de generación también se mantuvieron los 12 ejemplos de inicio de Python y R. La prueba de cambio de plantilla conserva los ejemplos de JSON, R y HTTPX y detecta la pérdida de una clave o de la marca `probar`.

## Resultados de navegador

| Recorrido | Resultado observado |
| --- | --- |
| SQL, Python y panel en Chromium | 125 aprobados. La prueba del separador de paneles se omite en celular y se comprueba en laptop. Incluye los archivos de `test:ui:sql:regression`. |
| Ocho lenguajes, Excel y Google Sheets en Chromium | 154 aprobados en la primera pasada. Se corrigieron 14 casos ambiguos de ASM y ARM que confundían rótulos con texto del código. Los 40 casos de ambos temarios pasaron al repetirlos. |
| Lectura de la portada y de 25 cursos, transición y pilotos | 54 aprobados en laptop. Se comprobó la lectura con el editor sin iniciar y una vuelta atrás en los 25 cursos. |
| Modo de lectura local | Una prueba de Chromium comprobó Excel y SELECT, la interacción tras la carga y la ausencia de controles, solicitudes a motores y peticiones al puerto 3001. |
| Firefox y WebKit | Las 12 comprobaciones de `npm run test:browser:smoke` pasaron en escritorio. Cubren SQL, pandas, R, Excel, Google Sheets y Rust. |

Para repetir la prueba del modo de lectura con Chromium instalado ejecuta lo siguiente. Playwright inicia el sitio en el puerto 3000 y lo cierra al terminar.

```sh
PLAYWRIGHT_CONTENT_PREVIEW=1 npx playwright test tests/ui/content-load.spec.ts --project=laptop --grep "vista previa de lectura"
```

El registro corresponde a pruebas locales. Las matrices completas de plataformas, las configuraciones experimentales y un despliegue remoto quedan fuera de estas comprobaciones. Las capturas de referencia de SQL y pandas que se actualizaron se contrastaron con la presentación de los cursos antes de la migración.

## Lectura bajo demanda

```sh
ALLDOC_CONTENT_METRICS=1 npx playwright test tests/ui/content-load.spec.ts --project=laptop
npx playwright test tests/ui/content-visuals.spec.ts --project=celular-pequeno --project=celular --project=laptop
```

Chromium, proyecto laptop, compilación optimizada y contexto nuevo por página. Son bytes de JavaScript **descomprimidos** según `PerformanceResourceTiming.decodedBodySize`. El total incluye las dependencias comunes de cada documento. No equivale al peso de la transferencia comprimida ni al tiempo hasta poder interactuar.

| Página | Base anterior | Después |
| --- | ---: | ---: |
| Portada | 7.328.403 | 7.205.588 |
| Excel | 14.932.607 | 14.806.547 |
| Google Sheets | 14.927.765 | 14.807.435 |
| Power BI | 15.057.048 | 14.815.038 |
| Tableau | 15.018.961 | 14.814.891 |

La portada cargó siete archivos de JavaScript y ningún grupo. En cada curso convertido se abrió una ficha y se observó solo su grupo. Power BI y Tableau cargaban antes el curso entero. El ejercicio independiente de pandas se separó del grupo inicial. No se observaron descargas del entorno de ejecución, del editor o de libros de práctica durante estas lecturas.

## Revisión de los ejemplos

`npm run content:review` detectó 957 de 4.797 fichas con algún ejemplo sin código, tabla ni bloque de apoyo antes del resultado. El primer recuento incluye 235 de Alteryx, 163 de Tableau, 157 de Power BI y 115 de Excel. Esta señal permite elegir el siguiente ejercicio para revisar. Determinar si la explicación se entiende requiere leerla o probarla con un principiante.

```sh
npm run content:review -- excel
npm run content:review -- excel/libro-hojas-y-celdas
```

En el segundo caso aparecieron cinco de seis fichas. La selección de Excel ya tiene un apoyo. El informe identifica el archivo y la clave de los demás ejemplos. Los cursos especializados solo entran en este informe por sus ampliaciones en Markdown.

## Reversión

Para deshacer una incorporación reciente, restaura los Markdown de esa incorporación y regenera. Si alguna salida administrada fue editada por otra vía, conserva una copia de ese cambio y resuelve el conflicto antes de regenerar. El generador comprueba las huellas de los archivos antes de sustituirlos.

Para comprobar el estado anterior de un curso convertido usa su registro [F3](F4.md). Por ejemplo, esta consulta coteja los datos de Excel con la huella publicada en [F3 de Excel](F3-excel.md). El ensayo vuelve a convertir la fuente anterior en `tmp/content-migration/`.

```sh
gzip -dc specs/archivo/excel.md.gz | shasum -a 256
node --experimental-strip-types scripts/content/migrate.mjs --tool excel --dry-run
```

Para volver al lector anterior de una tecnología, trabaja en una copia aislada y guarda primero los cambios editoriales posteriores al traspaso.

1. Recupera el estado anterior al cambio de fuente de ese curso con su analizador, su registro en el catálogo, su preparación de páginas y sus recursos. Los archivos comprimidos guardan la fuente completa en el momento de la conversión. En los pilotos ya incluyen los apoyos visuales. El commit de base por sí solo precede a esos apoyos.
2. Si reconstruyes la reversión por curso, saca su carpeta de `content/` del descubrimiento y retira la entrada de `activeCourses` en `scripts/content/courses.mjs`. Recupera las asociaciones anteriores de catálogo, búsqueda, rutas y práctica. Descomprime la fuente en la copia de ensayo y revisa sus diferencias con los recursos actuales. Conserva una sola fuente editable.
3. Regenera las salidas administradas, prepara el curso con su generador anterior y verifica el inventario, las pruebas de la tecnología y la compilación. La opción `--transfer` se usó en la adopción inicial. Para editar una ficha basta con el flujo normal de generación.
4. Comprueba la compilación en el mismo origen y con el estado guardado del navegador. Si faltan rutas o borradores, vuelve al estado previo al ensayo antes de considerar el cambio.

En el ensayo se usó una compilación anterior al traspaso, la nueva y otra vez la anterior. En cada fase se ejecutó la siguiente prueba con `ALLDOC_MIGRATION_PASS` igual a `before`, `after` o `rollback` respectivamente. Se conservaron los archivos de `tmp/transition-profile/` entre fases. Los 25 cursos pasaron la ida y la vuelta en Chromium. Los casos con editor comprueban además el borrador guardado. El ensayo acredita el cambio de compilación en el mismo origen. No se publicó ninguna versión.

```sh
ALLDOC_MIGRATION_PASS=before npx playwright test tests/ui/content-transition.spec.ts \
  tests/ui/content-course-transition.spec.ts tests/ui/content-data-transition.spec.ts --project=laptop
```

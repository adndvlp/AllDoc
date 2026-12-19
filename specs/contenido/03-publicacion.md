# C · Publicar un curso sin programación manual

[Índice](../contenido-sdd.md) · Requiere A2 y B3 · Usar la [muestra de cuatro archivos](formato-v1.md) solo en pruebas. La primera integración admite lectura sin editor.

**Decisión de C.** Conservar el generador previo al build y los MDX que Docusaurus ya sabe leer. Solo Node explora el sistema de archivos. El navegador recibe índices y módulos estáticos. Una tecnología v1 que reutiliza capacidades existentes solo requiere cambios de autor en `content/`.

## C1 · Generar salidas deterministas

**Prueba inicial.** Generar dos veces la misma muestra bajo un directorio temporal. Comparar rutas y bytes. Introducir un error y comprobar que permanecen intactas las salidas anteriores. Dejar un MDX manual en la ruta de destino y exigir rechazo.

**Cambio.** Crear `scripts/content/generate.mjs`. Separar `plan(tree, legacy, definitions)`, que devuelve los archivos esperados en memoria, de `apply(plan, outputRoot)`, que los escribe. El lector recibe `sourceRoot`. Conservar en Git las salidas generadas para que una instalación limpia pueda importar el catálogo. Un solo plan alimenta la generación y la comprobación.

| Salida de v1 | Contenido |
| --- | --- |
| `src/content/generated/catalog.ts` | Áreas, tecnologías, grupos y metadatos de fichas. Sin cuerpos, datos ni motores |
| `src/content/generated/keywords.ts` | Palabras clave para la carga diferida de búsqueda |
| `src/content/generated/block-views.ts` | Desde C3, importaciones de las vistas registradas. Solo las importa el lector de fichas |
| `src/content/generated/practice.ts` | Desde E1, vínculos ligeros de tecnología con configuración. Ningún cuerpo, editor ni motor |
| `src/content/notes/v1/<area>/<tecnologia>/<grupo>.ts` | Cuerpos de un grupo serializados como datos |
| `docs/<area>/index.mdx` | Página de área con `AreaOverview` para áreas nuevas |
| `docs/<docId>.mdx` | Plantilla fija que importa el módulo del grupo y selecciona la ficha por ID canónico |
| `src/content/generated/files.json` | `version: 1` y lista `files` de objetos `{path, sha256}`, sin incluir el manifiesto mismo |

1. Ordenar las rutas relativas con `/` por comparación ordinal. Usar UTF-8, LF, salto final y serialización estable de claves. Conservar el orden de listas y el contenido exacto de los ejemplos. Excluir fechas y rutas locales. Emitir índices aunque estén vacíos. Las plantillas llevan solo identificadores validados e importaciones de confianza. Serializar el texto de autor como datos.
2. Antes de escribir comprobar **todo** el plan. Rechazar rutas fuera de las raíces administradas, duplicadas, ocupadas por archivos ajenos o con huella distinta de la última generación. Una salida administrada ausente se puede reconstruir. Una baja requiere coincidencia de ruta y huella. Las rutas protegidas solo se transfieren con [F3](06-migracion.md#f3--activar-una-tecnología-y-ensayar-la-vuelta-atrás).
3. Preparar cambios y copias de recuperación en `tmp/` dentro del destino. Registrar lo que se va a sustituir, renombrar archivos uno por uno, escribir el manifiesto al final y marcar completada la operación. Ante fallo restaurar en orden inverso. Si el proceso se interrumpe, la próxima generación recupera primero la operación incompleta. `content:check` solo informa de ella. No asumir que múltiples renombrados forman una operación atómica.

**Cierre.** `node --experimental-strip-types --test tests/content-generate.test.mjs` cubre idempotencia, error de validación, interrupción de escritura, colisión, baja controlada y archivo ajeno. Seguir usando salidas temporales hasta C3.

## C2 · Unificar los metadatos

**Prueba inicial.** Mezclar la muestra y las definiciones actuales en memoria. La nueva área debe aparecer y tener grupos sin añadir un import por herramienta. Repetir con Aritmética dentro de `desarrollo-web`. Comprobar el grupo y la paginación de una segunda ficha.

**Caso de regresión reproducido.** Usar `matematicas/sql/dobles/definicion` como ficha de prueba en un grupo. En `327e95d` [sidebarItem](../../src/lib/catalog-sidebar.ts) detecta SQL solo por `node.id` y devuelve `id: null` aunque búsqueda sí resuelve la URL. Exigir en el menú el `docId` completo. No atribuirle dialectos, el icono ni el perfil del SQL histórico.

**Cambio.** Incorporar los índices vacíos de C1. Crear `src/content/compose.ts` con una función pura `composeCatalog(legacy, v1)`. Importar ambos conjuntos de datos en un punto único, `src/content/indexes.ts`. La función no importa a sus consumidores. [catalog.ts](../../src/content/catalog.ts) y [concepts.ts](../../src/content/concepts.ts) conservan sus exportaciones sobre el resultado común. Inyectar los grupos en `buildCatalog` por `toolKey`. El adaptador de B3 conserva las excepciones históricas, incluyendo el DataFrame de pandas.

| Identidad | Regla de resolución |
| --- | --- |
| Tecnología | `toolKey = areaOrigen/tecnologia`. Una ubicación secundaria declara el origen. Dos áreas con la misma clave local siguen siendo independientes por defecto |
| Ficha | `id = toolKey/grupo/archivo` sin extensión para v1. Un registro en `byId`, un resultado de búsqueda y una clave de favorito. El título y el orden se pueden editar sin cambiar el ID |
| Página | `{id, areaId, docId, path}`. Para v1, `docId = id` y `path = /apuntes/<id>`. Construir índices únicos `byDocId` y `byPath`. Rechazar colisiones con páginas de área y alias |
| Ubicación | `(areaId, id)` resuelve una página en esa área o un enlace a la canónica. SQL tiene dos páginas por ficha, R tiene una página y un enlace. Un enlace carece de MDX propio |
| Vecinos | Calcular anterior y siguiente dentro del `toolKey` por orden de grupo y ficha. Resolver el destino en el área de lectura. Conservar los valores explícitos de paginación histórica |

Mover o renombrar un archivo publicado cambia su identidad derivada. Tratarlo como migración explícita con el mapa de F1. Para cambiar el texto visible basta con editar `titulo`. Usar el índice común también en [Catalog](../../src/components/Catalog/index.tsx), [Navbar](../../src/theme/Navbar/Content/index.tsx) y los accesos directos. Solo el adaptador histórico interpreta las ubicaciones SQL. La URL canónica no incorpora consulta ni fragmento.

**Contrato de consulta.** Los mapas quedan privados en `compose.ts`. Conservar las funciones existentes como delegados de estas operaciones. Un ID inexistente devuelve `undefined`. Una ubicación que carece de página propia utiliza el enlace canónico. Un elemento del menú que anuncie un documento sin `docId` impide publicar.

```ts
import type {ConceptMeta} from './concepts.ts'
import type {CatalogArea} from './catalog.ts'

type Page = Readonly<{id: string, areaId: string, docId: string, path: string}>
type Target = {kind: 'doc', page: Page} | {kind: 'link', href: string}
export type ContentIndex = Readonly<{
  catalog: readonly CatalogArea[]
  concepts: readonly ConceptMeta[]
  byId: (id: string) => ConceptMeta | undefined
  byDocId: (docId: string) => Page | undefined
  byPath: (path: string) => Page | undefined
  target: (areaId: string, id: string) => Target | undefined
  neighbors: (page: Page) => {previous?: Target, next?: Target}
}>
```

Para Docusaurus, `pagination_prev` y `pagination_next` reciben el `docId` de la página resuelta o `null` en los extremos. Si el destino del menú es un enlace, resolver primero su página canónica mediante `byPath`. La búsqueda usa el ID canónico y nunca las ubicaciones como entradas extra.

- [areas.ts](../../src/content/areas.ts) deriva `AreaId` de las claves históricas y de las exportadas por el generador. Para áreas históricas conservar `sidebarId` y numeración. Para nuevas usar `sidebarId = areaId` y numerar desde 05 en orden de autor. Reservar 10, 20, 30 y 40 como órdenes históricos. Para ítems históricos de cada menú usar incrementos de diez. Informar de empates entre hermanos.
- [concepts.ts](../../src/content/concepts.ts) incorpora el arreglo generado, conserva metadatos históricos y deriva el orden lineal por grupo y ficha. [search-keywords.ts](../../src/content/search-keywords.ts) integra el diccionario nuevo en una operación. [search-index.ts](../../src/content/search-index.ts) mantiene una entrada por ID.
- [Menú](../../src/lib/catalog-sidebar.ts) y [frontmatter](../../src/lib/concept-front-matter.ts) reciben el catálogo compuesto. Para áreas existentes vacías, resolver `displayed_sidebar` desde la disponibilidad de temas en tiempo de compilación. Cubrir el `null` actual de IA y Desarrollo web. Conservar grupos contenedores como «Hojas de cálculo» y las ubicaciones de SQL y R.
- Resolver iconos por clave con alternativa genérica. Conservar las asociaciones históricas por origen. Aplicar opciones específicas de búsqueda, apertura del menú y presentación por datos del adaptador, sin comparar el nombre local de la tecnología.

**Cierre.** `node --experimental-strip-types --test tests/content-catalog.test.mjs tests/catalog.test.ts tests/search.test.ts tests/personal-library.test.ts`. Probar también `analisis-de-datos/sql/between`, cuyo `docId` termina en `between/definicion`, y la navegación entre ambas áreas. Con el arreglo nuevo vacío, el inventario de A1 se conserva.

## C3 · Mostrar una ficha de lectura

**Prueba inicial.** Una ficha con explicación, tabla de dos filas y resultado debe mostrar la tabla antes de desplegar el resultado. Un fragmento de HTML como código se ve literalmente. Una ficha sin práctica no monta el panel ni descarga un motor.

**Cambio.** Crear `src/components/ContentNote/` para v1. Reutilizar presentación y estilos comunes de [ConceptNote](../../src/components/ConceptNote/index.tsx), dejando su entrada histórica operativa. Ambos delegan los bloques a `src/components/ContentBlock/`.

**Registro por carpeta.** Cada tipo tiene un directorio de código `src/content/blocks/<tipo>/`. El nombre del directorio determina la clave. Solo el equipo que incorpora una representación nueva necesita escribir estas dos piezas.

| Archivo | Contrato |
| --- | --- |
| `validate.ts` | Exporta `validate(raw, context)`. Recibe datos, posición de origen y acceso a los recursos registrados. Devuelve los datos serializables del bloque o un diagnóstico de B3. Sin dependencias de navegador |
| `View.tsx` | Exportación predeterminada de React con prop `datos` del tipo devuelto por el validador. Permite generar el HTML inicial sin sesión ni acceso al DOM |

Node recorre esos directorios en orden estable e importa únicamente los validadores. Desde C3 verifica que cada uno tenga vista y genera `block-views.ts` con importaciones estáticas y un mapa por clave. Comprobar la correspondencia de tipos con `tsc`. La ficha solo invoca el componente asociado a `bloque.tipo`. Una clave desconocida debe fallar en validación. Ningún valor del Markdown forma una ruta de importación. Si una vista necesita interacción pesada, carga esa mejora al solicitarla y conserva la lectura inicial.

| Parte | Comportamiento |
| --- | --- |
| Título, objetivo y explicación | Un único encabezado principal, explicación visible y enlaces de prerrequisitos |
| Ejemplo | Contenido en orden de autor, texto legible y tabla accesible con encabezados |
| Resultado | Desplegable por ejemplo con etiqueta «Ver resultado esperado». Solo se identifica como ejecutado un resultado real del panel |
| Recordatorio, error, ejercicio | Recordatorio visible. Bloques opcionales ausentes no dejan espacios vacíos |

En [docusaurus.config.ts](../../docusaurus.config.ts) modificar `noteBodyChunks`. Para `notes/v1` usar `notes-v1.<area>.<tecnologia>.<grupo>`. El punto separa segmentos que ya admiten guiones. Mantener intacta la rama histórica. Solo la página importa su grupo. Portada y búsqueda no importan cuerpos, vistas de bloques ni filas.

**Cierre.** En `tests/content-blocks.test.mjs` registrar un tipo de prueba añadiendo solo su carpeta. Comprobar error al quitar la vista. En una copia aislada compilar dos grupos con el mismo nombre local en tecnologías distintas. Verificar que tienen paquetes separados, que la portada no los importa y que el contenido se puede leer con JavaScript desactivado.

## C4 · Publicar y ensayar el flujo de autor

**Prueba inicial.** Cambiar una fuente tras generar. La comprobación de sincronía debe fallar con la lista de salidas afectadas sin modificarlas. Regenerar, repetir y exigir éxito.

| Comando a exponer en [package.json](../../package.json) | Efecto |
| --- | --- |
| `npm run content:validate` | Comprobar fuentes y referencias, disponible desde B3 |
| `npm run content:generate` | Validar y escribir las salidas administradas de C1 |
| `npm run content:check` | Comparar en memoria lo esperado con lo versionado, detectar faltantes y obsoletos |
| `npm run content:preview` | Generar y arrancar el servidor local existente. Para reflejar otra edición repetir la generación |
| `npm run content:preview -- --solo-lectura` | Generar e iniciar solo Docusaurus en el puerto 3000 con los controles de práctica desactivados |
| `npm run content:list` | Mostrar rutas, nombres reservados y órdenes disponibles para crear áreas, tecnologías, grupos y fichas |
| `npm run content:audit` | Auditar el contrato desde cero por área, tecnología, grupo o ficha. Informa de las fichas en el contrato, pendientes, errores y avisos ([§7 de G](07-didactica.md#7-auditoría-automática)). `content:review` es su alias |

Unificar los cuatro comandos en `scripts/content/cli.mjs`. `validate` y `check` solo leen. `check` también compara el manifiesto y las huellas con el plan, incluso si el árbol está vacío. Usar código de salida 1 ante errores o diferencias. `preview` inicia `npm start` solo después de generar correctamente. Añadir `tests/content-sync.test.mjs` a la suite que ya descubre `npm test` y ejecutar `content:check` antes de compilar en [el flujo de publicación](../../.github/workflows/deploy.yml). Documentar el flujo en el README al habilitarlo. Las pruebas no despliegan ni modifican la rama publicada.

**Cierre.** En una copia temporal del proyecto con sus dependencias, añadir solo los cuatro Markdown, generar, agregar `precios.md` y volver a generar. Verificar `/apuntes/matematicas/aritmetica/dobles/definicion`, enlace siguiente y retorno, área y grupo activos, búsqueda, favorito y reciente tras recargar. El cambio manual debe limitarse a las fuentes. En el árbol normal no queda un curso de muestra.

```sh
npm run content:generate
npm run content:check
npm run build
ALLDOC_CONTENT_FIXTURE=1 PLAYWRIGHT_DOCS_ONLY=1 npx playwright test tests/ui/content-authoring.spec.ts --project=celular-pequeno --project=laptop
```

El ensayo usa la copia con la muestra. `ALLDOC_CONTENT_FIXTURE=1` activa únicamente las pruebas de la muestra. En ese modo la ausencia de la página es un fallo. Mantener una compilación normal sin el curso de prueba. Para cambios visuales comprobar también texto al 200 %, teclado, foco y ausencia de desbordamiento de página.

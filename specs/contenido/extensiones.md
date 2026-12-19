# Añadir una representación o un motor a AllDoc

Para publicar contenido con las funciones existentes usa las [plantillas](../../plantillas/README.md). Esta guía se dirige a quien programa una capacidad reutilizable. Una vez registrada, los autores solo escriben Markdown.

## Un bloque de lectura

Para presentar un dato destacado crea la carpeta `src/content/blocks/dato/`. El nombre de la carpeta será el de la cerca. Elige un nombre en minúsculas, único y distinto de los lenguajes de código.

El archivo `validate.ts` se ejecuta al generar. Acepta datos YAML, verifica los campos y devuelve datos que se puedan guardar como JSON. El segundo argumento opcional tiene el [tipo BlockContext](../../src/content/authoring/contracts.ts) y da acceso a los recursos registrados, el archivo y la posición. Si el bloque va en el contenido de un ejemplo, `example` trae el ID de ese ejemplo: así `receta` comprueba que su clave es la del ejemplo. Lanza un error en español con una corrección concreta.

```ts
export function validate(raw: Record<string, unknown>) {
  if (Object.keys(raw).length !== 1 || typeof raw.valor !== 'string' || !raw.valor.trim()) {
    throw Error('Escribe únicamente valor con el texto que quieres destacar.');
  }
  return {valor: raw.valor.trim()};
}

// Obligatorio. La auditoría solo cuenta como apoyo visual los bloques con visual = true.
export const visual = false;
```

El registro rechaza un bloque que no exporte `visual`. Si el validador comprueba cifras contra un libro registrado, lanza el error con la regla de la auditoría: `throw Object.assign(Error(mensaje), {rule: 'A7'})`. Así `content:audit` lo clasifica como A7. Si los datos validados mezclan contenido y disposición, exporta también `lectura(datos)`. Devuelve los textos que el lector lee como contenido, y la ruta de cada tecnología solo busca conceptos en ellos. Por ejemplo, la interfaz devuelve los valores escritos por el autor y el nombre de las zonas resaltadas, pero no las etiquetas de la apariencia.

El archivo `View.tsx` se ejecuta en React. Debe poder renderizar el contenido inicial en el servidor y sin interacción.

```tsx
import type {validate} from './validate';

export default function Dato({datos}: {datos: ReturnType<typeof validate>}) {
  return <p><strong>{datos.valor}</strong></p>;
}
```

Desde una ficha se usaría así después de añadir los dos archivos.

```dato
valor: Dos filas por tres columnas dan seis celdas.
```

Ejecuta `npm run content:generate` y `npm run typecheck`. El generador descubre ambos archivos y construye [el registro de vistas](../../src/content/generated/block-views.ts). El lector busca la vista por nombre. El bloque de ejemplo anterior sirve para ilustrar el contrato. Los de [barras](../../src/content/blocks/grafica) y [hoja](../../src/content/blocks/hoja) están disponibles en el proyecto.

Añade una prueba de datos buenos, otra del error más probable y una de lectura accesible. [view.ts](../../tests/fixtures/content/view.ts) dibuja la vista en el servidor, y `visibleText` comprueba lo que se ve sin color ni lector de pantalla. [content-maquetas.test.mjs](../../tests/content-maquetas.test.mjs) sirve de modelo.

**Una aplicación para la maqueta `interfaz`.** Añade `src/content/blocks/interfaz/apps/<app>.ts` con un objeto `App` y regístralo en [apps/index.ts](../../src/content/blocks/interfaz/apps/index.ts). Cada zona declara `id`, su nombre en español (`es`) y en inglés (`en`), `donde` y un `area` de la `plantilla` de CSS grid. Opcionalmente declara `defecto`, `prefijo`, `hoja` para la cuadrícula, `seleccion` para mostrar el rango seleccionado (`true`) o solo su celda activa (`'activa'`, como el cuadro de nombres de Excel), `pestanas` para la zona que enumera las hojas y marca la que dibuja la cuadrícula, `boton` para un control fijo al final de la zona, con `texto`, `es` y `en`, como el signo más que añade una hoja, y `columna` para enumerar la lista de la zona en vertical, como en un cuadro de diálogo. Una zona sin `defecto` no se dibuja hasta que la ficha le da un valor, como las casillas que solo aparecen al desplegar Opciones >>. El lector común no conoce ninguna aplicación: la apariencia llega en los datos validados. `checkApp` comprueba el módulo. La prueba debe validar una maqueta de la nueva aplicación con el mismo contrato que `excel`. Para estilos específicos usa un módulo CSS en la misma carpeta. Si necesitas controles pesados, difiere su carga hasta que el usuario los pida.

## Un proveedor para el editor

El patrón completo de un editor en blanco está en [python.ts](../../src/practice/providers/python.ts). [sql.ts](../../src/practice/providers/sql.ts) muestra cómo compartir un motor y sus tablas con otro curso. [codeProvider](../../src/practice/providers/code.ts) proporciona los valores por defecto para abrir un archivo y ejecutar su contenido o la selección.

1. Crea `src/practice/providers/mi-lenguaje.ts`. Exporta un [PracticePreset](../../src/practice/providers/types.ts) con `key`, `language`, `enabled` y `bind(toolKey, label)`. El lenguaje identifica la cerca de código y puede ser nuevo. La clave elige la configuración en `_technology.md`.
2. En `bind` crea un perfil por tecnología con ID `v1/<area>/<tecnologia>/<clave>`. Elige un dataset con ID y versión estables, aunque esté vacío. Las tres fábricas de [PracticeRegistration](../../src/practice/contracts.ts) preparan ejecución, sugerencias y datos. Importa los módulos pesados de forma diferida.
3. Devuelve `codeProvider(registration, {bootstrap, language})`. `bootstrap` prepara el archivo inicial, el esquema y el entorno con la clave que recibe. `language` devuelve la extensión de CodeMirror o una lista vacía. Opcionalmente sustituye las operaciones de la tabla siguiente.
4. Importa el preset en [providers/index.ts](../../src/practice/providers/index.ts) y añádelo a `publicRegistry([...])`. El registro limita las opciones del Markdown. La configuración elige un nombre conocido y jamás una ruta de módulo o una URL de ejecución.
5. Prueba dos tecnologías que reutilicen la clave y una ficha con `practica: false`. Comprueba abrir sin ejecutar, ejecutar, corregir un error, recargar y cambiar de curso. Los borradores deben permanecer separados. Verifica el motor real en los navegadores compatibles antes de habilitarlo.

| Operación | Cuándo implementarla |
| --- | --- |
| `resolve` | Si el perfil, los datos o el borrador dependen del ejemplo |
| `supported` | Si el motor necesita capacidades concretas del navegador |
| `ui` | Para indicar rótulo, paneles, archivos, entrada, canales y superficie |
| `example` | Para preparar un ejemplo de varios archivos o combinar celdas |
| `planRun` | Para elegir el archivo de entrada, la selección y la entrada estándar o rechazar una petición |
| `timeoutMs` | Si el motor requiere un límite de ejecución diferente |

Las superficies existentes son `code` y `sheet`. Una interfaz nueva necesita una clave en [types.ts](../../src/practice/providers/types.ts) y su carga diferida en [surfaces.ts](../../src/components/PracticePanel/surfaces.ts). Un lenguaje que reutiliza el editor de código puede omitir ese paso.

El motor implementa [RuntimeAdapter](../../src/practice/contracts.ts). Si requiere otro formato de borrador, una política de aislamiento nueva o ejecución en servidor, se deberá implementar y probar esa infraestructura por separado. Los dos presets públicos usan ejecución local en el navegador.

## Pruebas de referencia

```sh
node --experimental-strip-types --test tests/content-blocks.test.mjs tests/content-practice.test.mjs
npm run content:check
npm run typecheck
npm run typecheck:tests
```

Consulta [la verificación en navegador](../verification/contenido/README.md) para ensayar las plantillas sin incorporarlas a la portada real.

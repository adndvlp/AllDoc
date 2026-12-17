# E · Reutilizar el editor y cambiar el motor

[Índice](../contenido-sdd.md) · Depende de C4. La práctica es opcional. Conservar la API de [contratos](../../src/practice/contracts.ts), las fábricas de [registry.ts](../../src/practice/registry.ts) y el almacenamiento actual. Cada paso afecta a un proveedor a la vez.

**Decisión de E.** Reutilizar `createPracticeRegistry`. El proveedor decide cómo preparar un entorno. La aplicación controla la sesión y almacena los borradores. El código se ejecuta por acción explícita. La hoja conserva el recálculo al editar. La misma configuración puede crear perfiles distintos para varias tecnologías.

## E1 · Separar el proveedor reutilizable del perfil de una tecnología

**Prueba inicial.** Instanciar dos tecnologías de prueba con una misma configuración. Hoy [createResolver](../../src/practice/context.ts) exige que `profile.toolKey` coincida con la tecnología. Asignar sin más el perfil de pandas a otra tecnología deja el contexto sin resolver. La nueva prueba exige dos perfiles válidos, una misma fábrica del motor y claves de borrador diferentes.

**Cambio.** Crear `src/practice/providers/index.ts` con un registro explícito de configuraciones de confianza. Cada módulo aporta una clave, el lenguaje de los ejemplos, disponibilidad y una función pura `bind(toolKey, label)` que devuelve `ProviderBinding`. Solo se registra código al implementar una capacidad nueva. El registro se puede importar en Node sin navegador ni catálogo generado. Los recursos pesados se importan dentro de funciones diferidas.

1. B3 valida `practica` usando ese registro. Aceptar una clave pública habilitada en `_technology.md`. Una ficha puede heredarla o desactivarla con `false`. Sin práctica, escribir `practiceProfileId: false`. Exigir que `probar` corresponda al lenguaje registrado. Rechazar URL, opciones de red, nombres de módulos o claves desconocidas.
2. El plan de C1 emite `src/content/generated/practice.ts` con una entrada `{toolKey, label, preset, profileId}` por tecnología habilitada. Asignar a sus fichas el `practiceProfileId` resuelto. No repetir el registro por ficha ni por ubicación. La identidad de v1 es `v1/<areaOrigen>/<tecnologia>/<preset>`. Los identificadores históricos conservan sus valores exactos.
3. [profiles.ts](../../src/practice/profiles.ts) llama a `bind` por entrada, verifica que coincidan IDs y tecnología, reúne los perfiles históricos y entrega las inscripciones al registro actual. Indexar las operaciones por `profile.id`. Rechazar duplicados, perfiles sin proveedor y predeterminados ambiguos. Un perfil habilitado incluye las tres fábricas de ejecución, sugerencias y datos. Un perfil pendiente carece de fábricas ejecutables y puede conservar edición local si ya la tenía.
4. [createResolver](../../src/practice/context.ts) resuelve URL → ficha canónica → perfil de la misma tecnología → ajuste por ejemplo. El ajuste puede cambiar ejemplo, datos y capacidades compatibles, nunca la identidad del perfil o el motor. Obtener la clave con [encodeWorkspaceKey](../../src/practice/workspace-key.ts) conservando las excepciones históricas de recetas. Usar el mismo criterio al leer con `isWorkspaceKey`.

**Límites existentes.** Validar con [identifier](../../src/practice/guards.ts) los identificadores transmitidos, incluido el de ejemplo y el `workspaceKey` completo. El máximo es 256 caracteres. Informar del segmento de origen que se puede acortar antes de publicar. No truncar claves. Probar el límite con longitudes 256 y 257.

**Contrato para `src/practice/providers/types.ts`**. Reutiliza los tipos que ya usan el gestor de sesiones y CodeMirror. E1 incorpora la inscripción y resolución. E2 conecta las operaciones restantes.

```ts
import type {CompletionSource} from '@codemirror/autocomplete'
import type {Extension} from '@codemirror/state'
import type {PracticeEditorContext, PracticeProfile, PracticeRegistration,
  RunRequest, RuntimeSchema, Workspace} from '../contracts.ts'
import type {PracticeExampleRequest, SessionOptions} from '../session-manager.ts'

export type ProviderBinding = Readonly<{
  registration: PracticeRegistration
  resolve: (profile: PracticeProfile, conceptId: string) =>
    {profile: PracticeProfile, workspaceExampleId?: string} | null
  supported: () => boolean
  ui: (ctx: PracticeEditorContext) => {surface: string, label: string, showData: boolean,
    showInput: boolean, showChannels: boolean}
  bootstrap: SessionOptions['bootstrap']
  language: (schema: RuntimeSchema, completion?: CompletionSource) => Promise<Extension>
  example: (ctx: PracticeEditorContext, initial: Workspace, current: Workspace,
    request: PracticeExampleRequest) => Promise<'keep' | Workspace>
  planRun: (ctx: PracticeEditorContext, current: Workspace, selection?: RunRequest['selection']) =>
    Pick<RunRequest, 'entryFile' | 'selection' | 'input'> | {error: string}
}>
```

La instancia resuelta por concepto determina las capacidades específicas. El perfil predeterminado permanece inmutable. Una superficie sin CodeMirror devuelve una extensión vacía y no monta ese editor.

**Cierre.** `node --experimental-strip-types --test tests/content-practice.test.mjs tests/practice-contracts.test.ts tests/practice-context.test.ts tests/practice-providers.test.ts`. Cubrir dos tecnologías distintas y dos ubicaciones SQL del mismo concepto. Únicamente estas últimas comparten sesión.

## E2 · Delegar la inicialización y la presentación

**Prueba inicial.** Inyectar un proveedor ficticio de idioma desconocido, con superficie de código, archivo inicial `ejemplo.txt` y sugerencias vacías. El botón debe abrir el archivo correcto sin caer en la inicialización SQL. Usar el doble solo en las pruebas.

**Cambio por incrementos.** El núcleo consulta el mapa de E1 por perfil. Solo los IDs históricos todavía sin convertir pasan por un adaptador `legacy` explícito. Si un perfil v1 no tiene vínculo, cancelar la apertura y conservar la ficha y el borrador. Nunca elegir SQL como alternativa por defecto. Hacer una extracción y verificarla antes de continuar con la siguiente.

| Paso | Responsabilidad que se mueve al proveedor | Lugar actual |
| --- | --- | --- |
| E2a | Resolución del ejemplo, disponibilidad en este navegador y carga inicial | [context.ts](../../src/practice/context.ts), [PracticeProvider](../../src/components/PracticeProvider/index.tsx), [editor-bootstrap.ts](../../src/practice/editor-bootstrap.ts) |
| E2b | Extensión del editor, etiqueta accesible, superficie de código u hoja, datos, entrada y canales | [editor-language.ts](../../src/practice/editor-language.ts), [editor-driver.ts](../../src/practice/editor-driver.ts), [PracticeDock](../../src/components/PracticeDock/index.tsx), [PracticePanel](../../src/components/PracticePanel/index.tsx) |
| E2c | Validación de proyecto, límites del lenguaje, selección o archivo completo y tratamiento del ejemplo | [session-manager.ts](../../src/practice/session-manager.ts) y adaptadores particulares |

**Reglas de integración**

- E2a. `resolve` es síncrono y no carga archivos. Comprobar `supported` en el navegador y conservar una primera vista estable al hidratar. Si el entorno no está disponible, conservar código copiable y la indicación de requisitos. Al abrir, `bootstrap` aporta el archivo inicial y el entorno. La sesión recupera el borrador y llama a las fábricas según la disponibilidad. Solo se comparten las fábricas entre sesiones.
- E2b. Seleccionar la vista por `ui(ctx).surface`. Crear un mapa de importaciones diferidas en `src/components/PracticePanel/surfaces.ts`. Sus dos primeras entradas son `code` para CodeMirror y `sheet` para ExcelWorkbook. Una clave desconocida produce un error de registro. Resolver rótulos, canales, entrada y panel de datos con las opciones de `ui(ctx)` y las capacidades efectivas. Los botones y atajos consultan el mismo estado. Al leer la ficha no se descargan CodeMirror, el libro, compiladores ni Workers.
- E2c. `example` devuelve `'keep'` para conservar un proyecto ya abierto o un espacio de trabajo candidato. Comprobar identidad y validar con [copyWorkspace](../../src/practice/drafts.ts) antes de reemplazar. Conservar la versión recuperable. Para hojas, combinar las ediciones del ejemplo con las actuales. Preparar un ejemplo de código nunca llama a `execute`.
- E2c. `planRun` elige el archivo, la selección válida y la entrada, o devuelve el error que verá el lector. El gestor comprueba que el archivo exista y construye `RunRequest` con archivos, `workspaceId`, revisión, generación e ID de ejecución propios. Botón y atajo usan la misma función. Tras cada espera descartar operaciones de un contexto anterior.

El núcleo conserva cancelación, tiempo límite, topes globales, persistencia y validación de mensajes. El proveedor puede imponer límites adicionales. Una tecnología que reutiliza un motor usa el protocolo existente. Un motor realmente nuevo requiere también un adaptador aislado y pruebas para [mensajes](../../src/practice/isolation/messages.ts) y [selección de Worker](../../src/practice/isolation/frame.ts). El registro editorial carece de permisos para ampliar el protocolo.

**Cierre por paso.** Ejecutar E1 y `node --experimental-strip-types --test tests/practice-session.test.ts tests/practice-drafts.test.ts tests/practice-editor.test.ts tests/practice-panel.test.ts tests/practice-isolation.test.ts`. Comprobar que un proveedor nuevo funciona por registro y que los perfiles aún sin convertir conservan su ruta actual.

## E3 · Primer motor compartido desde Markdown

**Prueba inicial.** En la muestra de C4 añadir `practica: python-basico` en `_technology.md` y la cerca `python probar` del [formato v1](formato-v1.md). Crear una segunda tecnología con la misma clave. La primera debe ejecutar `print(3 + 3)` y recuperar el borrador previo. La segunda debe abrirse sin la edición de la primera.

**Cambio.** Implementar `python-basico` sobre Pyodide. Usar las funciones existentes de [Python](../../src/practice/adapters/python/browser.ts) y su [entorno base](../../src/practice/adapters/python/environment.ts). La distribución actual, que incluye pandas y Jedi, admite un archivo inicial vacío.

| Parámetro | Valor de la primera prueba |
| --- | --- |
| `toolKey` / `profile.id` | `matematicas/aritmetica` / `v1/matematicas/aritmetica/python-basico` |
| Lenguaje, motor, sugerencias, superficie | `python`, `pyodide`, `python-jedi`, `code` |
| Inicio | `defaultExampleId = 'inicio'`, un `main.py` vacío, revisión 0 y versión de `getPythonEnvironment(profile.id)` |
| Datos | `{id: 'python-vacio', version: 1}`, `files: []`, `bootstrap: ''` y `schema: {version: 0, entities: []}` |
| Capacidades | `tables: true`, `figures: false`, `multipleFiles: false`, `preview: false`, `network: 'none'`. Sin panel de datos iniciales |
| Borrador | `["matematicas/aritmetica","v1/matematicas/aritmetica/python-basico","python-vacio",1]` |

**Dos fallos reproducidos en `327e95d`.** [editorBootstrap](../../src/practice/editor-bootstrap.ts) rechaza el inicio genérico con «Ejemplo inicial no disponible». [createDatasetAdapter](../../src/practice/datasets/index.ts) rechaza la referencia vacía con «Dataset desconocido o versión no disponible». Cubrir cada caso con una prueba de E3. Usar el `bootstrap` del proveedor y una fábrica de datos vacíos que acepte exclusivamente esa referencia y `pyodide` y respete la cancelación. Mantener intactos el inicio y las semillas de pandas.

Un ejemplo puede tener como máximo un bloque marcado `probar`. La acción prepara ese código y los demás bloques siguen siendo copiables. Usar `matematicas/algebra` con la misma configuración para la segunda prueba. Varias fichas de Aritmética comparten borrador. Álgebra conserva el suyo.

**Cierre.** Con los recursos de `npm run prepare:python` disponibles, ejecutar en la copia de prueba `ALLDOC_CONTENT_FIXTURE=1 npx playwright test tests/ui/content-practice.spec.ts --project=celular --project=laptop`. Comprobar que abrir «Probar» no ejecuta, que la salida cambia de 6 a 7 al editar, que un error real produce diagnóstico y que el borrador vuelve al recargar. Comprobar también `practica: false` y un proveedor desconocido. Un doble de prueba no acredita el motor.

## E4 · Extraer proveedores existentes de uno en uno

Empezar por IronCalc para Excel y Google Sheets. Comparar ambas hojas iniciales, edición, fórmulas y persistencia. Continuar por SQLite, Python con sus distintos datos, R y las familias compiladas. Preservar los límites particulares de cada perfil y las vistas experimentales desactivadas por defecto. Ejecutar la prueba de caracterización del proveedor antes de retirar su rama anterior. Volver a la rama anterior si se pierde una capacidad.

**Cierre por proveedor.** Inventario A1, pruebas de E2, pruebas específicas del motor y ejercicio real en los navegadores admitidos. Para hojas usar `tests/ui/excel.spec.ts` y la suite de Google Sheets. Para SQL ejecutar `npm run test:ui:sql:regression`. Verificar que la portada y las fichas de lectura no descargan el editor. Documentar por separado cualquier entorno sin verificar.

**Cierre de E4.** Ningún perfil activo depende ya del adaptador `legacy`. El panel, la inicialización y el gestor de sesión carecen de bifurcaciones por ID de tecnología, perfil o motor. Las reglas para restaurar borradores de versiones anteriores y las restricciones del protocolo conservan pruebas propias. Añadir una tercera tecnología a la muestra requiere únicamente Markdown y regeneración.

**Relación con F.** El primer cambio de fuente de Excel requiere E4 de IronCalc. Las conversiones de otros motores pueden continuar después. Las herramientas de lectura sin práctica no requieren un motor nuevo.

## Límite de ejecución remota

En v1 se publica solo práctica local verificada. El tipo admite `remote`, pero `isRuntimeContext` exige `browser` en el puente actual. Para ofrecer ejecución remota se necesitaría otro transporte detrás de `RuntimeAdapter` y un diseño propio de infraestructura, privacidad, aislamiento y coste. Hasta verificarlo, mantener ejemplos copiables con preparación local. Las guías de [práctica](../practice-sdd.md) y [despliegue](../practice-runtime-deployment.md) siguen rigiendo los motores actuales.

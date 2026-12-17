# B · Convertir Markdown en datos comprobables

[Índice](../contenido-sdd.md) · Depende de A1 · Leer el [formato v1](formato-v1.md). En B se trabaja con archivos de prueba. El catálogo publicado sigue usando sus fuentes actuales.

## B1 · Descubrir carpetas y leer cabeceras

**Prueba inicial.** Copiar los cuatro archivos de la plantilla en `tests/fixtures/content/v1/`. Pedir a `readTree(root)` un área, una tecnología, un grupo y una ficha. Repetir cambiando el orden de lectura de directorios. Exigir el mismo resultado. Introducir una clave YAML duplicada y comprobar que el error señala la línea.

**Cambio.** Crear `scripts/content/read.mjs`. Leer solo `.md` bajo la raíz indicada. Aceptar UTF-8, LF y CRLF. Validar la profundidad, los archivos reservados y los segmentos de ruta con `^[a-z0-9]+(?:-[a-z0-9]+)*$`. Rechazar enlaces simbólicos que salgan de la raíz. Las extensiones de un área preexistente pueden usar la definición histórica cuando falta `_area.md`. Una segunda definición del área activa produce error.

Extraer cabeceras y Markdown con analizadores de datos y árbol de sintaxis. Declarar como dependencias directas las librerías que se usen, con lockfile. Elegir un esquema YAML limitado a objetos simples, listas y escalares, sin etiquetas personalizadas, alias ni claves de combinación. Conservar archivo y posiciones en el resultado de lectura para los diagnósticos. Cada fuente produce un dato intermedio, sin importar React.

**Cierre.** `node --experimental-strip-types --test tests/content-read.test.mjs` verifica la plantilla, las extensiones de un área, la ausencia de padre y la cabecera inválida. El directorio real `content/` puede estar vacío o ausente durante la transición.

## B2 · Interpretar la ficha y sus bloques

**Prueba inicial.** Un fragmento de Python contiene una línea `## Resultado` y texto con llaves. Debe seguir siendo código literal. Una tabla con dos filas debe producir un bloque de tabla. Un `### Resultado` ausente debe señalar el ejemplo afectado.

**Cambio.** En `scripts/content/parse.mjs` recorrer nodos del árbol, respetando las posiciones y el orden. Definir los tipos compartidos en `src/content/authoring/contracts.ts`. Esquema lógico de salida, sin campos derivados del navegador.

```text
Area        id, titulo, descripcion, orden, icono
Tecnologia  areaId, id, titulo, orden, icono?, practica?
Grupo       toolKey, id, titulo, orden
Ficha       id, grupoId, titulo, orden, busqueda[], requiere[], practica?,
            objetivo?[], explicacion[], ejemplos[], recordar[], error?[], ejercicio?[]
Ejemplo     id, contenido[], resultado[]
Bloque      tipo, datos
```

- `toolKey` es `area/tecnologia`. La ficha nueva deriva su ID de `area/tecnologia/grupo/archivo` sin extensión. El ejemplo añade su clave al ID de ficha. Las claves históricas se conservan mediante el adaptador de migración.
- El registro de bloques asocia cada tipo con su validador y la clave de su vista. Empezar con texto enriquecido limitado, lista, código y tabla. La estructura de los datos conserva enlaces, énfasis y celdas. D incorpora `hoja` y `grafica`. Un bloque especial mal escrito produce un diagnóstico, sin degradación silenciosa.
- Admitir lenguajes de código del registro con texto plano como opción explícita `text`. La opción `probar` se reconoce desde B2 y requiere una configuración habilitada en E. Las tablas deben tener encabezado y filas del mismo ancho. Reservar las sugerencias didácticas para avisos.

**Cierre.** `node --experimental-strip-types --test tests/content-parse.test.mjs` cubre el ejemplo mínimo, dos ejemplos, cercas de código, tabla, tipo desconocido, HTML crudo y ausencia de resultado. Probar que un nuevo tipo de prueba puede registrarse sin modificar el recorrido.

## B3 · Validar el árbol completo

**Prueba inicial.** Construir dos fichas que se requieran mutuamente. La salida debe indicar la cadena del ciclo. Añadir una referencia inexistente y exigir ambos errores en una sola ejecución.

**Cambio.** Crear `scripts/content/validate.mjs` y `npm run content:validate`. Resolver los IDs del árbol nuevo y del inventario histórico activo, incluyendo ubicaciones alternativas. En B3 aislar la lectura de definiciones históricas en `src/content/legacy/index.ts`. Solo puede importar definiciones, temarios y metadatos históricos puros. No debe depender de `generated/` ni del catálogo compuesto. [C2](03-publicacion.md#c2--unificar-los-metadatos) reutiliza esta entrada. Comprobar que B3 funciona en una copia sin salidas v1.

El registro de bloques sigue la convención de [C3](03-publicacion.md#c3--mostrar-una-ficha-de-lectura). En B2 basta con los validadores. En B3 el registro de configuraciones de práctica v1 empieza vacío. Rechazar `practica` con una clave sin registrar y `probar` sin una configuración habilitada. E1 añade el mecanismo de registro y E3 la primera clave pública.

| Impide publicar | Genera un aviso editorial |
| --- | --- |
| Campos desconocidos, tipos incorrectos o versión no admitida | Falta el objetivo opcional |
| ID, alias, documento, ruta u orden duplicados, grupo sin definición inicial | Un prerrequisito está publicado más adelante |
| Referencia rota, ciclo o tecnología sin área | Solo hay instrucciones verbales en un procedimiento visual marcado para revisión |
| Bloque, recurso o práctica inexistentes, enlace con esquema no permitido | El ejemplo carece de una pregunta de comprobación |

Para un procedimiento visual la marca de revisión proviene de la lista de pilotos de D, no de palabras adivinadas en el texto. Errores ordenados por archivo, línea y columna. Mostrar en español la regla, el campo y una acción concreta.

```text
content/matematicas/aritmetica/dobles/precios.md:4:1
El campo «ordne» no existe. Usa «orden».
```

**Cierre.** `node --experimental-strip-types --test tests/content-validate.test.mjs` y `npm run content:validate`. Salida 0 para archivos válidos, 1 si hay errores. Los avisos no bloquean por sí solos. Ambas ejecuciones dejan intactos los archivos de la app, incluidos los generados.

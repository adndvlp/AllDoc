# Cómo escribir una ficha de AllDoc · Contrato Markdown v1

Copia la [plantilla de ficha](../../plantillas/ficha.md) o el [área completa](../../plantillas/contenido/matematicas) bajo `content/`. Ejecuta `npm run content:validate`, `npm run content:generate` y `npm run content:check` desde la raíz. Para leerla localmente usa `npm run content:preview -- --solo-lectura`. Para probar el editor sigue la [guía de vista previa](../../plantillas/README.md#prueba-local).

## Una ficha para una persona que empieza de cero

Si el grupo ya existe, crea únicamente un archivo como `dobles.md`. El nombre del archivo identifica la ficha. Usa palabras en minúsculas sin acentos, separadas por guiones. El título visible sí lleva acentos.

```markdown
---
titulo: El doble de una cantidad
orden: 20
busqueda: [doble, sumar dos veces]
---

## Qué aprenderás

A calcular cuántas piezas hay en dos cajas iguales.

## Explicación

El doble de una cantidad se obtiene sumando esa cantidad consigo misma.

## Ejemplo

Hay tres fichas en cada caja. ¿Cuántas hay en las dos juntas? Cuenta primero una caja y después las dos.

| Caja | Fichas |
| --- | --- |
| Primera | ● ● ● |
| Segunda | ● ● ● |

### Resultado

Hay seis fichas en total. Se suman 3 + 3 porque las dos cajas tienen la misma cantidad.

## Para recordar

Para hallar el doble, repite la cantidad una vez y suma.
```

## Abrir una sección desde cero

Esta carpeta contiene un área completa. Los cuatro archivos son suficientes. El contenido de `definicion.md` es el ejemplo anterior con `orden: 10`. El grupo se llama «El doble de una cantidad». Para una segunda ficha usa otro problema, por ejemplo `precios.md` con orden 20.

```text
content/matematicas/
  _area.md
  aritmetica/
    _technology.md
    dobles/
      _group.md
      definicion.md
```

**`_area.md`**

```markdown
---
version: 1
titulo: Matemáticas
orden: 50
---

Aprende a resolver problemas con números.
```

**`_technology.md`**

```markdown
---
titulo: Aritmética
orden: 10
---
```

**`_group.md`**

```markdown
---
titulo: El doble de una cantidad
orden: 10
---
```

## Reglas que puede comprobar el generador

- Los cuatro tipos usan cabecera YAML. `titulo` es texto no vacío y `orden` es un entero positivo único entre hermanos. Los saltos de diez permiten insertar material. La versión se hereda del área. El área incluye un párrafo de descripción. Tecnología y grupo tienen solo cabecera.
- El área admite `icono` del catálogo de iconos y usa `book` por defecto. La tecnología admite `icono` y `practica`. Si se omiten, usa un icono genérico y lectura sin editor. Para añadir a un área histórica se reutiliza su definición existente.
- Cada grupo empieza por `definicion.md`. En el menú aparece «Definición» y como encabezado se usa el título del grupo. El título de esa ficha debe coincidir con el del grupo. Las demás usan su título en ambos sitios.
- Son obligatorios `## Explicación`, al menos un `## Ejemplo` con su `### Resultado` y `## Para recordar`, en ese orden. La primera explicación comienza con un párrafo breve que también sirve de descripción para búsqueda. `## Qué aprenderás` al inicio y `## Error frecuente` o `## Ejercicio` al final son opcionales. Entre `## Para recordar` y `## Error frecuente` puedes incluir `## Nota`.
- Con varios ejemplos, usa `## Ejemplo [contar]` y `## Ejemplo [sumar]`. Cada clave es estable y única en la ficha. Para un ejemplo sin clave se usa `ejemplo`. Las claves no se muestran. Para dar un título visible usa `## Ejemplo [sumar] · Sumar los dos precios`. Cada resultado termina antes del próximo encabezado de nivel 2.
- La ficha admite `busqueda` y `requiere` como listas de textos, ambas vacías por defecto. En `requiere` usa IDs canónicos completos, por ejemplo `[matematicas/aritmetica/dobles/definicion]` desde otra ficha. Los prerrequisitos se muestran como enlaces. Nunca obligan a completar otra página.
- Se admiten párrafos, negritas, cursivas, código en línea, listas, enlaces a fichas o HTTPS, tablas Markdown y bloques registrados. Se rechazan campos y bloques desconocidos, JSX, HTML crudo, importaciones y expresiones ejecutables. El contenido de un bloque de código se trata como texto, incluidos los ejemplos de HTML.

## Partes opcionales que puedes copiar dentro de un ejemplo

**Hoja de cálculo.** Puedes escribir las filas directamente en `datos`. Cada fila empieza con un guion y tiene el mismo número de celdas. La primera celda es A1. Usa comillas para conservar ceros iniciales y `""` para una celda vacía. La [plantilla visual](../../plantillas/ficha-visual.md) compara las mismas cantidades en la hoja y en una gráfica.

```hoja
datos:
  - [Producto, Unidades]
  - [Lápices, 6]
  - [Cuadernos, 4]
pestana: Ventas
mostrar: A1:B3
seleccionar: B2:B3
descripcion: Las cantidades están en la columna B.
```

Si la ficha usa un libro de práctica disponible, indica su nombre en `datos` y delimita la ventana que se debe mostrar.

```hoja
datos: excel-ventas@1
pestana: Sales
mostrar: H1:I9
seleccionar: I2:I9
descripcion: Ocho importes de la columna I, desde la fila 2 hasta la 9.
```

Puedes usar también `datos: google-ventas@1`, `pestana: Ventas`, `mostrar: E1:F3` y `seleccionar: E2:F2`. El bloque reproduce los valores guardados en el libro. Las fórmulas se muestran como texto. La selección debe caber dentro de la ventana.

**Gráfica.** La ficha aporta los valores en el orden en que se deben ver.

```grafica
tipo: barras
titulo: Ventas por región
valores:
  - [Norte, 700]
  - [Sur, 1050]
```

**Código.** Un bloque `python` presenta código copiable. Una tecnología con `practica: python-basico` en `_technology.md` puede ofrecer el ejemplo siguiente en el editor. «Probar» prepara el código. Para ejecutarlo pulsa «Ejecutar».

```python probar
print(3 + 3)
```

Para SQL, usa `practica: sqlite-negocio` en la tecnología. Esta configuración incluye las tablas del laboratorio de SQL y conserva un borrador separado.

```sql probar
SELECT nombre, precio FROM productos LIMIT 3;
```

La opción `probar` va solo en el contenido de un ejemplo y se usa una vez como máximo por ejemplo. Para mostrar código sin editor, omítela. Usa `text` para texto sin resaltado. La ficha puede desactivar la práctica heredada con `practica: false`. En ese caso también debe quitar `probar`. El [contrato de práctica](05-practica.md) define cómo habilitar otras configuraciones.

## Ampliar un curso con fichas especializadas

Todas las tecnologías del catálogo admiten fichas de lectura adicionales. Para descubrir la ruta canónica usa `npm run content:list -- tecnologia/grupo`. Si el identificador es ambiguo, incluye el área. Por ejemplo, `npm run content:list -- analisis-de-datos/sql/select`.

En SQL, Rust, ASM x86/x64, ASM ARM, C, C++, C#, Go y Java se conservan los temarios originales. Puedes escribir una ampliación sin cambiar esas fuentes.

1. Para añadir una ficha a un grupo existente, crea su carpeta si es necesario y añade solo el archivo nuevo. El grupo ya tiene una definición. No repitas las cabeceras de tecnología o de grupo.
2. Para un grupo nuevo, copia `_group.md` y `definicion.md` como en cualquier otro curso. Las ampliaciones se ordenan por `orden` después del material histórico.
3. En SQL usa `content/analisis-de-datos/sql/`. El generador crea la segunda ubicación en Lenguajes con la misma identidad, favorito y borrador. La opción `sql probar` abre el editor SQLite. El resultado de lectura lo escribe el autor. El selector de seis dialectos y los resultados calculados del temario original continúan bajo el [contrato SQL](../sql-sdd.md).
4. En los ocho lenguajes compilados puedes combinar ejemplos copiables, tablas y gráficos. Para ejecutar un proyecto se conserva su flujo de revisión específico, con sus archivos, entradas y límites por ejercicio.

Para modificar una ficha especializada ya publicada usa su fuente original. El validador protege sus rutas y las ubicaciones secundarias.

## Cursos convertidos

Usa [ficha.md](../../plantillas/ficha.md) en cualquier grupo de [análisis de datos](../../content/analisis-de-datos). Conserva la ruta del grupo y elige un nombre de archivo nuevo. El curso proporciona sus datos, su preparación y sus descargas.

| Curso existente | Opción dentro de un ejemplo |
| --- | --- |
| Excel y Google Sheets | `excel probar` escribe una fórmula admitida en el libro de práctica y recalcula. Usa `excel` para mostrarla sin ejecutar. |
| pandas, openpyxl, NumPy, SciPy, Matplotlib, Seaborn, SQLAlchemy, sqlite3, requests, httpx y json | `python probar` abre el entorno de esa biblioteca con sus datos. Si el ejemplo requiere Internet o software externo, explica cómo prepararlo y usa `python`. |
| R | `r probar` abre el entorno local de R. Para paquetes externos usa `r`. |
| Power BI, Tableau, Power Query, dbt, Alteryx, PySpark, Airflow, Databricks, Snowflake, mysql-connector-python y psycopg | Usa bloques de lectura sin `probar`. Puedes combinar tablas, gráficas y pasos con bloques de código. |

En un curso convertido la práctica se hereda de la tecnología original. En una tecnología nueva elige una de las configuraciones públicas descritas arriba. Este ejemplo corresponde a una hoja de cálculo.

```excel probar
=15+15
```

Las fichas que ya existían pueden llevar `plantilla: curso`. Con esta opción se conserva la presentación original, el código literal y las claves históricas de los ejemplos. Conserva las claves como `[1]` cuando edites esos ejercicios. En algunas fichas la leyenda aparece tras `### Resultado · ` y la salida usa un bloque `text` para conservar los espacios. Al pasar a la plantilla normal usa `### Resultado` sin leyenda. Para escribir con todas las secciones y el formato enriquecido del contrato v1 quita esa línea y verifica de nuevo los ejemplos. Los nuevos archivos empiezan directamente con [ficha.md](../../plantillas/ficha.md).

Algunas fichas proporcionan el ejemplo con el que se abre el editor de Python o R. En ellas mantén la clave del ejemplo y el bloque marcado `probar` aunque quites `plantilla: curso`. La validación indica la ruta y la clave si falta el código inicial. HTTPX conserva la diferencia entre el programa que se muestra y el que ejecuta el editor.

Para una representación o un motor todavía sin registrar consulta la [guía de extensiones](extensiones.md).

## Revisión de autor

Para encontrar ejemplos sin apoyo dentro de un grupo, ejecuta `npm run content:review -- excel/libro-hojas-y-celdas`. Sustituye el curso y el grupo por los tuyos. El informe deja fuera el resultado desplegable porque el lector puede necesitar una referencia antes de intentar el ejercicio.

Antes de publicar, comprueba si alguien puede contestar «¿qué quiero conseguir?», «¿qué tengo delante?», «¿qué hago?» y «¿cómo sé que funcionó?». Define cada término nuevo al usarlo o enlaza una explicación previa. Muestra el estado inicial cuando la acción dependa de una hoja, una gráfica o una interfaz. Explica por qué sale ese resultado. El validador comprueba la estructura. La claridad requiere lectura humana.

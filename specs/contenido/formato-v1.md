# Cómo escribir una ficha de AllDoc · Contrato Markdown v1

Copia la [plantilla de ficha](../../plantillas/ficha.md) o el [área completa](../../plantillas/contenido/matematicas) bajo `content/`. Ejecuta `npm run content:validate`, `npm run content:generate` y `npm run content:check` desde la raíz. Para leerla localmente usa `npm run content:preview -- --solo-lectura`. Para probar el editor sigue la [guía de vista previa](../../plantillas/README.md#prueba-local).

## Una ficha para una persona que empieza de cero

Si el grupo ya existe, crea únicamente un archivo como `dobles.md`. El nombre del archivo identifica la ficha. Usa palabras en minúsculas sin acentos, separadas por guiones. El título visible sí lleva acentos.

Cada ficha enseña **un solo concepto** a alguien que no sabe nada del tema. Explica cada término que uses, primero con palabras cotidianas y después con la definición oficial, y muéstralo con un apoyo visual. Las reglas completas y el porqué están en [G · Fichas para aprender desde cero](07-didactica.md).

````markdown
---
titulo: El doble de una cantidad
orden: 10
busqueda: [doble, sumar dos veces]
ensena: doble
terminos: [doble, dobles]
referencia: https://dle.rae.es/doble
---

## Qué aprenderás

A calcular el doble de una cantidad y a comprobar el resultado contando.

## Para qué sirve

Muchas situaciones repiten la misma cantidad dos veces: dos cajas iguales o dos entradas al mismo precio. Si sabes calcular el doble, no necesitas contar los objetos uno por uno.

## Idea intuitiva

El doble de una cantidad es lo que obtienes al juntar esa cantidad con otra igual.

```grafica
tipo: barras
titulo: Fichas en una caja y en dos cajas iguales
valores:
  - [Una caja, 3]
  - [Dos cajas, 6]
```

La barra de dos cajas mide el doble que la de una caja porque reúne dos veces la misma cantidad.

## Definición precisa

El doble de un número es el resultado de sumarlo consigo mismo. Es igual al resultado de multiplicarlo por 2.

## Ejemplo

Hay tres fichas en cada caja. ¿Cuántas hay en las dos juntas? Cuenta primero una caja y después las dos.

| Caja | Fichas |
| --- | --- |
| Primera | ● ● ● |
| Segunda | ● ● ● |

### Resultado

Hay seis fichas en total. Se suman 3 + 3 porque las dos cajas tienen la misma cantidad.

## Comprueba

Una caja tiene cinco fichas. ¿Cuántas fichas hay en dos cajas iguales?

### Respuesta

Diez. El doble de 5 es 5 + 5 = 10.

## Error frecuente

Sumar 2 a la cantidad en lugar de repetirla. Con tres fichas, 3 + 2 = 5 no es el doble porque falta una ficha. El doble se obtiene sumando la cantidad consigo misma: 3 + 3 = 6.

## Para recordar

Para hallar el doble, repite la cantidad una vez y suma.

## Ejercicio

En cada bolsa hay cuatro naranjas. ¿Cuántas naranjas hay en dos bolsas iguales?

### Solución

Ocho. Cada bolsa aporta cuatro naranjas, así que se suman 4 + 4 = 8.
````

## Abrir una sección desde cero

Esta carpeta contiene un área completa. Los cuatro archivos son suficientes. El contenido de `definicion.md` es el ejemplo anterior. El grupo se llama «El doble de una cantidad». Para una segunda ficha usa otro problema, por ejemplo `precios.md` con orden 20.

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

- Los cuatro tipos usan cabecera YAML. Ningún YAML, de cabecera o de bloque, admite comentarios: un ` #` sin comillas cortaría el valor sin avisar, así que un texto con `#NAME?` va entre comillas. `titulo` es texto no vacío y `orden` es un entero positivo único entre hermanos. Los saltos de diez permiten insertar material. La versión se hereda del área. El área incluye un párrafo de descripción. Tecnología y grupo tienen solo cabecera.
- El área admite `icono` del catálogo de iconos y usa `book` por defecto. La tecnología admite `icono` y `practica`. Si se omiten, usa un icono genérico y lectura sin editor. Para añadir a un área histórica se reutiliza su definición existente.
- Cada grupo empieza por `definicion.md`. En el menú aparece «Definición» y como encabezado se usa el título del grupo. El título de esa ficha debe coincidir con el del grupo. Las demás usan su título en ambos sitios.
- Las secciones van en este orden: `## Qué aprenderás`, `## Para qué sirve`, `## Idea intuitiva`, `## Definición precisa`, al menos un `## Ejemplo` con su `### Resultado`, `## Comprueba` con `### Respuesta`, `## Error frecuente`, `## Nota` opcional, `## Para recordar` y `## Ejercicio` con `### Solución`. Al final puedes añadir una comparación opcional, como `## Si vienes de Python`. Todas las demás son obligatorias.
- La idea intuitiva comienza con un párrafo breve que resume el concepto. Ese párrafo también es la descripción para la búsqueda. «Antes de empezar» la genera el sistema y no se escribe.
- El resultado de cada ejemplo se ve siempre. La respuesta de «Comprueba» y la solución del ejercicio aparecen plegadas para que el lector lo intente primero.
- La cabecera exige `ensena` con el único concepto de la ficha, en minúsculas y con guiones, `terminos` con las formas en que aparece ese concepto en el texto y `referencia` con un enlace HTTPS a la documentación oficial. `anticipa` es una lista opcional de conceptos que se mencionan antes de enseñarlos.
- Con varios ejemplos, usa `## Ejemplo [contar]` y `## Ejemplo [sumar]`. Cada clave es estable y única en la ficha. Para un ejemplo sin clave se usa `ejemplo`. Las claves no se muestran. Para dar un título visible usa `## Ejemplo [sumar] · Sumar los dos precios`. Cada resultado termina antes del próximo encabezado de nivel 2.
- La ficha admite `busqueda` y `requiere` como listas de textos, ambas vacías por defecto. En `requiere` usa IDs canónicos completos, por ejemplo `[matematicas/aritmetica/dobles/definicion]` desde otra ficha. Los prerrequisitos se muestran como enlaces. Nunca obligan a completar otra página.
- Se admiten párrafos, negritas, cursivas, código en línea, listas, enlaces a fichas o HTTPS, tablas Markdown y bloques registrados. Se rechazan campos y bloques desconocidos, JSX, HTML crudo, importaciones y expresiones ejecutables. El contenido de un bloque de código se trata como texto, incluidos los ejemplos de HTML.

## Fichas compartidas y ruta de cada tecnología

Un concepto que necesitan varias tecnologías se escribe una vez en `content/_compartidas/<familia>/<ficha>.md`. Es una ficha completa sin `orden`, y no puede usar `probar`. No se publica sola. Para mostrarla en un grupo, crea allí un archivo con solo la cabecera:

```markdown
---
monta: base/columna
orden: 20
---
```

- Un montaje sin redefiniciones es otra ubicación de la misma ficha. Comparte la búsqueda y el favorito, y en cada tecnología aparece en su menú y su paginación.
- Debajo de la cabecera puedes redefinir secciones. Cada sección escrita sustituye a la de la ficha compartida, y cada `## Ejemplo [clave]` sustituye al ejemplo de esa clave. También puedes cambiar `titulo`, `busqueda` y `referencia`, para enlazar la documentación oficial de esa tecnología. Con cualquier redefinición el montaje tiene identidad propia. Los cambios de la ficha compartida llegan a todas las secciones que no redefinas.
- El montaje admite además `anticipa` y `practica: false`. `definicion.md` es la primera ficha propia del grupo. Solo las montadas pueden ir antes, como las compartidas que prepara el primer grupo de una tecnología: Excel monta `base/archivo`, `hoja-de-calculo/hoja` y `hoja-de-calculo/celda` antes de la definición de «Libro, hojas y celdas».
- En un grupo publicado por un curso especializado, su ficha k ocupa el orden 10·(k+1): 10, 20, 30… Una ficha Markdown o un montaje se coloca entre ellas por su `orden`, y un orden ocupado es un error. Java monta `base/archivo` con `orden: 5` antes de su definición.

La ruta de una tecnología es el orden del menú. Cada concepto de una ficha lo enseña la propia ficha, una ficha anterior de la ruta o un paquete de `content/_supuestos` que la tecnología declara con `supone: [python-basico]` en `_technology.md`. Las formas de `terminos` en minúsculas se buscan como palabra completa sin distinguir mayúsculas. Las que llevan mayúsculas o símbolos, como `SELECT` o `I2:I9`, se buscan exactas, también dentro del código.

La validación falla en estos casos:

- un concepto se usa sin enseñarse antes. Si existe una ficha compartida que lo enseña, el mensaje indica qué montar y en qué grupo;
- un concepto se enseña en una ficha posterior y no está en `anticipa`;
- dos fichas se usan entre sí;
- un concepto se enseña dos veces en la ruta;
- dos conceptos de la ruta comparten un término.

«Antes de empezar» enlaza automáticamente las fichas anteriores que la ficha usa y el paquete supuesto. Cada ubicación de una ficha montada calcula su propia lista.

## Partes opcionales que puedes copiar dentro de un ejemplo

**Hoja de cálculo.** Puedes escribir las filas directamente en `datos`. Cada fila empieza con un guion y tiene el mismo número de celdas. La primera celda es A1 por defecto. Con `desde: B101` los datos empiezan en B101 y las celdas anteriores se ven vacías. Esta opción solo se admite con filas escritas en la ficha. Usa comillas para conservar ceros iniciales y `""` para una celda vacía. La [plantilla visual](../../plantillas/ficha-visual.md) compara las mismas cantidades en la hoja y en una gráfica.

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

Puedes usar también `datos: google-ventas@1`, `pestana: Ventas`, `mostrar: E1:F3` y `seleccionar: E2:F2`. El bloque reproduce los valores guardados en el libro. Donde el libro guarda una fórmula, como `=E2*F2`, muestra su resultado; solo se calculan productos de dos celdas de la misma hoja, y cualquier otra fórmula es un error al cargar el libro. La selección debe caber dentro de la ventana. Una sola celda se escribe sin rango, `seleccionar: B3`, y así aparece en el cuadro de nombres. Con `inmovilizar: 1` la hoja dibuja la fila 1 encima de la ventana y una línea gruesa debajo, como Inmovilizar paneles; `mostrar` empieza entonces después de las filas inmovilizadas, por ejemplo `mostrar: A6:B9`.

**Gráfica.** La ficha aporta los valores en el orden en que se deben ver.

```grafica
tipo: barras
titulo: Ventas por región
valores:
  - [Norte, 700]
  - [Sur, 1050]
```

Para enseñar un tipo de gráfico, el mismo bloque dibuja los demás, con sus ejes. Todos exigen `titulo`, que se ve encima, y `descripcion`, que lee quien no ve el gráfico; quien no lo ve recibe también una tabla con las mismas cifras. La ficha solo escribe datos: el bloque calcula posiciones, intervalos, porcentajes y cuartiles.

| `tipo` | Datos | Opciones propias |
|---|---|---|
| `columnas` | `categorias` y `series`, un mapa de nombre a números, de 1 a 3 | `horizontal: true` para barras, con la primera categoría abajo, como en Excel; `porcentaje: true` |
| `lineas` | `categorias` y `series`; `null` deja un hueco | `porcentaje: true` |
| `dispersion` | `puntos`, pares `[x, y]` | `tendencia: true` |
| `circular`, `anillo` | `valores`, hasta 5 pares | `etiquetas: [nombre, porcentaje]` |
| `combinado` | `categorias`, `columnas` y `linea`, con una serie cada una | `secundario: true` para el eje de la derecha; `porcentaje: true` escribe la línea en porcentaje |
| `histograma` | `datos` y `ancho` del intervalo | |
| `pareto` | `valores`, hasta 8 pares; el bloque los ordena y acumula | |
| `caja` | `datos`, de 1 a 4 listas con nombre | |
| `cascada` | `pasos`, `[nombre, número]`, con `total` al final de los que empiezan en cero | |

Opciones comunes: `ejes: {horizontal: Mes, vertical: Ventas, secundario: Meta}` escribe los títulos de los ejes; `minimo: 90` empieza el eje vertical en ese número, para enseñar un eje recortado; `etiquetas: true` escribe cada valor; `partes: [titulo, eje-vertical, leyenda]` numera esas partes sobre el dibujo y las nombra debajo en español e inglés; `botones: [status ▾]` dibuja los botones de campo de un gráfico dinámico. Las partes son `titulo`, `eje-vertical`, `eje-horizontal`, `eje-secundario`, `serie`, `etiqueta`, `cuadricula`, `leyenda`, `bigote-superior`, `caja`, `mediana`, `media`, `bigote-inferior` y `atipico`. Un rótulo que no cabe, una parte que el gráfico no tiene o dos números que se pisan son un error.

Con `fuente`, las cifras se comparan con un libro registrado, como en las barras. Con varias series, `valor` es una lista en su mismo orden; `dispersion` usa `x` e `y`, e `histograma` y `caja`, solo `valor`. `combinado` y `cascada` no la admiten, porque llevan cálculos.

```grafica
tipo: columnas
titulo: Meta y venta real
categorias: ['2026-01-01', '2026-02-01']
series: {target: [600, 650], actual: [500, 700]}
fuente: {datos: excel-ventas@1, pestana: Targets, etiqueta: month, valor: [target, actual]}
partes: [eje-vertical, leyenda]
descripcion: Dos grupos de dos columnas, la meta y la venta real de enero y febrero de 2026.
```

**Maquetas.** Dibujan una interfaz, una estructura, la memoria, unos datos o una terminal. Todas exigen `descripcion`: el texto que lee quien no ve la maqueta. No aparece en pantalla, porque el texto de la ficha ya explica la maqueta a quien la ve; lo mismo vale para `hoja`. Sin color, lo resaltado sigue marcado con texto, un borde o un símbolo.

Interfaz de una aplicación. `resaltar` marca una o varias zonas y muestra su nombre en español y en inglés. `valores` cambia lo que muestra cada zona, y `hoja` rellena la cuadrícula, con 8 columnas y 12 filas como mucho. Las pestañas de hoja marcan como activa la de `hoja.pestana` y llevan el botón del signo más: al final en Excel (Nueva hoja) y al principio en Google Sheets (Agregar hoja). En Google Sheets la barra de fórmulas muestra por sí sola lo que guarda la celda activa: la fórmula, si el libro registrado la tiene, o el valor. Con datos propios, escribe la fórmula en `valores`. Si escribes `valores.pestanas`, la lista debe incluirla. `elegir` marca en una zona con lista el elemento que el lector elige, que debe estar en `valores`; `hoja.inmovilizar` funciona como en el bloque `hoja`. `hoja.desde: A101` coloca la primera fila de `datos` en esa celda, sin escribir las filas vacías de encima. `hoja.ocultas: [4, 8]` oculta esas filas en la cuadrícula sin cambiar la numeración ni los datos. Una línea doble marca el salto y la descripción accesible enumera las filas ocultas. Elige números distintos dentro de la ventana y fuera de la selección y de las filas inmovilizadas. `hoja.relleno: true` dibuja el controlador de relleno, el cuadrito de la esquina inferior derecha de la selección. `hoja.propuesta: P4:P6` pinta en gris las celdas que Excel propone y aún no están escritas, como la vista previa de Relleno rápido; esas celdas deben verse en la ventana. `hoja.tabla: A1:I9` dibuja una tabla de Excel: la primera fila del rango lleva los encabezados con su botón de filtro (▾) y las demás alternan dos tonos; alguna de sus celdas debe verse. `hoja.lista: I10` dibuja en esa celda visible el botón de su lista (▾), como el total de una tabla al seleccionarlo. `hoja.filtro: G1` cambia por un embudo el botón de ese encabezado de `hoja.tabla`, porque su columna tiene un filtro; admite una lista, y las filas que aparta el filtro se escriben en `hoja.ocultas`. Para el formato condicional, `hoja.formato: {rojo: [I4], amarillo: [I3, I5]}` pinta esas celdas con el relleno claro y el texto oscuro de Excel, en `rojo`, `amarillo` o `verde`, cada uno con un borde distinto; `hoja.barras: I2:I9`, `hoja.escala: I2:I9` y `hoja.iconos: I2:I9` dibujan en ese rango de números las barras de datos, la escala de tres colores y las tres flechas, calculadas con los límites que Excel usa si no se cambian. `hoja.minigraficos: {celdas: D2:D3, datos: B2:C3, tipo: linea}` dibuja en cada celda vacía de `celdas` un minigráfico con los números de su fila; `tipo` es `linea`, `columna` o `ganancias`, `marcadores: true` pone un punto en cada dato e `igual: true` usa la misma escala en todo el grupo en lugar de una por celda. `hoja.avisos: [D4, D6]` dibuja en esas celdas el triángulo verde de la comprobación de errores. `hoja.flechas: [[B2, D2], [D2:D5, D6]]` dibuja las flechas azules de Rastrear precedentes y Rastrear dependientes: cada par va de la celda que se usa a la fórmula que la usa, a su derecha en la misma fila o debajo en la misma columna, y un rango lleva además un marco. `hoja.comentarios: [C4]` dibuja en esas celdas, arriba a la derecha, la marca de un comentario. `hoja.personas: {Leo: C3}` rodea con otro color la celda que cada persona tiene seleccionada en un libro compartido y le pone su nombre. `hoja.dinamica: A3:B7` dibuja una tabla dinámica con el aspecto de Excel: la primera columna del rango debe contener Etiquetas de fila; hasta esa fila llegan los encabezados, y Total general es la fila del total. Un rótulo que empieza por ⊟ abre un grupo, y los que lleva dentro se escriben con espacios delante. Etiquetas de columna ocupa también las celdas vacías de su derecha. El botón de un filtro, encima de la tabla dinámica, se dibuja con `hoja.lista`. Todo ello se dice en el texto alternativo. Si el texto de una celda no cabe en celular, la cuadrícula se desplaza en horizontal en lugar de partir la palabra. Si una zona no existe, el error enumera las válidas. Como en Excel, el rango seleccionado se ve como un bloque sombreado y el cuadro de nombres muestra la celda activa, la primera del rango. Las aplicaciones son `excel`; `google-sheets`, su ventana en el navegador (`nombre-del-archivo`, `menu`, `cuadro-de-nombre`, `barra-de-formulas`, `cuadricula` y `pestanas`); `google-sheets-rangos-con-nombre`, su panel Rangos con nombre (`nombre`, `rango` y `botones`); `google-sheets-menu`, uno de sus menús abierto (`menu`, `opcion` y `lista`, con `elegir` para el menú y la opción del submenú), como Formato > Número > Moneda; `google-sheets-monedas`, el cuadro de Moneda personalizada (`moneda`, `botones` y `lista`, con `elegir`); `google-sheets-resumen`, la cuadrícula con varias celdas seleccionadas y el botón Suma de abajo a la derecha (`cuadricula`, `pestanas`, `suma` y, si está abierta, `lista`, con `elegir`); `google-sheets-configuracion`, el cuadro Configuración en su apartado General (`configuracion-regional`, `zona-horaria`, `idioma-de-visualizacion` y `botones`); `excel-menu`, un botón de la cinta con su lista abierta (`cinta`, `boton` y `lista`, con `elegir` para la pestaña y la opción), como General ▾ en Inicio o Inmovilizar paneles en Vista; y `excel-mover-o-copiar`, el cuadro que se abre con clic derecho en una pestaña: título, la lista Antes de la hoja, la casilla Crear una copia y los botones Aceptar y Cancelar; `excel-pegado-especial`, el cuadro Pegado especial: la lista Pegar (`pegar`, con `elegir`), la casilla Transponer y los botones; y `excel-buscar-y-reemplazar`, el cuadro Buscar y reemplazar en su pestaña Reemplazar: `pestanas-del-cuadro`, los cuadros `buscar` y `reemplazar-con` con su rótulo, el botón `boton-opciones` (Opciones >>), las casillas de `opciones` y los `botones`; `excel-crear-tabla`, el cuadro Crear tabla de Insertar > Tabla o Ctrl+T: el `rango` con la pregunta ¿Dónde están los datos de la tabla?, la casilla `encabezados` y los botones; `excel-diseno-de-tabla`, la pestaña Diseño de tabla de la cinta: `cinta` (con `elegir`), el cuadro `nombre-de-tabla`, el botón `cambiar-tamano` y las casillas de `opciones` (Fila de encabezado, Fila de totales, Filas con bandas, Botón de filtro). Para ordenar y filtrar están `excel-filtro`, el menú del botón ▾ de un encabezado: `orden`, `borrar`, `condiciones`, `submenu`, la lista de `valores` y los `botones`; `excel-autofiltro-personalizado`: la `columna`, la `primera-condicion`, la `union` con Y u O, la `segunda-condicion` y los botones; `excel-diez-mejores`, el cuadro Autofiltro de las diez mejores, con `mostrar`; `excel-ordenar`, el cuadro de Datos > Ordenar: `botones-de-nivel`, la casilla `encabezados`, el `primer-nivel` y el `segundo-nivel`; `excel-advertencia-al-ordenar`, el aviso que sale al ordenar una sola columna de un bloque, con su `accion`; y `excel-filtro-avanzado`, el cuadro de Datos > Avanzadas: la `accion`, el `rango-de-la-lista`, el `rango-de-criterios`, `copiar-a` y la casilla `registros-unicos`. Para limpiar datos están `excel-quitar-duplicados`, el cuadro de Datos > Quitar duplicados: `botones-de-seleccion`, la casilla `encabezados` y una casilla por columna en `columnas`; y `excel-texto-en-columnas`, el asistente de Datos > Texto en columnas, que solo dibuja las zonas que escribas del paso que enseñas: `tipo` en el paso 1, `separadores` en el 2, `formato` y `destino` en el 3, y la `vista-previa`. Para la validación de datos están `excel-validacion-de-datos`, el cuadro de Datos > Validación de datos, que también dibuja solo las zonas que escribas: `permitir`, `casillas`, `datos`, `minimo`, `maximo`, `fecha-inicial`, `fecha-final`, `origen` y `formula` en Configuración, y `estilo`, `titulo` y `mensaje-de-error` en Mensaje de error; `excel-aviso-de-validacion`, el aviso que rechaza un valor, con su `mensaje`; y `excel-lista-en-celda`, una `celda` con su `lista` abierta. Para el formato condicional están `excel-regla-para-resaltar`, los cuadros de Reglas para resaltar celdas: `instruccion`, `valor` y `formato`; `excel-nueva-regla-de-formato`: los `tipos-de-regla` (con `elegir`), la `formula` y el `boton-formato`; y `excel-administrador-de-reglas`: `mostrar`, las `acciones` y hasta dos reglas, `regla-1` con su `rango-1` y `regla-2` con su `rango-2`. Para las tablas dinámicas están `excel-crear-tabla-dinamica`, el cuadro de Insertar > Tabla dinámica: `rango`, `destino` y `ubicacion`, que con otra `barra-de-titulo` y sin `destino` sirve para Cambiar origen de datos; `excel-campos-de-tabla-dinamica`, el panel Campos de tabla dinámica: la lista `campos`, que se dibuja si la escribes, y las áreas `filtros`, `columnas`, `filas` y `valores`, que se dibujan siempre; `excel-menu-contextual`, el menú del botón derecho en una `celda` o en otro `elemento`, como una pestaña o una columna de un gráfico: `menu` y, si lo escribes, `submenu`; `excel-agrupar`, el cuadro Agrupar para fechas: `comienzo`, `final` y la lista `por`; `excel-campo-calculado`: `nombre`, `formula` y `campos`; `excel-insertar-segmentacion`, el cuadro que pregunta los `campos`; `excel-segmentacion`, los `botones` de un `campo`; y `excel-escala-de-tiempo`: el `campo` de fecha, el `nivel` y los `periodos`. Para los gráficos están `excel-insertar-grafico`, el cuadro Insertar gráfico, que solo dibuja las zonas que escribas: los `tipos`, el `subtipo` y las `series` de un gráfico combinado; `excel-elementos-de-grafico`, la lista del botón + junto al gráfico: `elementos` y, si lo escribes, `submenu`; `excel-panel-de-formato`, el panel que da formato a una parte: `titulo`, `seccion` y `opciones`; y `excel-crear-minigraficos`: `rango-de-datos` y `ubicacion`. Para las Herramientas para análisis están `excel-complementos`, el cuadro que activa complementos, con un cuadrito por cada uno en `complementos`; `excel-analisis-de-datos`, la lista `funciones` de Datos > Análisis de datos; y `excel-regresion`: `rango-y`, `rango-x`, `rotulos` y, si la escribes, `salida`. Para importar datos están `excel-guardar-como`, el cuadro que guarda un archivo: `carpeta`, `nombre-de-archivo`, `tipo` y, si la escribes, `nueva-carpeta`; `excel-importar-texto`, la vista previa de un archivo de texto: `origen`, `delimitador`, `deteccion`, `vista-previa` y, en el cuadro Combinar archivos, `archivo-de-ejemplo`; `excel-navegador`, con los `objetos` de un libro o una base de datos y la `vista-previa` del elegido; `excel-consultas-y-conexiones`, el panel con la `lista` de lo importado; `excel-origen-de-datos`, el cuadro Configuración de origen de datos: `ambito` y `origenes`; `excel-conectar-base-de-datos`, que solo dibuja las zonas que escribas: `servidor` y `base-de-datos`, `dsn`, o `usuario` y `contrasena`, que se escribe con puntos; y `excel-editor-de-power-query`, la ventana donde se transforman: `cinta`, `boton`, `pasos` y, si los escribes, la `lista` de un botón, el `menu` de una columna, el panel de `consultas`, la barra de `formula`, el `nombre` de la consulta y la barra de `estado`. Su vista previa no va en `hoja`, porque no tiene letras de columna: se escribe en `vista`, junto a `valores`, con hasta 6 `columnas`, hasta 12 `filas` y, si quieres, `elegir`, el nombre de una columna o una lista. `vista: {columnas: {order_id: entero, country: texto}, filas: [[107, null]], elegir: country}` dibuja el icono de cada tipo; los tipos son `texto`, `entero`, `decimal`, `moneda`, `porcentaje`, `fecha`, `fecha-hora`, `logico`, `cualquiera` y `tabla`. Un valor vacío se escribe `null`, y Error se ve como un fallo salvo en una columna de texto. Los cuadros que abre ese editor son `excel-tipo-con-configuracion-regional`: `tipo-de-datos` y `configuracion-regional`; `excel-filtrar-filas`, el de una condición del filtro: `columna`, `condicion`, `valor`, `clase-de-valor` para el botón a su izquierda y `lista` si está abierto; `excel-columna-personalizada`: `nombre`, `formula` y `columnas-disponibles`; `excel-columna-condicional`: `nombre`, `clausula-1`, `clausula-2` si la escribes, y `de-lo-contrario`; `excel-reemplazar-valores`: `valor-que-buscar`, `reemplazar-con` y `opciones`; `excel-agrupar-por`: `modo`, `agrupacion`, `nombre`, `operacion`, `columna` y, con Uso avanzado, `segunda-agregacion`; `excel-combinar-consultas`: las columnas de `primera-tabla` y `segunda-tabla`, con `elegir` para la que las une, `tipo-de-combinacion` y `coincidencias`; `excel-anexar`: `cantidad`, `primera-tabla` y `segunda-tabla`; `excel-columna-dinamica`: `columna-de-valores` y, si la escribes, `funcion`; `excel-editor-avanzado`, con el `codigo` línea a línea; `excel-administrar-parametros`: `lista`, `nombre`, `tipo`, `valores-sugeridos` y `valor-actual`; y `excel-importar-datos`, el cuadro de Cerrar y cargar en…: `como` y `donde`. Para el modelo de datos están `excel-crear-relacion`, el cuadro de Datos > Relaciones > Nuevo: `tabla`, `columna`, `tabla-relacionada` y `columna-relacionada`; `excel-administrar-relaciones`, la lista de las que hay: `acciones`, `estado`, `tabla` y `tabla-relacionada`, con un elemento por relación en las tres últimas; `excel-configuracion-de-campo-de-valor`, el cuadro que elige la cuenta de una tabla dinámica: `nombre-del-origen`, `nombre-personalizado`, `pestanas-del-cuadro` y la lista `resumir`; `excel-medida`, el cuadro de Power Pivot > Medidas > Nueva medida: `tabla`, `nombre`, `descripcion`, `comprobar`, `formula`, `mensaje` y `categoria`; y `excel-power-pivot`, la ventana de Power Pivot: `cinta`, `boton`, `lista`, `barra-de-formulas`, `area-de-calculo`, con un elemento por medida, `tablas`, con una pestaña por tabla, y `estado`. Esa ventana enseña las filas de una tabla con `vista`, como el editor pero sin iconos de tipo, o el diagrama con `modelo`, junto a `valores`. `modelo: {tablas: {tSales: [order_id, customer_id], tCustomers: [customer_id, name]}, relaciones: [[tSales.customer_id, tCustomers.customer_id]]}` dibuja una caja por tabla y una línea por relación. Admite de 1 a 5 tablas, con nombres de hasta 16 caracteres y de 1 a 6 columnas cada una. Cada relación se escribe desde el lado que repite valores, que lleva un asterisco, hasta el que no, que lleva un 1, y la flecha apunta al primero. Todas las relaciones salen de una misma tabla, que queda en el centro; con una sola relación, las dos tablas van una al lado de la otra. Para los dashboards están `excel-tablero`, una hoja con su `titulo`, la `fecha`, hasta tres tarjetas, `tarjeta-1`, `tarjeta-2` y `tarjeta-3`, los botones de una `segmentacion`, el `grafico` y un `pie`, que solo dibuja lo que escribas; `excel-tarjeta`, una tarjeta de KPI con sus partes por separado, `nombre`, `cifra`, `meta` y `diferencia`, para poder señalarlas; `excel-conexiones-de-informe`, el cuadro que elige qué tablas dinámicas obedecen a una segmentación, con un elemento por tabla en `nombre` y en `hoja`; y `excel-mover-grafico`, el cuadro que lleva un gráfico a otra hoja, con las opciones en `destino` y la hoja elegida en `hoja`. Cada tarjeta de `excel-tablero` es una lista: el nombre, la cifra, que sale en grande, y lo que la acompaña. Su gráfico se escribe en `grafica`, junto a `valores`, con los mismos campos que el bloque `grafica`: `grafica: {tipo: columnas, titulo: Ventas, categorias: [enero], series: {ventas: [500]}, descripcion: Una columna de 500.}`. Para el análisis de hipótesis están `excel-buscar-objetivo`, el cuadro Buscar objetivo, con `definir-la-celda`, `con-el-valor` y `cambiando-la-celda`; `excel-estado-de-la-busqueda`, su respuesta, con el `mensaje`, el `valor-del-objetivo` y el `valor-actual`; `excel-administrador-de-escenarios`, con la lista de `escenarios` (con `elegir`), sus botones en `acciones`, las `celdas-cambiantes` y el `comentario` del elegido; `excel-agregar-escenario`, con `nombre`, `celdas-cambiantes`, `comentario` y `proteger`; `excel-valores-del-escenario`, con un elemento por celda cambiante en `valores`; `excel-resumen-del-escenario`, con el `tipo` de informe y las `celdas-de-resultado`; `excel-tabla-de-datos`, con `celda-de-entrada-fila` y `celda-de-entrada-columna`; `excel-solver`, el cuadro Parámetros de Solver, con `objetivo`, `para`, `variables`, `restricciones` (una por elemento), `acciones`, `no-negativas` y `metodo`; `excel-agregar-restriccion`, con `referencia`, `relacion` y `restriccion`; y `excel-resultados-de-solver`, con el `mensaje` y las `opciones`. Para revisar fórmulas están `excel-evaluar-formula`, con la `referencia` y la `evaluacion`, escrita como una lista de partes seguidas en la que `elegir` subraya la que se calcula después; `excel-comprobacion-de-errores`, con la `celda` y su fórmula, la `explicacion` y las `acciones`; y `excel-aviso`, un `mensaje` con sus `botones`. Para proteger, compartir y vincular libros están `excel-formato-de-celdas`, con sus pestañas en `pestanas-del-cuadro` (con `elegir`) y las `opciones` de la elegida; `excel-proteger-hoja`, con la `contrasena` y los `permisos`; `excel-proteger-estructura`, con la `contrasena` y las `opciones` Estructura y Ventanas; `excel-contrasena`, el cuadro que pide una, tanto al ponerla como al abrir el libro: cambian la `barra-de-titulo`, el `mensaje` y la `advertencia`; `excel-informacion`, la página Archivo > Información, con `menu-archivo`, el nombre del `libro`, un `boton` y su `lista`; `excel-compartir`, con las `personas`, el `permiso` (con `elegir`), el `mensaje` y, si hace falta, quién tiene ya `acceso`; `excel-comentario`, la tarjeta de una `celda`, con un elemento por mensaje en `conversacion`, el cuadro de `respuesta` y el `menu` de sus tres puntos; `excel-historial-de-versiones`, con una entrada por versión en `versiones` (con `elegir`) y sus `acciones`; y `excel-vinculos-de-libro`, con los `libros` de origen y el `menu` de sus tres puntos. Para las macros están `excel-grabar-macro`, con el `nombre`, la `tecla`, `guardar-en` y la `descripcion`; `excel-macro`, el cuadro Macro, con la `lista` de macros (con `elegir`) y sus `botones`; `excel-barra-de-mensajes`, la barra que sale al abrir un libro con macros, con el `mensaje` y su `boton`; `excel-editor-de-vba`, el Editor de Visual Basic, con el `proyecto`, un elemento por carpeta, hoja o módulo, el título de la `ventana` y el `codigo`, un elemento por línea, que conserva sus espacios; el `menu` abierto se escribe en `lista`, y los cuadros `objeto` y `procedimiento` solo salen si los escribes; `excel-disenador-de-formularios`, con lo que lleva el `formulario`, el cuadro de `herramientas`, el control `elegido` y sus `propiedades`; y `excel-formulario`, el mismo formulario en marcha, con la `etiqueta`, el `cuadro-de-texto` y el `boton`. Para Office Scripts están `excel-grabar-acciones`, el panel que anota las `acciones` mientras grabas; `excel-script`, el panel de un script, con su `nombre` y sus `botones`; y `excel-editor-de-codigo`, con el `nombre`, el `codigo`, un elemento por línea, y, si los escribes, las `pestanas-del-editor` y el `mensaje` de abajo. Para Power Automate están `power-automate-crear-flujo`, el cuadro que crea un flujo: los `desencadenadores` de uno instantáneo, o `a-partir-de`, `repetir-cada` y `en-estos-dias` de uno programado; `power-automate-flujo`, con el `nombre-de-flujo`, el `desencadenador`, las `acciones` en orden y, si lo escribes, el `estado` de la prueba; `power-automate-ejecutar-script`, los campos de esa acción: `ubicacion`, `biblioteca`, `archivo` y `script`; y `power-automate-periodicidad`, los del desencadenador con horario: `intervalo`, `frecuencia`, `zona-horaria`, `hora-de-inicio`, `en-estos-dias`, `a-estas-horas` y `en-estos-minutos`. `hoja.letra: {negrita: [A1], cursiva: [A1]}` pone esas celdas visibles en negrita o en cursiva. Como en Excel, los números, las fechas y las horas van a la derecha de la celda; el texto, a la izquierda; y TRUE, FALSE y los errores, en el centro. También en el bloque `hoja`. La vista lo decide por el valor escrito, y una cifra con ceros delante, como 00123, ya cuenta como texto. `hoja.texto: [A2]` marca las demás celdas visibles cuya cifra se guarda como texto, como la que devuelve RIGHT. En cualquier aplicación, `apagar` pone en gris los elementos de una lista que no se pueden usar, por ejemplo `apagar: {menu: [Eliminar]}`; tienen que estar en `valores` y no ser el elegido. Un campo de estos cuadros que no escribas sale vacío, como al abrirlo en Excel. El panel `excel-campos-de-tabla-dinamica` admite además `pestanas-del-panel`, Activo y Todos, que solo salen cuando el resumen lee el modelo. Los rótulos son los del cuadro de Excel en español (Reemplazar con, Reemplazar todos), no los de la ayuda traducida. Las casillas solo se dibujan si las escribes, como al pulsar Opciones >>; escribe entonces también `boton-opciones: Opciones <<`. En `excel-menu` la lista es opcional, para un botón que actúa sin abrirla, como Relleno rápido en Datos. Una zona sin valor ni valor por defecto no se dibuja ni se describe. Cada aplicación nueva se añadirá cuando su tecnología se reescriba.

```interfaz
app: excel
resaltar: cuadro-de-nombres
valores:
  barra-de-formulas: =B2*2
hoja:
  datos: [[Producto, Precio], [Lápiz, 5]]
  mostrar: A1:B2
  seleccionar: B2
descripcion: El cuadro de nombres muestra B2, la celda seleccionada.
```

Diagrama de cajas anidadas (`contenedor`), de árbol (`arbol`) o de pasos unidos por flechas (`flujo`). En los dos primeros, `dentro` indica el nodo que contiene a otro. En un flujo, cada flecha es `[desde, hasta, rótulo]` y une pasos consecutivos.

```diagrama
tipo: flujo
nodos:
  - {id: fuente, rotulo: hola.cbl}
  - {id: programa, rotulo: Programa}
  - {id: salida, rotulo: 'Hola, mundo'}
flechas:
  - [fuente, programa, compilar]
  - [programa, salida, ejecutar]
descripcion: El compilador convierte el código fuente en un programa que se ejecuta.
```

Memoria. Una casilla por valor, con su índice desde `desde`, que vale 0 si se omite. `fuera` muestra posiciones sin casilla, justo antes o después de las casillas, y `grupos` les pone nombre.

```memoria
casillas: [H, o, l, a]
grupos: [{nombre: texto, desde: 0, hasta: 3}]
resaltar: [1]
fuera: [4]
descripcion: La palabra ocupa las casillas 0 a 3. La posición 4 no existe.
```

Datos antes y después de una operación. Con `operacion`, la última tabla es el resultado. `resaltar` admite `filas` contadas desde 1, `columnas` por nombre y `celdas` como `[fila, columna]`.

```datos
tablas:
  - {nombre: ventas, columnas: [producto, importe], filas: [[Lápiz, 5], [Cuaderno, 20]], resaltar: {filas: [2]}}
  - {nombre: resultado, columnas: [producto, importe], filas: [[Cuaderno, 20]]}
operacion: importe > 10
descripcion: El filtro conserva solo la venta de más de 10.
```

Terminal. Cada línea es `escribe`, lo que teclea el lector, o `muestra`, lo que responde el programa. `indicador` vale `$` si se omite. La terminal de una `receta` se genera sola: no la copies.

```terminal
lineas:
  - escribe: cobc -x hola.cbl
  - escribe: ./hola
  - muestra: Hola, mundo
descripcion: Compilas el programa y lo ejecutas.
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

1. Para añadir una ficha a un grupo existente, crea su carpeta si es necesario y añade solo el archivo nuevo. El grupo ya tiene una definición. No repitas las cabeceras de tecnología o de grupo. Su `orden` la coloca entre las fichas publicadas, que ocupan 10, 20, 30…; con un orden mayor que el de la última va al final.
2. Para un grupo nuevo, copia `_group.md` y `definicion.md` como en cualquier otro curso. Las ampliaciones se ordenan por `orden` después del material histórico.
3. En SQL usa `content/analisis-de-datos/sql/`. El generador crea la segunda ubicación en Lenguajes con la misma identidad, favorito y borrador. La opción `sql probar` abre el editor SQLite. El resultado de lectura lo escribe el autor. El selector de seis dialectos y los resultados calculados del temario original continúan bajo el [contrato SQL](../sql-sdd.md).
4. En los ocho lenguajes compilados puedes combinar ejemplos copiables, tablas y gráficos. Para ejecutar un proyecto se conserva su flujo de revisión específico, con sus archivos, entradas y límites por ejercicio.

Para cambiar el código, las órdenes o la salida de una ficha especializada usa su fuente original. El validador protege sus rutas y las ubicaciones secundarias.

### Capa didáctica de una ficha especializada

Una ficha especializada pasa al contrato desde cero con un Markdown que lleva **su mismo ID**: `content/lenguajes/java/introduccion/definicion.md` es la capa de esa ficha de Java. En SQL, la definición de un grupo tiene el ID del grupo, así que la capa de `sql/select` es `content/analisis-de-datos/sql/select/definicion.md`.

```markdown
---
ensena: java
terminos: [Java]
referencia: https://docs.oracle.com/javase/specs/jls/se21/html/jls-1.html
---
```

- La cabecera admite solo `ensena`, `terminos`, `referencia`, `anticipa` y `requiere`. El título, el lugar en el menú, la búsqueda y la práctica siguen en la fuente del curso; `titulo`, `orden`, `busqueda` y `practica` son errores.
- El cuerpo tiene todas las secciones de §4 y sus maquetas. No usa `probar`.
- Cada ejemplo de la fuente se cita una vez, en `## Ejemplo [clave]` con la misma clave y un bloque `receta`. La clave es el final del ID del ejemplo: `ejemplo` en `java/introduccion/definicion/ejemplo`, `todas-las-columnas` en `sql/select/todas-las-columnas`.

```receta
clave: ejemplo
```

- La receta dibuja el código y «Ejecutar en tu entorno» igual que la ficha histórica, con sus archivos, descargas y práctica en el navegador si el curso la tiene. En SQL dibuja el selector de los seis dialectos, la variante, «Probar en SQLite» y la descarga de datos.
- `### Resultado` empieza con lo que se ve al ejecutarla: una terminal con las órdenes y la salida esperada o, en SQL, la tabla que devuelve SQLite (hasta 20 filas). Debajo va tu explicación. Cuando la salida esperada es un diagnóstico y no un texto exacto, la terminal lo resume.
- Si el ejemplo histórico no sirve para enseñar, cámbialo en su fuente y vuelve a verificarlo con el flujo de ese lenguaje. La capa nunca copia código.

`content:generate` escribe la página de la ficha, y en SQL también su ubicación en Lenguajes, con `ContentNote` dentro de `CourseRecipes`. Esa envoltura aporta los componentes del curso al bloque `receta`, así que solo las páginas de las capas los cargan. Sin ella, la receta da un error al dibujarse. Recibe la página del generador del curso solo si sigue intacta; los generadores de los cursos omiten desde entonces esa página. Para revertir, borra la capa, ejecuta `content:generate` y después el generador del curso, por ejemplo `npm run prepare:java`.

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

Las fichas que ya existían pueden llevar `plantilla: curso`. Con esta opción se conserva la presentación original, el código literal y las claves históricas de los ejemplos. Conserva las claves como `[1]` cuando edites esos ejercicios. En algunas fichas la leyenda aparece tras `### Resultado · ` y la salida usa un bloque `text` para conservar los espacios. Para pasar una ficha al contrato desde cero quita esa línea, añade `ensena`, `terminos` y `referencia`, escribe todas las secciones y usa `### Resultado` sin leyenda. Verifica de nuevo los ejemplos. Los nuevos archivos empiezan directamente con [ficha.md](../../plantillas/ficha.md).

Algunas fichas proporcionan el ejemplo con el que se abre el editor de Python o R. En ellas mantén la clave del ejemplo y el bloque marcado `probar` aunque quites `plantilla: curso`. La validación indica la ruta y la clave si falta el código inicial. HTTPX conserva la diferencia entre el programa que se muestra y el que ejecuta el editor.

Para una representación o un motor todavía sin registrar consulta la [guía de extensiones](extensiones.md).

## Revisión de autor

Para comprobar un grupo con las reglas de la [auditoría](07-didactica.md#7-auditoría-automática), ejecuta `npm run content:audit -- excel/libro-hojas-y-celdas`. Sustituye el curso y el grupo por los tuyos. También puedes indicar un área, una tecnología o una ficha, como `excel/libro-hojas-y-celdas/definicion`. Cada error indica el archivo, la línea y la regla.
- Las fichas con `plantilla: curso` aparecen como pendientes.
- Los avisos A6 señalan palabras que quizá no se entienden.
- `content:review` es el nombre anterior del comando y sigue funcionando.

**Cifras que salen de un libro.** Si una tabla de `datos` copia filas de un libro registrado, declara la pestaña en `fuente`. La auditoría comprueba que cada fila esté en el libro.

```datos
tablas:
  - nombre: ventas
    fuente: excel-ventas@1/Sales
    columnas: [order_id, amount]
    filas: [[101, 200], [102, 300]]
descripcion: Dos ventas copiadas de la pestaña Sales.
```

Una gráfica puede declarar la columna que da nombre a cada barra y la que se suma. Con `filtro`, solo se suman las filas que cumplen esos valores.

```grafica
tipo: barras
titulo: Ventas completadas por canal
valores:
  - [Online, 800]
  - [Store, 400]
fuente: {datos: excel-ventas@1, pestana: Sales, etiqueta: channel, valor: amount, filtro: {status: completed}}
```

**Salidas comprobadas en el motor.** Después de ejecutar un ejemplo con código, registra su salida en `_salidas.json`, junto a `_technology.md`. Muestra esa misma salida en `### Resultado` con un bloque `text` o `terminal`. Si el código o el resultado cambian sin actualizar el registro, la auditoría falla.

```json
{
  "motor": "Python 3.12",
  "salidas": {
    "tablas/total/ejemplo": {"codigo": "print(3 + 5)", "salida": "8"}
  }
}
```

Antes de publicar, repasa la [revisión de cada ficha](07-didactica.md#8-revisión-de-cada-ficha). El validador comprueba la estructura. Que la ficha se entienda requiere leerla como alguien que empieza de cero.

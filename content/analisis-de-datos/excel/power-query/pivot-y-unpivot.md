---
titulo: Anular dinamización de columnas
orden: 90
busqueda: [despivotar, normalizar columnas, unpivot, anular dinamización, de ancho a largo, atributo y valor]
ensena: anular-dinamizacion
terminos: [anular la dinamización, Anular dinamización de columnas]
requiere: [analisis-de-datos/excel/power-query/tipos-y-encabezados, analisis-de-datos/excel/power-query/elegir-columnas]
referencia: https://support.microsoft.com/es-es/excel/unpivot-columns-power-query
---

## Qué aprenderás

A pasar de varias columnas con la misma clase de dato a una sola.

## Para qué sirve

La hoja Targets tiene, para cada mes, una columna con la meta y otra con lo vendido. Es cómoda de leer. Pero una tabla dinámica quiere una columna que diga qué es cada número y otra con todos los números.

## Idea intuitiva

En el boletín del colegio cada materia es una columna. Para apuntar las notas en tarjetas sueltas, haces una por nota y copias en ella el alumno y la materia. Lo que era un encabezado pasa a estar escrito en la tarjeta.

```datos
tablas:
  - nombre: 'boletín'
    columnas: ['alumno', 'matemáticas', 'lengua']
    filas: [['Ana', 8, 9], ['Luis', 6, 7]]
    resaltar: {columnas: [matemáticas, lengua]}
  - nombre: 'tarjetas'
    columnas: ['alumno', 'materia', 'nota']
    filas: [['Ana', 'matemáticas', 8], ['Ana', 'lengua', 9], ['Luis', 'matemáticas', 6], ['Luis', 'lengua', 7]]
    resaltar: {columnas: [materia]}
descripcion: El boletín tiene dos filas, Ana con 8 en matemáticas y 9 en lengua, y Luis con 6 y 7. En tarjetas son cuatro filas. Ana matemáticas 8, Ana lengua 9, Luis matemáticas 6 y Luis lengua 7.
```

## Definición precisa

**Anular la dinamización** (Unpivot) de unas columnas es convertir sus encabezados en datos. Cada número pasa a tener su propia fila, con dos columnas nuevas:

- Atributo (Attribute): el encabezado de donde venía.
- Valor (Value): el número.

Las demás columnas se repiten en cada fila. Las dos órdenes principales se distinguen por las columnas que eliges antes:

- Anular dinamización de columnas (Unpivot Columns) convierte las columnas elegidas.
- Anular dinamización de otras columnas (Unpivot Other Columns) convierte todas menos las elegidas.

Según la ayuda de Power Query, si mañana llega una columna nueva, las dos la convierten también. Una tercera orden toca solo las elegidas y deja las nuevas como están (Unpivot Only Selected Columns).

## Ejemplo [1] · Pasar las metas a filas

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: consultas.xlsx - Excel
  barra-de-formulas: '600'
  pestanas: ['pedidos', 'completados', 'clientes', 'Sales', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['month', 'target', 'actual']
    - ['01/01/2026', '600', '500']
    - ['01/02/2026', '650', '700']
  pestana: Targets
  mostrar: A1:C3
  seleccionar: B2
  tabla: A1:C3
descripcion: La hoja Targets con dos meses. El 01/01/2026 la meta es 600 y lo vendido 500. El 01/02/2026 la meta es 650 y lo vendido 700.
```

month es el mes, escrito con su primer día: 01/02/2026 es el 1 de febrero. target es la meta y actual, lo que se vendió.

Mira si tu hoja tiene una cuarta columna, difference, de la práctica de las columnas calculadas. Si está, haz clic derecho en la letra D y elige la orden que borra la columna (Eliminar, Delete). Si la dejas, también se convertirá en filas.

1. En consultas.xlsx, en la hoja Targets, haz clic en A2 y pulsa Datos > De una tabla o rango. En Nombre escribe metas y pulsa Entrar.
2. Haz clic en el icono de tipo de month, elige Fecha y reemplaza el paso actual.
3. Haz clic derecho en el encabezado month y elige Anular dinamización de otras columnas:

```interfaz
app: excel-editor-de-power-query
resaltar: menu
valores:
  cinta: ['Archivo', 'Inicio', 'Transformar', 'Agregar columna', 'Vista']
  boton: 'Cerrar y cargar'
  menu: ['Quitar otras columnas', 'Anular dinamización de columnas', 'Anular dinamización de otras columnas']
  nombre: 'metas'
  pasos: ['Origen', 'Tipo cambiado']
elegir: {cinta: 'Inicio', menu: 'Anular dinamización de otras columnas'}
vista:
  columnas: {month: fecha, target: entero, actual: entero}
  filas:
    - ['01/01/2026', 600, 500]
    - ['01/02/2026', 650, 700]
  elegir: 'month'
descripcion: El editor con la consulta metas, las columnas month, target y actual, y dos filas. month está elegida y su menú, resaltado, tiene Anular dinamización de otras columnas elegido.
```

4. Haz doble clic en el encabezado Atributo, escribe medida y pulsa Entrar. Haz lo mismo con Valor y escribe importe.
5. En Inicio, pulsa Cerrar y cargar.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: consultas.xlsx - Excel
  barra-de-formulas: 'target'
  pestanas: ['meses', 'metas', 'Sales', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['month', 'medida', 'importe']
    - ['01/01/2026', 'target', '600']
    - ['01/01/2026', 'actual', '500']
    - ['01/02/2026', 'target', '650']
    - ['01/02/2026', 'actual', '700']
  pestana: metas
  mostrar: A1:C5
  seleccionar: B2
  tabla: A1:C5
descripcion: La hoja nueva metas con cuatro filas. 01/01/2026 target 600, 01/01/2026 actual 500, 01/02/2026 target 650 y 01/02/2026 actual 700.
```

Dos meses por dos columnas son cuatro filas. target y actual, que eran encabezados, ahora son datos de la columna medida. Con ellos puedes filtrar, agrupar o hacer una tabla dinámica.

```interfaz
app: excel-consultas-y-conexiones
resaltar: lista
valores:
  pestanas-del-panel: ['Consultas', 'Conexiones']
  lista: ['febrero · 5 filas cargadas.', 'meses · 8 filas cargadas.', 'metas · 4 filas cargadas.']
elegir: {pestanas-del-panel: 'Consultas'}
descripcion: Las tres últimas consultas del panel. febrero tiene 5 filas cargadas, meses 8 y metas 4.
```

La figura muestra solo las tres últimas consultas del panel.

## Comprueba

Imagina que Targets gana una columna forecast (previsión) con un número en cada mes. ¿Cuántas filas tendrá metas después de actualizar?

### Respuesta

2 meses × 3 columnas = 6 filas. Elegiste month y convertiste todas las demás. forecast es una más, así que también pasa a filas, sin tocar la consulta.

## Error frecuente

Elegir month y pulsar Anular dinamización de columnas, sin «otras». Se convierte la columna que querías conservar:

```datos
tablas:
  - nombre: 'la orden equivocada'
    columnas: ['target', 'actual', 'Atributo', 'Valor']
    filas: [['600', '500', 'month', '01/01'], ['650', '700', 'month', '01/02']]
    resaltar: {columnas: [Atributo, Valor]}
descripcion: Quedan dos filas. target y actual siguen siendo columnas. Atributo dice month en las dos filas y Valor tiene las fechas.
```

La figura escribe las fechas sin el año. Borra ese paso con su X y repite con «otras columnas».

## Nota

Un hueco no llega a tener fila. Si faltara el número de actual en febrero, saldrían tres filas y no cuatro. Por eso conviene contar: meses por columnas. Si salen menos filas, falta algún dato.

## Para recordar

Elige lo que se queda quieto y convierte el resto.

¿Tus encabezados son meses, tiendas o años? Seguramente deberían ser datos.

## Ejercicio

Una panadería apunta lo que vende cada día:

```datos
tablas:
  - nombre: 'ventas'
    columnas: ['producto', 'lun', 'mar', 'mié']
    filas: [['pan', 10, 12, 9], ['leche', 5, 4, 6]]
descripcion: Pan, 10 el lunes, 12 el martes y 9 el miércoles. Leche, 5, 4 y 6.
```

1. ¿Qué columna eliges y qué orden usas para que cada venta tenga su fila?
2. ¿Cuántas filas salen? Escribe las dos primeras.
3. Agrupas el resultado por la columna de los días y sumas los números. ¿Qué total sale cada día?

### Solución

1. Eliges producto y usas Anular dinamización de otras columnas.
2. 2 productos × 3 días = 6 filas. Las dos primeras son pan, lun, 10 y pan, mar, 12.
3. lun 15, mar 16 y mié 15. Suman 46, como los seis números de la tabla.

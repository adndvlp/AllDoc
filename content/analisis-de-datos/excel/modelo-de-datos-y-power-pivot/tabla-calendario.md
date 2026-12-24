---
titulo: Tabla de calendario
orden: 40
busqueda: [calendar table, date dimension, tabla de fechas, tabla calendario, marcar como tabla de fechas]
ensena: tabla-de-calendario
terminos: [tabla de calendario, tablas de calendario, tabla calendario]
requiere: [analisis-de-datos/excel/modelo-de-datos-y-power-pivot/esquema-estrella, analisis-de-datos/excel/modelo-de-datos-y-power-pivot/claves-relaciones-y-cardinalidad, analisis-de-datos/excel/tablas-de-excel/definicion, analisis-de-datos/excel/libro-hojas-y-celdas/tipos-de-datos-y-formatos, analisis-de-datos/excel/fechas-y-horas/definicion, analisis-de-datos/excel/fechas-y-horas/year-month-y-day, analisis-de-datos/excel/tablas-de-excel/columna-calculada-y]
referencia: https://support.microsoft.com/en-US/excel/understand-and-create-date-tables-in-power-pivot-in-excel
---

## Qué aprenderás

A crear una tabla con todos los días del año y unirla con tus pedidos.

## Para qué sirve

¿En cuántos días de enero no hubo ningún pedido? La tabla tSales no lo dice. Tiene una fila por pedido, y un día sin pedidos no está en ninguna fila. No puedes contar lo que no aparece.

## Idea intuitiva

Una agenda solo tiene los días en que anotaste algo. El calendario de la pared los tiene todos. Con los dos juntos ves también los días libres.

```datos
tablas:
  - nombre: 'agenda'
    columnas: ['día', 'cita']
    filas: [['2 de junio', 'dentista'], ['4 de junio', 'taller']]
  - nombre: 'calendario y agenda'
    columnas: ['día', 'cita']
    filas: [['1 de junio', 'libre'], ['2 de junio', 'dentista'], ['3 de junio', 'libre'], ['4 de junio', 'taller']]
    resaltar: {filas: [1, 3]}
descripcion: La agenda tiene dos citas. El 2 de junio, dentista, y el 4 de junio, taller. Al juntarla con el calendario salen cuatro días. El 1 y el 3 de junio, resaltados, están libres.
```

## Definición precisa

Una **tabla de calendario** (calendar table o date table) es una tabla de dimensiones con una fila por día. Cumple tres reglas:

1. Tiene todos los días, del 1 de enero del primer año al 31 de diciembre del último, sin saltos.
2. No repite ninguno. Así la fecha es su clave principal.
3. Son fechas de verdad, no texto, y no llevan hora.

Las demás columnas sirven para agrupar: el año, el mes o el día de la semana.

## Ejemplo [1] · Crear calendario

Todos los pedidos son de 2026, así que basta con ese año.

1. En modelo.xlsx, haz clic en la pestaña Sales y pulsa el botón + (Nueva hoja), a la derecha de las pestañas. Haz doble clic en la pestaña nueva, escribe Calendar (calendario) y pulsa Entrar.
2. En A1 escribe `date` (fecha). En A2 escribe esta fórmula, que da el 1 de enero:

```excel
=DATE(2026,1,1)
```

3. Los otros 364 días se escriben de una vez. Haz clic en el cuadro de nombres, a la izquierda de la barra de fórmulas, escribe A3:A366 y pulsa Entrar. Queda elegido todo ese rango.
4. Escribe esta fórmula y no pulses Entrar todavía. Suma un día a la celda de encima:

```excel
=A2+1
```

5. Pulsa Ctrl+Entrar (Ctrl+Enter). La fórmula se escribe en todas las celdas elegidas, y en cada una mira a la celda que tiene encima.

Si ves números como 46024, son fechas sin formato. Con el rango elegido, abre la lista de formatos de la pestaña Inicio (Home) y elige Fecha corta (Short Date).

6. Haz clic en A2 y pulsa Ctrl+T. El cuadro propone `=$A$1:$A$366` y tiene marcado que la tabla lleva encabezados. Pulsa Aceptar. Ponle a la tabla el nombre tCalendar, como en la ficha «Tablas de Excel».
7. En B1 escribe `year` (año) y en B2, la primera fórmula. En C1 escribe `month` (mes) y en C2, la segunda:

```excel
=YEAR([@date])
=MONTH([@date])
```

Cada fórmula baja sola hasta la fila 366. Si ves fechas de 1905 o de 1900 en lugar de años y meses, solo falla el formato. Escribe B2:C366 en el cuadro de nombres, pulsa Entrar y elige el primero de la lista de formatos (General).

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: modelo.xlsx - Excel
  barra-de-formulas: '=YEAR([@date])'
  pestanas: ['Sales', 'Calendar', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['date', 'year', 'month']
    - ['01/01/2026', '2026', '1']
    - ['02/01/2026', '2026', '1']
    - ['03/01/2026', '2026', '1']
  pestana: Calendar
  mostrar: A1:C4
  seleccionar: B2
  tabla: A1:C4
descripcion: Las primeras filas de la hoja Calendar. Los encabezados son date, year y month. Debajo están el 1, el 2 y el 3 de enero de 2026, los tres con el año 2026 y el mes 1. B2 está elegida.
```

La figura muestra solo los tres primeros días. Aquí las fechas van en este orden: día, mes y año. Tu Excel puede ponerlas en otro.

No ordenes nunca esta tabla: cada fecha se calcula con la celda de encima.

8. Une la tabla con los pedidos. Pulsa Datos > Relaciones y el botón de crear una relación (Nuevo, New). Arriba, el lado «varios»: tSales con order_date, la fecha del pedido. Abajo, el lado «uno»: tCalendar con date. Pulsa Aceptar y cierra la lista de relaciones:

```interfaz
app: excel-crear-relacion
resaltar: [tabla, columna, tabla-relacionada, columna-relacionada]
valores:
  tabla: 'tSales'
  columna: 'order_date'
  tabla-relacionada: 'tCalendar'
  columna-relacionada: 'date'
  botones: ['Aceptar', 'Cancelar']
descripcion: El cuadro Crear relación. Arriba, la tabla es tSales y la columna externa, order_date. Abajo, la tabla relacionada es tCalendar y la columna relacionada principal, date.
```

### Resultado

En la hoja Calendar, haz clic en A1 y pulsa Ctrl+↓. Llegas a A366, que tiene el 31/12/2026: son 365 días.

En la vista de diagrama (Diagram View) de Power Pivot, la estrella tiene tres puntas:

```interfaz
app: excel-power-pivot
resaltar: diagrama
valores:
  cinta: ['Archivo', 'Inicio', 'Diseñar', 'Avanzadas']
  boton: 'Vista de diagrama'
elegir: {cinta: 'Inicio'}
modelo:
  tablas:
    tCustomers: [customer_id, name, country]
    tProducts: [product_id, product_name, category]
    tCalendar: [date, year, month]
    tSales: [order_id, order_date, customer_id, product_id, amount]
  relaciones: [[tSales.customer_id, tCustomers.customer_id], [tSales.product_id, tProducts.product_id], [tSales.order_date, tCalendar.date]]
descripcion: La vista de diagrama. En el centro, tSales. Alrededor, tCustomers, unida por customer_id, tProducts, unida por product_id, y tCalendar, unida por order_date y date. Cada línea tiene un 1 junto a la dimensión y un asterisco junto a tSales.
```

Los ocho pedidos tienen su día en tCalendar. Ya puedes contestar la pregunta del principio: enero tiene 31 filas y en 3 hay pedidos, así que quedan 28 días sin ninguno.

Guarda el libro.

## Comprueba

Imagina que tCalendar acabara el 31 de enero. ¿Qué pedidos de esta tabla se quedarían sin día? ¿Cuánto suman?

```datos
tablas:
  - nombre: 'tSales'
    columnas: ['order_id', 'order_date', 'amount']
    filas: [[101, '05/01/2026', 200], [102, '10/01/2026', 300], [103, '20/01/2026', 600], [104, '02/02/2026', 300], [105, '05/02/2026', 100], [106, '05/02/2026', 200], [107, '10/02/2026', 300], [108, '15/02/2026', 100]]
descripcion: Los ocho pedidos con su fecha e importe. 101, 5 de enero, 200. 102, 10 de enero, 300. 103, 20 de enero, 600. 104, 2 de febrero, 300. 105, 5 de febrero, 100. 106, 5 de febrero, 200. 107, 10 de febrero, 300. 108, 15 de febrero, 100.
```

### Respuesta

Los cinco de febrero, del 104 al 108. Suman 1000: 300 + 100 + 200 + 300 + 100. En un resumen por meses quedarían aparte, sin mes. Por eso la tabla cubre el año entero.

## Error frecuente

Tener fechas con hora en los pedidos. El 5 de enero a las 14:30 no es igual que el 5 de enero a las 0:00, que es lo que hay en el calendario. La relación se crea, pero ese pedido no encuentra su día. Añade a la tabla de pedidos una columna sin la hora, con `=INT([@order_date])`, dale formato de fecha y une por ella.

## Nota

En la ventana de Power Pivot, la pestaña Diseñar (Design) tiene un botón para decir cuál es tu calendario (Marcar como tabla de fechas, Mark as Date Table). Te pide la columna de las fechas, date. Solo hace falta para algunos cálculos que comparan un periodo con otro.

## Para recordar

Los pedidos dicen cuándo pasó algo. El calendario dice también cuándo no pasó nada.

Antes del primer pedido de 2027, añade debajo los días de ese año.

## Ejercicio

Una academia da un curso de septiembre de 2025 a junio de 2026. Quieres una tabla de calendario para sus clases.

1. ¿En qué día empieza la tabla y en qué día acaba?
2. ¿Cuántas filas de días tiene? Ninguno de los dos años es bisiesto.
3. Si la fecha de A2 la escribes con DATE, ¿qué escribes en A2 y qué rango eliges para rellenar el resto?

### Solución

1. Empieza el 1 de enero de 2025 y acaba el 31 de diciembre de 2026. Son años enteros, aunque el curso ocupe solo una parte de cada uno.
2. Son 730: 365 + 365.
3. En A2, `=DATE(2025,1,1)`. El resto es A3:A731, porque la fila 1 es el encabezado y los 730 días van de la fila 2 a la 731.

---
titulo: Actualizar un dashboard
orden: 40
busqueda: [report layout, refresh, dashboard maintenance, actualización, fecha de actualización]
ensena: actualizar-dashboard
terminos: [actualizar un dashboard, fecha de los datos]
requiere: [analisis-de-datos/excel/dashboards-y-reportes/diseno-de-un-dashboard, analisis-de-datos/excel/dashboards-y-reportes/interactividad, analisis-de-datos/excel/tablas-dinamicas/actualizar-y-cambiar-origen, analisis-de-datos/excel/importacion-y-conexiones/actualizar-y-administrar-conexiones, analisis-de-datos/excel/fechas-y-horas/today-y-now]
referencia: https://support.microsoft.com/es-es/excel/refresh-pivottable-data
---

## Qué aprenderás

A poner al día todas las piezas de un dashboard y a decir hasta qué día llegan sus datos.

## Para qué sirve

Entra un pedido de 50. La tarjeta dice ahora 1250, la tabla dinámica sigue en 1200 y las columnas del gráfico suman 1200. ¿A cuál le crees? Cada pieza se pone al día de una manera, y es fácil que una se quede atrás.

## Idea intuitiva

En el estadio, el marcador cambia solo con cada gol. En la calle, un bar tiene el resultado en una pizarra, y alguien lo escribe con tiza. Por eso pone también hasta qué minuto llega.

```datos
tablas:
  - nombre: 'el mismo partido'
    columnas: ['dónde', 'goles', 'cambia', 'hasta']
    filas: [['estadio', '2-1', 'solo', 'min. 75'], ['pizarra', '1-1', 'a mano', 'min. 60']]
descripcion: El mismo partido en dos sitios. El marcador del estadio cambia solo y dice 2-1, hasta el minuto 75. La pizarra se cambia a mano y dice 1-1, hasta el minuto 60.
```

La pizarra no miente: en el minuto 60 iban 1-1. Quien la lee sabe que después pudo haber más goles.

## Definición precisa

**Actualizar un dashboard** es poner al día todas sus piezas. No todas lo hacen igual:

- Las fórmulas se calculan solas cuando cambia una celda que leen.
- Un gráfico hecho con celdas se vuelve a dibujar en cuanto cambian esas celdas.
- Las tablas dinámicas, y los gráficos dinámicos que salen de ellas, suelen esperar a que pulses Actualizar todo (Refresh All), en la pestaña Datos (Data). Es el mismo botón que pone al día las conexiones.
- Un número o un texto escrito a mano se queda igual hasta que alguien lo cambia.

La **fecha de los datos** es el último día que está en los datos. Se escribe a la vista, junto al título. No es el día en que abres el libro.

## Ejemplo [1] · Actualizar el tablero

1. En tablero.xlsx, abre la hoja de ventas (Sales) y haz clic en A10, debajo del último pedido de la tabla tSales. Escribe este pedido completado, de la columna A a la I. Pasa de una celda a la siguiente con la tecla de tabulación (Tab) y, al final, pulsa Entrar:

```datos
tablas:
  - nombre: 'Fila 10 de tSales'
    columnas: ['columna', 'encabezado', 'escribe']
    filas: [['A', 'order_id', 109], ['B', 'order_date', '2026-02-16'], ['C', 'customer_id', 'C5'], ['D', 'product_id', 'P3'], ['E', 'quantity', 1], ['F', 'unit_price', 50], ['G', 'status', 'completed'], ['H', 'channel', 'Store'], ['I', 'amount', 50]]
descripcion: Los nueve datos del pedido nuevo. order_id 109, order_date 2026-02-16, customer_id C5, product_id P3, quantity 1, unit_price 50, status completed, channel Store y amount 50.
```

2. Haz clic en la pestaña Tablero. Las tarjetas ya han cambiado: Vendido dice 1250, Pedidos dice 7 y la diferencia con la meta es 0%.
3. Haz clic en la pestaña Canales, la de las dos tablas dinámicas. Lo normal es que, en la tabla Por estado, completed (completados) siga en 1200. Si ya dice 1250, tu Excel las actualiza solo. En la pestaña Datos (Data), pulsa Actualizar todo (Refresh All). Las dos tablas dinámicas se ponen al día a la vez: completed pasa a 1250, y los dos totales, de 2100 a 2150.
4. Vuelve a Tablero y mira el gráfico. Enero llega a 500 y febrero, a 700: siguen sumando 1200. Sale de la hoja Targets, donde la venta de febrero es un número escrito a mano. Ve a Targets, escribe 750 en C3 y pulsa Entrar. Son los 700 de antes más los 50 del pedido, que es de febrero y está completado.
5. En A3 de Tablero escribe hasta qué día llegan los datos: Datos hasta el 16/02/2026. Es la fecha del último pedido.

### Resultado

```interfaz
app: excel-tablero
resaltar: fecha
valores:
  titulo: 'Ventas completadas'
  fecha: ['Enero y febrero de 2026', 'Datos hasta el 16/02/2026']
  tarjeta-1: ['Vendido', '1250', 'Meta: 1250', '0%']
  tarjeta-2: ['Pedidos', '7']
  tarjeta-3: ['Ticket promedio', '178.57']
grafica:
  tipo: columnas
  titulo: Meta y venta de cada mes
  categorias: ['2026-01-01', '2026-02-01']
  series: {target: [600, 650], actual: [500, 750]}
  descripcion: Dos grupos de dos columnas. En enero, la meta (target) llega a 600 y la venta (actual) a 500. En febrero, la meta llega a 650 y la venta a 750.
descripcion: 'La hoja Tablero al día. Debajo del título está el periodo y, después, la línea resaltada Datos hasta el 16/02/2026. Las tarjetas dicen Vendido 1250, con Meta: 1250 y 0%, Pedidos 7 y Ticket promedio 178.57. En el gráfico, la venta de febrero sube hasta 750.'
```

Lo vendido sale en tres sitios, y ahora los tres dicen lo mismo:

```datos
tablas:
  - nombre: 'ventas completadas'
    columnas: ['dónde', 'antes', 'ahora']
    filas: [['tarjeta Vendido', 1200, 1250], ['hoja Canales', 1200, 1250], ['gráfico, Targets', 1200, 1250]]
descripcion: Las ventas completadas en tres sitios. En la tarjeta Vendido, en la fila completed de la hoja Canales y en el gráfico, que sale de la hoja Targets, antes sumaban 1200 y ahora suman 1250.
```

En la hoja Canales es la fila completed. En el gráfico son sus dos meses: 500 + 750 son 1250.

El periodo de A2 también está escrito a mano. Si el pedido fuera de marzo, tendrías que cambiarlo y añadir la meta de marzo.

El ticket promedio es 1250 ÷ 7. En tu celda puede tener más o menos decimales.

## Comprueba

Imagina, sin tocar el libro, que el pedido 107 deja de estar pendiente y pasa a completed. Es de febrero y vale 300. ¿Qué piezas cambian solas? ¿Qué tendrías que hacer tú?

### Respuesta

Cambian solas las tarjetas. Vendido sube a 1550, un 24 % por encima de la meta. Pedidos sube a 8, y el ticket promedio, a 193.75.

Te toca pulsar Actualizar todo para las tablas dinámicas y escribir 1050 (750 + 300) en C3 de Targets para el gráfico. La fecha de los datos no cambia: el último pedido sigue siendo el del día 16.

## Error frecuente

Poner `=TODAY()` como fecha del dashboard. Lo abres en abril y dice abril, aunque el último pedido sea de febrero. Parece recién actualizado y no lo está.

La causa: TODAY y NOW dicen cuándo se calculó la hoja, no hasta cuándo llegan los datos. Escribe la fecha del último dato.

## Nota

Excel también puede buscar esa fecha. En una celda vacía, `=MAX(tSales[order_date])` da la del último pedido, esté completado o no. Si la celda muestra un número como 46069, ponle formato de fecha. Después escribe esa fecha en A3.

## Para recordar

Antes de compartirlo, quita los filtros y busca la misma cifra en dos piezas. Si no coincide, una se quedó atrás o no cuenta lo mismo.

## Ejercicio

Una biblioteca tiene este tablero. La tarjeta es una fórmula. El gráfico es un gráfico dinámico. En la tabla de préstamos, el último es del 4 de marzo de 2026:

```interfaz
app: excel-tablero
resaltar: [fecha, tarjeta-1]
valores:
  titulo: 'Préstamos de libros'
  fecha: 'Datos hasta el 28/02/2026'
  tarjeta-1: ['Préstamos', '340']
grafica:
  tipo: columnas
  titulo: 'Préstamos por sala'
  categorias: ['infantil', 'adultos']
  series: {préstamos: [120, 190]}
  descripcion: Dos columnas. La sala infantil llega a 120 y la de adultos, a 190.
descripcion: El tablero de la biblioteca. Debajo del título dice Datos hasta el 28/02/2026. Una tarjeta dice Préstamos 340. El gráfico, Préstamos por sala, muestra infantil 120 y adultos 190.
```

1. ¿Qué dos cosas se han quedado atrás? ¿Cómo lo sabes?
2. ¿Qué pulsas para arreglar el gráfico?
3. ¿Qué fecha escribes?

### Solución

1. El gráfico: 120 + 190 = 310, y la tarjeta dice 340. Le faltan 30 préstamos. Y la fecha: dice 28 de febrero y ya hay préstamos de marzo.
2. Actualizar todo, en la pestaña Datos.
3. Datos hasta el 04/03/2026.

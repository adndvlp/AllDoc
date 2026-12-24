---
titulo: Segmentadores y escala de tiempo
orden: 70
busqueda: [slicer, timeline, botones de filtro]
ensena: segmentacion-de-datos
terminos: [segmentación de datos, segmentaciones de datos, Segmentación de datos, segmentadores, Segmentadores, escala de tiempo]
requiere: [analisis-de-datos/excel/tablas-dinamicas/definicion]
referencia: https://support.microsoft.com/es-es/Excel/get-started/use-slicers-to-filter-data
---

## Qué aprenderás

A filtrar una tabla dinámica con botones que quedan a la vista.

## Para qué sirve

Enseñas el resumen de ventas a otras personas. Te piden ver solo lo vendido por internet, después solo lo de la tienda y después todo. Abrir una lista cada vez es lento, y quien mira no sabe qué filtro está puesto.

## Idea intuitiva

En un ascensor pulsas el botón de un piso y queda encendido: cualquiera ve adónde vas. Aquí los botones son los valores de un campo, y solo se cuentan los datos del botón encendido.

```interfaz
app: excel-segmentacion
resaltar: botones
valores:
  campo: tienda
  botones: [norte, sur]
elegir: {botones: sur}
descripcion: Un cuadro con el título tienda y dos botones, norte y sur. Está pulsado sur. Arriba a la derecha hay un botón para borrar el filtro.
```

## Definición precisa

Una **segmentación de datos** (slicer) es un cuadro colocado sobre la hoja, con un botón por cada valor de un campo. Al pulsar un botón, la tabla dinámica se calcula solo con los datos de ese valor. Algunos la llaman segmentador.

Una **escala de tiempo** (timeline) hace lo mismo con las fechas: eliges años, trimestres, meses o días.

## Ejemplo [1] · Filtrar canal

1. Haz clic en la pestaña Resumen, la hoja de la ficha «Tablas dinámicas», y luego en A4. Debe tener status (estado) en Filas, Suma de amount (importe) en Valores y ningún filtro. Si no la tienes, créala como en esa ficha.
2. En la pestaña Insertar (Insert) de la cinta, pulsa Segmentación de datos (Slicer):

```interfaz
app: excel-menu
resaltar: boton
valores:
  cinta: [Archivo, Inicio, Insertar, Fórmulas, Datos]
  boton: Segmentación de datos
elegir: {cinta: Insertar}
descripcion: La pestaña Insertar elegida en la cinta. Debajo, resaltado, el botón Segmentación de datos.
```

3. Marca el cuadrito de channel (canal) y pulsa Aceptar (OK):

```interfaz
app: excel-insertar-segmentacion
resaltar: campos
valores:
  campos: [☐ order_id, ☐ order_date, ☐ customer_id, ☐ product_id, ☐ quantity, ☐ unit_price, ☐ status, ☑ channel, ☐ amount]
descripcion: El cuadro para insertar una segmentación, con un cuadrito por cada campo de tSales. Solo channel está marcado. Abajo, Aceptar y Cancelar.
```

4. Sobre la hoja aparece un cuadro titulado channel. Pulsa Online (por internet):

```interfaz
app: excel-segmentacion
resaltar: botones
valores:
  campo: channel
  botones: [Online, Store]
elegir: {botones: Online}
descripcion: La segmentación de channel con sus dos botones, Online y Store. Está pulsado Online.
```

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  pestanas: [Resumen, Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - [Etiquetas de fila, Suma de amount]
    - [cancelled, '600']
    - [completed, '800']
    - [Total general, '1400']
  desde: A3
  pestana: Resumen
  mostrar: A3:B6
  seleccionar: A4
  dinamica: A3:B6
descripcion: La tabla dinámica filtrada por Online. Cancelled suma 600 y completed 800. El total general es 1400. No aparece pending.
```

Quedan los pedidos por internet: cancelled (cancelados) con 600 y completed (completados) con 800. En total, 1400. pending (pendientes) desaparece porque su único pedido es de la tienda.

El campo channel no está en ninguna área del panel. Una segmentación puede filtrar por un campo que el resumen no muestra.

## Comprueba

Pulsas Store (tienda). De la tienda hay tres pedidos: dos completados, de 300 y 100, y uno pendiente, de 300. ¿Qué filas y qué total verás?

### Respuesta

completed con 400, pending con 300 y un total general de 700. cancelled no aparece: en la tienda no se canceló nada.

## Error frecuente

Creer que los botones filtran todo el libro. Una segmentación solo actúa sobre las tablas dinámicas a las que está conectada; al crearla, es solo la que tenías elegida. Si haces otra tabla dinámica con los mismos datos, seguirá mostrando todo. Para conectarla, haz clic en la segmentación, abre la pestaña Segmentación (Slicer) de la cinta, pulsa Conexiones de informe (Report Connections) y marca la otra tabla dinámica.

## Nota

La escala de tiempo se crea desde otra pestaña. Con una celda de la tabla dinámica elegida, abre Analizar tabla dinámica (PivotTable Analyze) y pulsa Insertar escala de tiempo (Insert Timeline). Solo te ofrece los campos con fechas; marca uno y acepta:

```interfaz
app: excel-escala-de-tiempo
resaltar: periodos
valores:
  campo: order_date
  nivel: MESES ▾
  periodos: [ENE, FEB, MAR, ABR]
elegir: {periodos: ENE}
descripcion: Una escala de tiempo del campo order_date. El nivel es MESES. Debajo, los meses en fila, con ENE elegido. Arriba a la derecha está el botón para borrar el filtro.
```

Con el botón ▾ cambias entre años, trimestres, meses y días. Haz clic en un tramo para elegirlo, o arrastra para elegir varios seguidos.

## Para recordar

Si faltan pedidos en un resumen, mira primero si hay un botón pulsado.

Para elegir varios botones a la vez, mantén pulsada la tecla Ctrl.

## Ejercicio

1. Quita el filtro del canal con el botón Borrar filtro (Clear Filter), arriba a la derecha de la segmentación.
2. Haz clic en A4 y pulsa Insertar escala de tiempo en Analizar tabla dinámica. Marca order_date (fecha del pedido) y pulsa Aceptar.
3. En la escala de tiempo, haz clic en FEB (febrero).

Estos son los pedidos de febrero. ¿Qué filas y qué total salen?

```datos
tablas:
  - nombre: pedidos de febrero
    fuente: excel-ventas@1/Sales
    columnas: [order_id, status, amount]
    filas: [['104', completed, '300'], ['105', completed, '100'], ['106', completed, '200'], ['107', pending, '300'], ['108', completed, '100']]
descripcion: Cinco pedidos de febrero. Cuatro están completados, con 300, 100, 200 y 100, y uno está pendiente, con 300.
```

Al acabar, pulsa Borrar filtro en la escala de tiempo. Después haz clic en su borde y bórrala (tecla Supr). Haz lo mismo con la segmentación. Resumen vuelve a mostrar los tres estados.

### Solución

completed suma 300 + 100 + 200 + 100 = 700 y pending, 300. El total general es 1000. cancelled no aparece, porque el pedido cancelado es de enero.

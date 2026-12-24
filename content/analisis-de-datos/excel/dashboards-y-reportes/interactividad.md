---
titulo: Interactividad
orden: 30
busqueda: [dashboard slicer, report connections, conexiones de informe, botones]
ensena: dashboard-interactivo
terminos: [interactividad, interactivo, interactivos]
requiere: [analisis-de-datos/excel/dashboards-y-reportes/definicion, analisis-de-datos/excel/dashboards-y-reportes/tarjetas-kpi-y-metas, analisis-de-datos/excel/tablas-dinamicas/segmentadores-y-escala-de-tiempo, analisis-de-datos/excel/tablas-dinamicas/getpivotdata]
referencia: https://support.microsoft.com/es-es/excel/get-started/use-slicers-to-filter-data
---

## Qué aprenderás

A filtrar varias tablas dinámicas a la vez con los mismos botones.

## Para qué sirve

Enseñas dos resúmenes: las ventas por estado y las ventas por producto. Te piden ver solo lo vendido por internet. Filtras el primero, te olvidas del segundo y comparas dos números que no hablan de lo mismo.

## Idea intuitiva

Un interruptor puede encender varias lámparas, pero solo las que tienen el cable conectado a él. Las demás se quedan como estaban.

```datos
tablas:
  - nombre: 'un interruptor'
    columnas: ['lámpara', 'cable', 'al pulsar']
    filas: [['techo', 'sí', 'se enciende'], ['mesa', 'sí', 'se enciende'], ['pasillo', 'no', 'sigue igual']]
    resaltar: {filas: [3]}
descripcion: Tres lámparas y un interruptor. La del techo y la de la mesa tienen cable y se encienden al pulsar. La del pasillo, resaltada, no tiene cable y sigue igual.
```

## Definición precisa

Un **dashboard interactivo** deja que quien lo mira elija qué quiere ver, sin tocar las fórmulas. Para eso sirven las segmentaciones de datos y las escalas de tiempo, que filtran tablas dinámicas con un clic.

Una segmentación nueva solo filtra la tabla dinámica que tenías elegida al crearla. En el cuadro Conexiones de informe (Report Connections) eliges cuáles le obedecen: cada marca es un cable. Excel llama ahí «informe» a una tabla dinámica.

- Solo puedes conectar tablas dinámicas que tengan el mismo origen.
- Un gráfico dinámico obedece a los mismos botones que su tabla dinámica.
- Las fórmulas que leen la tabla original, como SUMIF, no obedecen a ningún botón.

## Ejemplo [1] · Controlar dos tablas dinámicas

Vas a practicar en una hoja aparte, sin tocar Tablero.

1. En tablero.xlsx, haz clic en la pestaña Sales y después en A2. En la pestaña Insertar (Insert) de la cinta, pulsa Tabla dinámica (PivotTable), deja elegida la hoja nueva (New Worksheet) y pulsa Aceptar (OK).
2. Haz doble clic en la pestaña de la hoja nueva, escribe Canales y pulsa Entrar. En el panel Campos de tabla dinámica, marca status (estado) y amount (importe).
3. Ponle un nombre para reconocerla después. Haz clic en A4 y abre la pestaña Analizar tabla dinámica (PivotTable Analyze) de la cinta. A la izquierda del todo está el campo Nombre de tabla dinámica (PivotTable Name), con un nombre que puso Excel. Bórralo, escribe Por estado y pulsa Entrar.
4. Vuelve a Sales, haz clic en A2 y pulsa otra vez Tabla dinámica en la pestaña Insertar. Esta vez elige Hoja de cálculo existente (Existing Worksheet). En el campo Ubicación (Location) escribe Canales!D3, la celda donde empezará, y pulsa Aceptar:

```interfaz
app: excel-crear-tabla-dinamica
resaltar: [destino, ubicacion]
valores:
  rango: 'tSales'
  destino: ['○ Nueva hoja de cálculo', '◉ Hoja de cálculo existente']
  ubicacion: 'Canales!D3'
descripcion: El cuadro para crear la tabla dinámica. El campo Tabla o rango dice tSales. Está elegida la opción Hoja de cálculo existente y el campo Ubicación dice Canales!D3. Abajo, Aceptar y Cancelar.
```

5. En el panel, marca product_id (producto) y amount. Haz clic en D4 y ponle el nombre Por producto, como en el paso 3.
6. Haz clic en A4, en la tabla Por estado. En la pestaña Insertar, pulsa Segmentación de datos (Slicer), marca channel (canal) y pulsa Aceptar. Si el cuadro de botones tapa las tablas, arrástralo hacia la derecha.
7. Pulsa Online (por internet). El total de Por estado baja de 2100 a 1400. El de Por producto sigue en 2100: no está conectada.
8. Con el cuadro de botones todavía elegido, abre la pestaña Segmentación (Slicer) de la cinta y pulsa Conexiones de informe. Marca el cuadrito de Por producto y pulsa Aceptar:

```interfaz
app: excel-conexiones-de-informe
resaltar: nombre
valores:
  barra-de-titulo: 'Conexiones de informe (channel)'
  nombre: ['☑ Por estado', '☑ Por producto']
  hoja: ['Canales', 'Canales']
  botones: ['Aceptar', 'Cancelar']
descripcion: El cuadro Conexiones de informe de la segmentación channel. En la columna Nombre están las dos tablas dinámicas, Por estado y Por producto, las dos marcadas. En la columna Hoja, las dos dicen Canales. Abajo, Aceptar y Cancelar.
```

### Resultado

```datos
tablas:
  - nombre: 'Por estado, en A3:B6'
    columnas: ['Etiquetas de fila', 'Suma de amount']
    filas: [['cancelled', 600], ['completed', 800], ['Total general', 1400]]
    resaltar: {filas: [3]}
  - nombre: 'Por producto, en D3:E7'
    columnas: ['Etiquetas de fila', 'Suma de amount']
    filas: [['P1', 500], ['P2', 600], ['P3', 300], ['Total general', 1400]]
    resaltar: {filas: [4]}
descripcion: 'Las dos tablas dinámicas con Online pulsado. Por estado: cancelled 600 y completed 800, total general 1400. Por producto: P1 500, P2 600 y P3 300, total general 1400. Los dos totales están resaltados.'
```

Las dos muestran ahora los mismos cinco pedidos, los de Online. Un solo clic ha filtrado las dos.

## Comprueba

Pulsas Store (tienda). Estos son los tres pedidos de la tienda:

```datos
tablas:
  - nombre: 'Store, en la hoja Sales'
    columnas: ['producto', 'estado', 'importe']
    filas: [['P2', 'completed', 300], ['P3', 'completed', 100], ['P2', 'pending', 300]]
descripcion: Tres pedidos. Uno de P2, completado, de 300. Uno de P3, completado, de 100. Uno de P2, pendiente, de 300.
```

¿Qué filas y qué total muestra cada tabla dinámica? ¿Y si solo estuviera conectada la primera?

### Respuesta

- Por estado: completed 400 y pending 300. Total, 700.
- Por producto: P2 600 y P3 100. Total, 700.

Si solo estuviera conectada la primera, la segunda seguiría enseñando los tres productos y un total de 2100.

## Error frecuente

Esperar que cambien también las tarjetas de la hoja Tablero. Pulsas Online y Vendido sigue en 1200. No está roto: esa cifra sale de SUMIF, que lee la tabla tSales entera. Los botones filtran las tablas dinámicas, no los datos.

Para que una tarjeta siga a los botones, su número tiene que salir de una tabla dinámica conectada:

```excel
=GETPIVOTDATA("amount",Canales!$A$3,"status","completed")
```

Con Online pulsado da 800. En tu tablero deja la fórmula de Vendido como está, porque ahí quieres las ventas de todos los canales.

## Nota

Una segmentación controla también tablas dinámicas que están en otra hoja. Por eso muchos dashboards enseñan solo los botones y los gráficos, y dejan las tablas dinámicas aparte.

## Para recordar

Si dos resúmenes cuentan lo mismo y sus totales dejan de coincidir al pulsar un botón, mira primero las conexiones.

## Ejercicio

Una tienda de plantas tiene dos locales, uno en el norte y otro en el sur. En marzo vendieron 900 entre los dos. La tarjeta y el gráfico de su tablero salen de dos tablas dinámicas con el mismo origen. Alguien ha pulsado Norte:

```interfaz
app: excel-tablero
resaltar: segmentacion
valores:
  titulo: 'Plantas, marzo'
  tarjeta-1: ['Vendido', '900']
  segmentacion: ['Norte', 'Sur']
elegir: {segmentacion: 'Norte'}
grafica:
  tipo: columnas
  titulo: 'Vendido por producto'
  categorias: ['macetas', 'semillas']
  series: {vendido: [300, 200]}
  descripcion: Dos columnas. Macetas llega a 300 y semillas, a 200.
descripcion: El tablero de la tienda de plantas. Una tarjeta dice Vendido 900. La segmentación tiene los botones Norte y Sur, y está pulsado Norte. El gráfico, Vendido por producto, muestra macetas 300 y semillas 200.
```

1. ¿Qué pieza no obedece al botón? ¿Cómo lo sabes?
2. ¿Qué número debería mostrar?
3. ¿Qué harías para arreglarlo?

Al acabar, vuelve a la hoja Canales de tablero.xlsx y pulsa Borrar filtro (Clear Filter), arriba a la derecha del cuadro de botones. Los dos totales vuelven a 2100.

### Solución

1. La tarjeta. Sus 900 son lo que vendieron los dos locales juntos. El gráfico sí obedece: sus columnas suman 300 + 200 = 500, menos que 900.
2. Debería mostrar 500, lo que vendió el norte.
3. Hacer clic en la segmentación, abrir la pestaña Segmentación de la cinta y pulsar Conexiones de informe. Ahí, marcar la tabla dinámica de la que sale la tarjeta.

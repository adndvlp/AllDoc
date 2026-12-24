---
titulo: Actualizar y cambiar origen
orden: 80
busqueda: [refresh pivot, change source, origen de datos]
ensena: actualizar-tabla-dinamica
terminos: [actualizar, Actualizar, Cambiar origen de datos, origen de una tabla dinámica]
requiere: [analisis-de-datos/excel/tablas-dinamicas/definicion, analisis-de-datos/excel/libro-hojas-y-celdas/gestion-de-hojas]
referencia: https://support.microsoft.com/es-ES/Excel/change-the-source-data-for-a-pivottable
---

## Qué aprenderás

A poner al día una tabla dinámica cuando cambian sus datos.

## Para qué sirve

Llega un pedido nuevo y lo apuntas en la tabla de ventas. Abres el resumen y sigue igual que antes. Si alguien decide con ese número, decide con datos viejos.

## Idea intuitiva

Una tabla dinámica es como una foto de los datos. Si después entra alguien en la sala, en la foto no aparece. Tienes que hacer otra.

```datos
tablas:
  - nombre: datos
    columnas: [tienda, importe]
    filas: [[norte, 40], [sur, 25], [sur, 10]]
    resaltar: {filas: [3]}
  - nombre: resumen de antes
    columnas: [tienda, suma]
    filas: [[norte, 40], [sur, 25]]
  - nombre: resumen actualizado
    columnas: [tienda, suma]
    filas: [[norte, 40], [sur, 35]]
    resaltar: {celdas: [[2, suma]]}
descripcion: En los datos hay una fila nueva, resaltada, de la tienda sur con 10. El resumen de antes dice que sur suma 25. El resumen actualizado dice 35.
```

## Definición precisa

- El **origen de una tabla dinámica** (source data) es la tabla o el rango del que lee los datos.
- **Actualizar** (Refresh) hace que lea otra vez ese mismo origen y repita las cuentas.
- **Cambiar origen de datos** (Change Data Source) hace que lea otra tabla u otro rango.

Lo normal es que tengas que pedirlo tú. Algunas versiones recientes de Excel ya actualizan solas las tablas dinámicas nuevas.

## Ejemplo [1] · Agregar un registro

Vas a añadir un pedido, así que trabajas con la copia de los datos y con un resumen aparte.

1. Haz clic en la pestaña SalesCopy, la copia de Sales. Si no la tienes, copia la hoja Sales y ponle ese nombre. Haz clic en A2. Sus encabezados deben llevar el botón ▾; si no lo llevan, pulsa Ctrl+T y acepta para convertirla en tabla.
2. En la pestaña Insertar (Insert) de la cinta, pulsa Tabla dinámica (PivotTable). En el cuadro verás otro nombre en lugar de tSales: es el que Excel puso a la tabla al copiar la hoja. Deja elegida la opción de una hoja nueva (New Worksheet) y pulsa Aceptar (OK).
3. Haz doble clic en la pestaña de la hoja nueva, escribe ResumenCopy y pulsa Entrar. En el panel, marca status (estado) y amount (importe). completed (completados) suma 1200 y el total general es 2100.
4. Vuelve a SalesCopy. En A10, debajo del último pedido, escribe 109 y pulsa la tecla de tabulación (Tab) para pasar a B10. Sigue igual hasta la columna I con los datos de este pedido:

```datos
tablas:
  - nombre: pedido nuevo, fila 10
    columnas: [columna, encabezado, escribe]
    filas:
      - [A, order_id, 109]
      - [B, order_date, 2026-02-16]
      - [C, customer_id, C5]
      - [D, product_id, P3]
      - [E, quantity, 1]
      - [F, unit_price, 50]
      - [G, status, completed]
      - [H, channel, Store]
      - [I, amount, 50]
descripcion: Los nueve datos del pedido nuevo. order_id 109, order_date 2026-02-16, customer_id C5, product_id P3, quantity 1, unit_price 50, status completed, channel Store y amount 50.
```

5. Tras el último dato, pulsa Entrar. La tabla crece y el pedido queda dentro:

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  cinta: [Archivo, Inicio, Insertar, Fórmulas, Datos]
  barra-de-formulas: '50'
  pestanas: [Resumen, Sales, ResumenCopy, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - [status, channel, amount]
    - [completed, Online, '200']
    - [completed, Store, '300']
    - [cancelled, Online, '600']
    - [completed, Online, '300']
    - [completed, Store, '100']
    - [completed, Online, '200']
    - [pending, Store, '300']
    - [completed, Online, '100']
    - [completed, Store, '50']
  desde: G1
  pestana: SalesCopy
  mostrar: G1:I10
  seleccionar: I10
  tabla: A1:I10
descripcion: Las tres últimas columnas de SalesCopy. La fila 10 tiene el pedido nuevo, completed, Store y 50, y ya lleva el tono de la tabla.
```

6. Haz clic en la pestaña ResumenCopy. Casi siempre completed sigue en 1200. Haz clic con el botón derecho en B4 y elige Actualizar.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '600'
  pestanas: [Resumen, Sales, ResumenCopy, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - [Etiquetas de fila, Suma de amount]
    - [cancelled, '600']
    - [completed, '1250']
    - [pending, '300']
    - [Total general, '2150']
  desde: A3
  pestana: ResumenCopy
  mostrar: A3:B7
  seleccionar: B4
  dinamica: A3:B7
descripcion: La tabla dinámica de ResumenCopy después de actualizar. Cancelled suma 600, completed 1250 y pending 300. El total general es 2150.
```

completed pasa de 1200 a 1250 y el total general, de 2100 a 2150: los 50 del pedido 109. cancelled (cancelados) y pending (pendientes) no cambian. Si ya viste 1250 antes de pulsar, tu Excel actualiza solo.

## Comprueba

En SalesCopy cambias el importe del pedido 109 de 50 a 80. Tu Excel no actualiza solo. ¿Cuánto dice completed al volver a ResumenCopy? ¿Y después de pulsar Actualizar?

### Respuesta

Primero 1250, el número de la última lectura. Después de actualizar, 1200 + 80 = 1280.

## Error frecuente

Actualizar una tabla dinámica cuyo origen es un rango fijo, como `$A$1:$I$9` (los signos $ los pone Excel). Si el pedido nuevo está en la fila 10, queda fuera de ese rango. Actualizar vuelve a leer las filas de la 1 a la 9, y el total no cambia. Con una tabla de Excel no pasa, porque crece con cada fila que escribes debajo.

## Nota

Para cambiar el origen, haz clic en la tabla dinámica y abre la pestaña Analizar tabla dinámica (PivotTable Analyze). Pulsa Cambiar origen de datos, escribe el rango o el nombre de la tabla y pulsa Aceptar. Aquí el origen nuevo es la tabla tSales:

```interfaz
app: excel-crear-tabla-dinamica
valores:
  barra-de-titulo: Cambiar origen de datos de tabla dinámica
  rango: tSales
  botones: [Aceptar, Cancelar]
descripcion: El cuadro Cambiar origen de datos de tabla dinámica. El campo Tabla o rango dice tSales. Abajo están Aceptar y Cancelar.
```

## Para recordar

Antes de enviar un resumen, actualízalo y compara su total con la suma de la columna original.

Hay un atajo para actualizar la tabla dinámica en la que estás (Alt+F5).

## Ejercicio

Un compañero hizo una tabla dinámica con sus gastos. Este es su origen:

```interfaz
app: excel-crear-tabla-dinamica
valores:
  barra-de-titulo: Cambiar origen de datos de tabla dinámica
  rango: Gastos!$A$1:$C$20
descripcion: El cuadro Cambiar origen de datos de tabla dinámica. El campo Tabla o rango dice Gastos!$A$1:$C$20.
```

Hoy ha escrito cuatro gastos más, en las filas 21 a 24. Pulsa Actualizar y el total no cambia. ¿Por qué? ¿Qué debe escribir en Tabla o rango? ¿Qué le aconsejas para no repetirlo el mes que viene?

Al acabar, deja el libro como estaba. En SalesCopy, haz clic derecho en el número 10, a la izquierda de la fila, y elimina la fila. Elimina también la hoja ResumenCopy: clic derecho en su pestaña y la opción de eliminar (Delete).

### Solución

El rango acaba en la fila 20, así que los cuatro gastos nuevos quedan fuera. Con Cambiar origen de datos, escribe `Gastos!$A$1:$C$24`.

Para no repetirlo, puede convertir los gastos en una tabla de Excel, con Insertar y Tabla, y poner como origen el nombre de esa tabla. Las filas que añada después entrarán con solo actualizar.

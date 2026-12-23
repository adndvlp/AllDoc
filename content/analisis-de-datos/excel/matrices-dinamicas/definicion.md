---
titulo: Matrices dinámicas
orden: 10
busqueda: [dynamic array, spill, derrame]
ensena: matriz-dinamica
terminos: [matriz dinámica, matrices dinámicas, matriz de resultados, error DESBORDAMIENTO]
anticipa: [funcion-unique]
referencia: https://support.microsoft.com/es-es/excel/functions/unique-function
---

## Qué aprenderás

A obtener una lista de varios resultados con una única fórmula.

## Para qué sirve

La hoja tiene ocho pedidos. Para preparar el informe necesitas saber qué estados aparecen, aunque algunos se repitan muchas veces.

## Idea intuitiva

Toma unas tarjetas en blanco. Lee los pedidos en orden y escribe una cada vez que encuentres un estado nuevo. Si ese estado ya tiene la suya, pasa al pedido siguiente.

```datos
tablas:
  - nombre: Sales
    fuente: excel-ventas@1/Sales
    columnas: [order_id, status]
    filas: [['101', completed], ['102', completed], ['103', cancelled], ['104', completed], ['105', completed], ['106', completed], ['107', pending], ['108', completed]]
    resaltar: {filas: [1, 3, 7]}
descripcion: La tabla de Sales muestra el número de pedido (order_id) y su estado (status). Los primeros casos de completed (completado), cancelled (cancelado) y pending (pendiente) están resaltados.
```

## Definición precisa

Una matriz de resultados es un conjunto de valores dispuesto en filas y columnas. Una **matriz dinámica** es la que produce una sola fórmula y cambia de tamaño cuando cambian los datos. En el ejemplo la produce UNIQUE (UNICOS), que devuelve los valores distintos. El derrame ocupa tantas celdas contiguas como necesita la lista.

## Ejemplo [1] · Ver los estados de los pedidos una sola vez

1. En Sales, busca la columna status y lee sus palabras en orden. En la fórmula, la referencia estructurada `tSales[status]` señala esa columna.

2. En la hoja de práctica Scratch, reserva tres celdas libres en vertical desde A1131. Escribe la fórmula solo en la primera, pulsa Entrar y vuelve a seleccionar A1131.

```excel probar
=UNIQUE(tSales[status])
```

### Resultado

```text
completed
cancelled
pending
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=UNIQUE(tSales[status])'
  pestanas:
    - Sales
    - SalesCopy
    - Customers
    - Products
    - Targets
    - Leads
    - Scratch
    - Jan
    - Feb
hoja:
  datos:
    - [completed, '']
    - [cancelled, '']
    - [pending, '']
  desde: A1131
  pestana: Scratch
  mostrar: A1131:B1133
  seleccionar: A1131
descripcion: En Scratch, tras pulsar Entrar, A1131 muestra completed, A1132 muestra cancelled y A1133 muestra pending. Con A1131 seleccionada, la barra de fórmulas muestra =UNIQUE(tSales[status]).
```

Los tres estados se muestran en el orden en que aparecen por primera vez. Hay seis pedidos completados y el texto completed aparece una sola vez en la lista. En la web el resultado ocupa A1:A3.

## Comprueba

Si se agrega otro pedido pendiente, ¿cuántas celdas necesitará la lista?

### Respuesta

Seguirán siendo tres. Ya había una entrada para pending, que significa pendiente.

## Error frecuente

Si escribes un dato en la segunda celda antes de introducir la fórmula, aparece `#SPILL!`, aviso de derrame bloqueado. En Excel en español el aviso es `#¡DESBORDAMIENTO!`. Conserva ese dato y elige una zona libre para la lista.

## Nota

La práctica web empieza en A1 de Scratch. En Excel escribe la fórmula fuera de una tabla, porque dentro de ella el derrame no se permite. Las matrices dinámicas están en Microsoft 365, Excel 2021 y Excel 2024. Las versiones anteriores no reconocen UNIQUE y muestran un error.

## Para recordar

Escribe la fórmula una sola vez y deja celdas libres debajo, porque el resultado puede crecer.

## Ejercicio

```datos
tablas:
  - nombre: Sales
    fuente: excel-ventas@1/Sales
    columnas: [order_id, channel]
    filas: [['101', Online], ['102', Store], ['103', Online], ['104', Online], ['105', Store], ['106', Online], ['107', Store], ['108', Online]]
descripcion: La columna channel indica el canal de cada pedido (order_id). Online significa por internet y Store, en tienda.
```

Obtén los canales de venta sin repetir y explica cuántas filas ocupa la lista.

### Solución

`=UNIQUE(tSales[channel])` devuelve Online y Store. El pedido 101 aporta el primer canal y el 102 el segundo. Los otros seis repiten uno de los dos, así que la lista ocupa dos filas.

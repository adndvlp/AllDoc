---
titulo: Orden ascendente y descendente
orden: 20
ensena: orden-ascendente-y-descendente
terminos: [orden ascendente, orden descendente]
requiere: [analisis-de-datos/excel/libro-hojas-y-celdas/gestion-de-hojas]
referencia: https://support.microsoft.com/es-es/office/ordenar-datos-en-un-rango-o-tabla-62d0b95d-2a90-4610-a6ae-2e545c4a4654
busqueda: [A-Z, Z-A, menor mayor]
---

## Qué aprenderás

A ordenar las filas de una hoja por una columna, de menor a mayor o de mayor a menor.

## Para qué sirve

Quieres ver primero los pedidos de más importe. Sales los tiene por número de pedido, y el más caro, el 103, queda en la fila 4.

## Idea intuitiva

Puedes colocar a varias personas por estatura empezando por la más baja o por la más alta. Las personas son las mismas; cambia el sentido.

```datos
tablas:
  - nombre: orden ascendente
    fuente: excel-ventas@1/Sales
    columnas: [order_id, amount]
    filas: [['105', '100'], ['101', '200'], ['103', '600']]
  - nombre: orden descendente
    fuente: excel-ventas@1/Sales
    columnas: [order_id, amount]
    filas: [['103', '600'], ['101', '200'], ['105', '100']]
descripcion: Los mismos tres pedidos en dos sentidos. En orden ascendente, amount va de 100 a 200 y a 600. En orden descendente va de 600 a 200 y a 100, y cada pedido conserva su importe.
```

## Definición precisa

En **orden ascendente** (Ascending) los números van de menor a mayor, los textos de la A a la Z y las fechas de la más antigua a la más reciente. El **orden descendente** (Descending) va al revés. Según la ayuda de Excel, las celdas vacías quedan al final en los dos sentidos.

## Ejemplo [1] · Ordenar importes

1. Haz clic en la pestaña SalesCopy, la copia de Sales que hiciste en «Mover y copiar hojas». Así no cambias los datos originales.
2. Haz clic en I2, una sola celda de la columna amount. Los encabezados de esta copia no tienen el botón ▾, así que ordenarás desde la cinta.
3. En la pestaña Datos (Data) de la cinta, pulsa Ordenar de mayor a menor (Sort Largest to Smallest). Es el botón con una Z encima de una A; su nombre aparece al dejar el ratón encima.

```interfaz
app: excel-menu
resaltar: [cinta, boton]
valores:
  cinta: [Archivo, Inicio, Insertar, Fórmulas, Datos]
  boton: Ordenar de mayor a menor
elegir: {cinta: Datos}
descripcion: La pestaña Datos está elegida en la cinta. Debajo está el botón Ordenar de mayor a menor, resaltado.
```

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '600'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - [channel, amount]
    - [Online, '600']
    - [Store, '300']
    - [Online, '300']
    - [Store, '300']
    - [Online, '$200.00']
    - [Online, '200']
    - [Store, '100']
    - [Online, '100']
  desde: H1
  pestana: SalesCopy
  mostrar: H1:I9
  seleccionar: I2
descripcion: Excel en la hoja SalesCopy después de ordenar, con las columnas H e I a la vista. En amount, de arriba abajo, hay 600, tres veces 300, dos veces 200 y dos veces 100. I2, seleccionada, guarda ahora 600.
```

El importe más alto, 600, queda arriba, y los dos de 100, abajo. Ahora haz clic en A2 y mira las primeras columnas de la hoja:

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '103'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - [order_id, order_date]
    - ['103', '2026-01-20']
    - ['102', '2026-01-10']
    - ['104', '2026-02-02']
    - ['107', '2026-02-10']
    - ['101', '2026-01-05']
    - ['106', '2026-02-05']
    - ['105', '2026-02-05']
    - ['108', '2026-02-15']
  pestana: SalesCopy
  mostrar: A1:B9
  seleccionar: A2
descripcion: La misma hoja SalesCopy, con las columnas A y B a la vista. Los pedidos quedan en el orden 103, 102, 104, 107, 101, 106, 105 y 108, cada uno con su fecha. A2, seleccionada, guarda 103.
```

El pedido 103 subió con su fecha, su cliente y el resto de su fila. El 101 bajó a la fila 6 con su importe, que se sigue viendo como $200.00.

**Deja SalesCopy como estaba.** Con A2 seleccionada, pulsa Ordenar de menor a mayor (Sort Smallest to Largest), el botón con una A encima de una Z. Los pedidos vuelven a ir del 101 al 108.

## Comprueba

Ordenas los clientes de Customers por country, su país, en orden descendente. Con textos, ese botón se llama Ordenar de Z a A (Sort Z to A). ¿Quién queda primero y dónde queda Leo, que no tiene país?

```datos
tablas:
  - nombre: Customers
    fuente: excel-ventas@1/Customers
    columnas: [name, country]
    filas: [[Ana, Mexico], [Luis, Mexico], [Marta, Spain], [Leo, ''], [Eva, Mexico]]
descripcion: Los cinco clientes de Customers. Ana, Luis y Eva son de Mexico, Marta es de Spain y Leo tiene vacía la celda de country.
```

### Respuesta

Marta queda primero, porque Spain va después de Mexico en el alfabeto y el orden descendente empieza por el final. Leo queda último: su celda está vacía.

## Error frecuente

Seleccionar solo los importes, I2:I9, y ordenar. Excel ve que hay datos al lado y pregunta qué hacer:

```interfaz
app: excel-advertencia-al-ordenar
resaltar: accion
valores:
  accion: [○ Ampliar la selección, ◉ Continuar con la selección actual]
descripcion: El aviso Advertencia antes de ordenar. De sus dos opciones, resaltadas, está marcada la segunda, Continuar con la selección actual. Abajo están los botones Ordenar y Cancelar.
```

Si marcas esa segunda opción (Continue with the current selection) y ordenas de mayor a menor, solo se mueven los importes. Así quedan las filas 2, 3 y 4 de la hoja:

```datos
tablas:
  - nombre: filas 2 a 4 · antes
    columnas: [order_id, amount]
    filas: [['101', '200'], ['102', '300'], ['103', '600']]
  - nombre: filas 2 a 4 · después
    columnas: [order_id, amount]
    filas: [['101', '600'], ['102', '300'], ['103', '300']]
    resaltar: {celdas: [[1, amount], [3, amount]]}
descripcion: Las tres primeras filas de datos. Antes, el pedido 101 tenía 200, el 102 tenía 300 y el 103, 600. Después de mover solo amount, el 101 aparece con 600 y el 103 con 300, dos importes que no son suyos.
```

Los pedidos no se movieron y arriba están ahora los tres importes más altos de la hoja: el 101 aparece con los 600 del 103. Marca Ampliar la selección (Expand the selection) y se moverán las filas enteras. Si ya desordenaste los importes, pulsa Ctrl+Z, que deshace lo último que hiciste.

## Para recordar

Una celda basta para decirle a Excel por qué columna ordenar.

Al cambiar el sentido cambia quién va primero; los huecos se quedan abajo.

## Ejercicio

En SalesCopy quieres ver primero los pedidos con menos unidades, que están en quantity, la columna E. ¿En qué celda haces clic, qué botón pulsas y qué dos pedidos quedan arriba?

```datos
tablas:
  - nombre: unidades por pedido
    fuente: excel-ventas@1/Sales
    columnas: [order_id, quantity]
    filas: [['101', '2'], ['102', '1'], ['103', '2'], ['104', '3'], ['105', '2'], ['106', '4'], ['107', '1'], ['108', '2']]
descripcion: Las unidades de los ocho pedidos. El 102 y el 107 tienen 1; el 101, el 103, el 105 y el 108 tienen 2; el 104 tiene 3 y el 106 tiene 4.
```

### Solución

Haz clic en E2, o en otra celda de quantity con un número, y pulsa Ordenar de menor a mayor. Quedan arriba los pedidos 102 y 107, los únicos de una sola unidad. El 106, con cuatro, queda el último.

---
titulo: 'Derrame y operador #'
orden: 20
busqueda: [spill range, A1#, '#SPILL!']
ensena: referencia-derramada
terminos: [operador de rango derramado, rango derramado, ROWS, FILAS]
anticipa: [funcion-unique]
referencia: https://support.microsoft.com/es-es/excel/spilled-range-operator
---

## Qué aprenderás

A contar todas las filas generadas por una fórmula, aunque cambie el tamaño de la lista.

## Para qué sirve

Tu catálogo de estados puede recibir un estado nuevo. Quieres que el recuento crezca con la lista sin modificar la referencia.

## Idea intuitiva

Imagina un marco que rodea la lista. Cuando aparece otra fila, el marco se estira con ella.

```datos
tablas:
  - nombre: marco de A1
    columnas: [celda, estado]
    filas: [[A1, completed], [A2, cancelled], [A3, pending]]
    resaltar: {filas: [1]}
descripcion: A1, resaltada, inicia la lista. El marco rodea los tres estados, completed (completado), cancelled (cancelado) y pending (pendiente), que ocupan A1, A2 y A3.
```

## Definición precisa

El operador de rango derramado es el signo `#`, la almohadilla o numeral. Se escribe justo después de la dirección de la primera celda de un derrame. `A1#` representa el resultado entero de la fórmula de A1. ROWS (FILAS) cuenta las filas de ese rango.

## Ejemplo [1] · Contar una lista que puede crecer

```datos
tablas:
  - nombre: tSales en Sales
    fuente: excel-ventas@1/Sales
    columnas: [order_id, status]
    filas: [['101', completed], ['102', completed], ['103', cancelled], ['104', completed], ['105', completed], ['106', completed], ['107', pending], ['108', completed]]
descripcion: La columna status contiene el estado de cada pedido (order_id). En la fórmula, tSales es el nombre de esta tabla y tSales[status] señala la columna.
```

1. En ventas.xlsx abre Scratch. Si alguna celda de A1 a A11 tiene datos, añade una hoja nueva con el signo más (+). En A1 escribe la primera fórmula. UNIQUE lee los estados de la tabla tSales de Sales mediante la referencia estructurada `tSales[status]` y elimina repeticiones.

2. Pulsa Entrar. En A11 escribe la segunda fórmula y vuelve a pulsar Entrar. Selecciona A11 y comprueba en la barra de fórmulas el signo que sigue a A1.

```excel probar
=UNIQUE(tSales[status])
=ROWS(A1#)
```

### Resultado

```text
completed
cancelled
pending
3
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=ROWS(A1#)'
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
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['3', '']
  desde: A1
  pestana: Scratch
  mostrar: A1:B11
  seleccionar: A11
descripcion: En Scratch, tras pulsar Entrar, A1 muestra completed, A2 muestra cancelled, A3 muestra pending y A11 muestra 3. Con A11 seleccionada, la barra de fórmulas muestra =ROWS(A1#).
```

La primera fórmula ocupa A1:A3 y la segunda cuenta esas tres filas. Las celdas A4:A10 se dejan libres para que el resultado pueda crecer.

## Comprueba

Si aparece un cuarto estado distinto y A4 está libre, ¿qué mostrarán las dos fórmulas sin que las edites?

### Respuesta

El derrame llegará hasta A4 y A11 mostrará 4. La referencia escrita seguirá siendo A1#.

## Error frecuente

`=ROWS(A1)` da 1 porque recibe una sola celda. Para contar el resultado completo añade el signo `#` a la referencia.

## Nota

En el libro de Excel también puedes escribir la segunda fórmula en B1. Queda al lado de la lista y fuera de su recorrido hacia abajo.

## Para recordar

Añade el signo `#` a la primera celda para seguir el tamaño de la lista.

## Ejercicio

```datos
tablas:
  - nombre: Sales
    fuente: excel-ventas@1/Sales
    columnas: [order_id, customer_id]
    filas: [['101', C1], ['102', C2], ['103', C1], ['104', C3], ['105', C2], ['106', C1], ['107', C4], ['108', C3]]
descripcion: La columna customer_id contiene el código del cliente de cada pedido (order_id). Hay ocho pedidos y varios códigos se repiten.
```

Los códigos van de C1 a C4. Son textos de la tabla, aunque parezcan direcciones de celda. En una hoja vacía quieres la lista de clientes sin repetir desde D1 y su recuento en F1. ¿Qué fórmula escribes en cada celda?

### Solución

En D1, `=UNIQUE(tSales[customer_id])` muestra los cuatro códigos en D1:D4. En F1, `=ROWS(D1#)` da 4. Si entra un cliente nuevo, la lista crece y el recuento sube sin tocar F1.

---
titulo: COUNTIF
orden: 40
busqueda: [CONTAR.SI, frecuencia]
ensena: funcion-countif
terminos: [COUNTIF, CONTAR.SI]
referencia: https://support.microsoft.com/es-es/excel/get-started/use-the-countif-function-in-microsoft-excel
---

## Qué aprenderás

A contar las veces que aparece un dato.

## Para qué sirve

Debes llamar a quienes cancelaron. Antes de consultar los nombres, necesitas saber cuántos pedidos hay que revisar.

## Idea intuitiva

Cada vez que el estado coincide haz una marca. Al terminar, cuenta las marcas aunque los importes sean distintos.

```datos
tablas:
  - nombre: Sales
    fuente: excel-ventas@1/Sales
    columnas: [order_id, status]
    filas: [['101', completed], ['102', completed], ['103', cancelled], ['104', completed], ['105', completed], ['106', completed], ['107', pending], ['108', completed]]
    resaltar: {filas: [3]}
descripcion: El número de pedido (order_id) 103 es el único que lleva cancelled, cancelado, en la columna de estado (status). Está resaltado.
```

## Definición precisa

COUNTIF (CONTAR.SI) recibe un rango y un criterio. Devuelve el número de celdas que cumplen la prueba. Cada coincidencia aporta una unidad.

## Ejemplo [1] · Contar pedidos cancelados

1. Busca en el estado de tSales la palabra inglesa cancelled, que significa cancelado.

2. En A431 de Scratch escribe la referencia estructurada del estado y después la palabra entre comillas. Pulsa Entrar y vuelve a A431.

```excel probar
=COUNTIF(tSales[status],"cancelled")
```

### Resultado

```text
1
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=COUNTIF(tSales[status],"cancelled")'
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
    - ['1', '']
    - ['', '']
  desde: A431
  pestana: Scratch
  mostrar: A431:B432
  seleccionar: A431
descripcion: En Scratch, tras pulsar Entrar, A431 muestra 1. Con A431 seleccionada, la barra de fórmulas muestra =COUNTIF(tSales[status],"cancelled").
```

Solo el pedido 103 lleva ese estado. La respuesta es 1, aunque su importe sea 600.

## Comprueba

Sin cambiar los datos, imagina que también se cancelan los pedidos 104 y 105. En ese caso, ¿qué cuenta dará la fórmula?

### Respuesta

La fórmula dará 3. Se suman dos coincidencias a la que ya había.

## Error frecuente

`=COUNTIF(tSales[status],"cancelado")` devuelve 0. Las celdas guardan el texto en inglés. Copia el valor que figura en la tabla.

## Para recordar

Una coincidencia equivale a una marca. El tamaño del pedido queda fuera de la cuenta.

## Ejercicio

¿Cuántos pedidos se completaron en la tabla original? En la tabla se identifican con completed.

### Solución

`=COUNTIF(tSales[status],"completed")` da 6. Los pedidos 101, 102, 104, 105, 106 y 108 cumplen el criterio.

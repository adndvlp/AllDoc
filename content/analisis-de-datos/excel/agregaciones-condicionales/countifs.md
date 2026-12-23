---
titulo: COUNTIFS
orden: 50
busqueda: [CONTAR.SI.CONJUNTO, contar filtros]
ensena: funcion-countifs
terminos: [COUNTIFS, CONTAR.SI.CONJUNTO]
referencia: https://support.microsoft.com/es-es/excel/functions/countifs-function
---

## Qué aprenderás

A contar las filas que reúnen varios requisitos.

## Para qué sirve

Para preparar los recibos necesitas saber cuántos pedidos por internet se completaron. Los cancelados no requieren recibo.

## Idea intuitiva

Recorre cada fila de izquierda a derecha. Marca la fila una sola vez si encuentras las dos respuestas que buscas.

```datos
tablas:
  - nombre: Sales
    fuente: excel-ventas@1/Sales
    columnas: [order_id, status, channel]
    filas: [['101', completed, Online], ['102', completed, Store], ['103', cancelled, Online], ['104', completed, Online], ['105', completed, Store], ['106', completed, Online], ['107', pending, Store], ['108', completed, Online]]
    resaltar: {filas: [1, 4, 6, 8]}
descripcion: Los pedidos (order_id) resaltados 101, 104, 106 y 108 comparten el estado completed y el canal Online. El 103 coincide solo en el canal.
```

## Definición precisa

COUNTIFS (CONTAR.SI.CONJUNTO) toma parejas de rango y criterio. Los rangos deben tener igual número de filas y columnas. Compara posiciones correspondientes y cuenta cada posición donde todas las condiciones son verdaderas.

## Ejemplo [1] · Contar pedidos completados por internet

1. En la hoja Sales, la referencia estructurada `tSales[status]` abarca los estados de la tabla tSales. La columna channel indica el canal. Busca completed (completado) y Online (por internet) en la misma fila.

2. Escribe en A441 de Scratch cada columna seguida de su criterio entre comillas. Pulsa Entrar y selecciona A441.

```excel probar
=COUNTIFS(tSales[status],"completed",tSales[channel],"Online")
```

### Resultado

```text
4
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=COUNTIFS(tSales[status],"completed",tSales[channel],"Online")'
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
    - ['4', '']
    - ['', '']
  desde: A441
  pestana: Scratch
  mostrar: A441:B442
  seleccionar: A441
descripcion: En Scratch, tras pulsar Entrar, A441 muestra 4. Con A441 seleccionada, la barra de fórmulas muestra =COUNTIFS(tSales[status],"completed",tSales[channel],"Online").
```

Hay cinco pedidos por internet. El 103 está cancelado y quedan cuatro completados. Cada uno genera un recibo.

## Comprueba

Si se completa el pedido 107 de tienda (Store), ¿cuántos recibos de internet se suman?

### Respuesta

Ninguno. El estado cambia, pero el canal de ese pedido sigue siendo tienda. El recuento permanece en 4.

## Error frecuente

`=COUNTIFS(tSales[status],"completed",tSales[status],"cancelled")` da 0. Un mismo estado no puede ser completado y cancelado. Para admitir cualquiera de esos dos estados, suma dos recuentos con COUNTIF.

## Para recordar

Lee cada pareja como un requisito adicional sobre la misma fila.

## Ejercicio

Con la tabla original, sustituye Online por Store en la fórmula y conserva el requisito de completado. ¿Qué pedidos cuentas?

### Solución

`=COUNTIFS(tSales[status],"completed",tSales[channel],"Store")` da 2. Solo 102 y 105 reúnen las dos condiciones.

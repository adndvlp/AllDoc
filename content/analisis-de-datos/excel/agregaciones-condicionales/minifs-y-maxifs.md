---
titulo: MINIFS y MAXIFS
orden: 70
busqueda: [MIN.SI.CONJUNTO, MAX.SI.CONJUNTO]
ensena: extremos-condicionales
terminos: [MINIFS, MAXIFS, MIN.SI.CONJUNTO, MAX.SI.CONJUNTO]
referencia: https://support.microsoft.com/es-es/excel/functions/minifs-function
---

## Qué aprenderás

A encontrar los dos extremos de un conjunto de pedidos elegidos.

## Para qué sirve

Al informar del mayor pedido completado, alguien propone 600. Debes comprobar si esa venta llegó a completarse y cuál fue la menor.

## Idea intuitiva

Aparta las filas que no cumplen el requisito y compara solo las cifras que quedan.

```datos
tablas:
  - nombre: Sales
    fuente: excel-ventas@1/Sales
    columnas: [status, channel, amount]
    filas: [[completed, Online, '200'], [completed, Store, '300'], [cancelled, Online, '600'], [completed, Online, '300'], [completed, Store, '100'], [completed, Online, '200'], [pending, Store, '300'], [completed, Online, '100']]
    resaltar: {filas: [1, 2, 4, 5, 6, 8]}
descripcion: Se resaltan los pedidos completados. En la columna amount, el menor de sus importes es 100 y el mayor 300. El de 600 está cancelado.
```

## Definición precisa

MINIFS (MIN.SI.CONJUNTO) busca el menor valor y MAXIFS (MAX.SI.CONJUNTO) el mayor entre las filas que cumplen todos los criterios. Ambas reciben el rango numérico seguido de parejas de rango y criterio.

## Ejemplo [1] · Localizar el menor y el mayor importe completado

1. En la hoja Sales, localiza la tabla tSales. La referencia estructurada `tSales[amount]` señala la columna de importes. Busca las filas con estado (status) igual a completed (completado).

2. En A461 y A462 de Scratch, escribe una fórmula por celda. Usa los mismos argumentos en ambas y cambia la función para pasar del mínimo al máximo. Pulsa Entrar tras cada línea y selecciona A462.

```excel probar
=MINIFS(tSales[amount],tSales[status],"completed")
=MAXIFS(tSales[amount],tSales[status],"completed")
```

### Resultado

```text
100
300
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=MAXIFS(tSales[amount],tSales[status],"completed")'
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
    - ['100', '']
    - ['300', '']
  desde: A461
  pestana: Scratch
  mostrar: A461:B462
  seleccionar: A462
descripcion: En Scratch, tras pulsar Entrar, A461 muestra 100 y A462 muestra 300. Con A462 seleccionada, la barra de fórmulas muestra =MAXIFS(tSales[amount],tSales[status],"completed").
```

Al comparar 200, 300, 300, 100, 200 y 100, el menor es 100 y el mayor es 300. Que se repitan no altera los extremos. La práctica usa A1 y A11.

## Comprueba

Si el pedido cancelado de 600 pasara a completado, ¿cuál de los dos resultados cambiaría?

### Respuesta

Solo el máximo subiría a 600. Se conservan los dos importes de 100.

## Error frecuente

`=MINIFS(tSales[amount],tSales[status],"x")` da 0 sin ninguna coincidencia. Antes de informar de una venta gratuita, cuenta las filas con el mismo criterio mediante COUNTIF.

## Para recordar

Fija el conjunto de filas antes de interpretar su menor o mayor valor.

## Ejercicio

Busca ambos extremos entre las compras por internet (Online en la columna channel), sea cual sea su estado.

### Solución

`=MINIFS(tSales[amount],tSales[channel],"Online")` devuelve 100 y `=MAXIFS(tSales[amount],tSales[channel],"Online")` devuelve 600. Ahora sí se incluye la compra cancelada.

---
titulo: AVERAGEIF y AVERAGEIFS
orden: 60
busqueda: [PROMEDIO.SI, PROMEDIO.SI.CONJUNTO]
ensena: promedio-condicional
terminos: [AVERAGEIF, AVERAGEIFS, PROMEDIO.SI, PROMEDIO.SI.CONJUNTO]
referencia: https://support.microsoft.com/es-es/excel/functions/averageifs-function
---

## Qué aprenderás

A calcular un promedio solo entre las filas que cumplen los requisitos.

## Para qué sirve

La tienda quiere conocer el importe medio de los pedidos completados. Una operación pendiente no debería alterar esa media.

## Idea intuitiva

Para calcular la media o promedio, suma los importes de los recibos válidos y divide el total entre el número de esos recibos.

```datos
tablas:
  - nombre: Sales
    fuente: excel-ventas@1/Sales
    columnas: [status, channel, amount]
    filas: [[completed, Online, '200'], [completed, Store, '300'], [cancelled, Online, '600'], [completed, Online, '300'], [completed, Store, '100'], [completed, Online, '200'], [pending, Store, '300'], [completed, Online, '100']]
    resaltar: {filas: [2, 5]}
descripcion: Las dos filas resaltadas son de tienda (Store) y están completadas (completed). Los importes 300 y 100 suman 400. El pedido pendiente de tienda queda fuera.
```

## Definición precisa

AVERAGEIF (PROMEDIO.SI) usa un rango, un criterio y, si hace falta, otro rango para la media. AVERAGEIFS (PROMEDIO.SI.CONJUNTO) comienza por los valores que promediará y admite varias parejas de rango y criterio. La media usa solo los valores numéricos seleccionados.

Para incluir todos los pedidos de tienda, `=AVERAGEIF(tSales[channel],"Store",tSales[amount])` suma 300, 100 y 300 y divide entre tres. Da aproximadamente 233.33. En el ejemplo añadiremos el requisito de que estén completados.

## Ejemplo [1] · Calcular la compra media en tienda

1. En la hoja Sales, la referencia estructurada `tSales[amount]` recoge los importes de la tabla tSales. Mira solo los que tengan Store (tienda) en el canal (channel) y completed (completado) en el estado (status).

2. En A451 de Scratch, escribe primero la referencia de importes. Añade el canal y el estado, cada uno seguido de su criterio entre comillas. Pulsa Entrar y selecciona A451.

```excel probar
=AVERAGEIFS(tSales[amount],tSales[channel],"Store",tSales[status],"completed")
```

### Resultado

```text
200
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=AVERAGEIFS(tSales[amount],tSales[channel],"Store",tSales[status],"completed")'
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
    - ['200', '']
    - ['', '']
  desde: A451
  pestana: Scratch
  mostrar: A451:B452
  seleccionar: A451
descripcion: En Scratch, tras pulsar Entrar, A451 muestra 200. Con A451 seleccionada, la barra de fórmulas muestra =AVERAGEIFS(tSales[amount],tSales[channel],"Store",tSales[status],"completed").
```

La suma es 300 + 100 = 400. Se divide entre los dos pedidos que aportaron esas cantidades. La media es 200.

## Comprueba

Si se completa también el pedido de tienda pendiente de 300, ¿cómo calcularías la nueva media?

### Respuesta

La suma subiría a 700 y se repartiría entre tres pedidos. La nueva media sería aproximadamente 233.33.

## Error frecuente

Con un estado inexistente, `=AVERAGEIF(tSales[status],"x",tSales[amount])` da `#DIV/0!`. No hay importes que promediar. Comprueba la escritura del criterio.

```datos
tablas:
  - nombre: media y número de pedidos
    columnas: [suma, pedidos, media]
    filas: [['400', '2', '200'], ['0', '0', '#DIV/0!']]
    resaltar: {filas: [2]}
descripcion: 'Con dos pedidos, la media es 400 entre 2. Sin pedidos, el divisor es cero y aparece el aviso #DIV/0! de la fila resaltada.'
```

## Para recordar

Al justificar una media menciona también cuántos datos entraron en la división.

## Ejercicio

Calcula con un único criterio la media de todos los pedidos por internet (Online).

### Solución

`=AVERAGEIF(tSales[channel],"Online",tSales[amount])` da 280. Los cinco importes suman 1400 y 1400 entre 5 es 280.

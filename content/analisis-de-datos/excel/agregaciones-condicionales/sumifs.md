---
titulo: SUMIFS
orden: 30
busqueda: [SUMAR.SI.CONJUNTO, múltiples filtros]
ensena: funcion-sumifs
terminos: [SUMIFS, SUMAR.SI.CONJUNTO]
referencia: https://support.microsoft.com/es-es/excel/functions/sumifs-function
---

## Qué aprenderás

A calcular el total de los pedidos que cumplen varias condiciones a la vez.

## Para qué sirve

Los pedidos por internet suman 1400. Uno se canceló. Necesitas aislar lo que se completó por ese canal.

## Idea intuitiva

Imagina dos puertas seguidas. Primero pasan los pedidos por internet y después solo los completados.

```datos
tablas:
  - nombre: Sales
    fuente: excel-ventas@1/Sales
    columnas: [status, channel, amount]
    filas: [[completed, Online, '200'], [completed, Store, '300'], [cancelled, Online, '600'], [completed, Online, '300'], [completed, Store, '100'], [completed, Online, '200'], [pending, Store, '300'], [completed, Online, '100']]
    resaltar: {filas: [1, 4, 6, 8]}
descripcion: Las filas resaltadas reúnen Online (por internet) en channel, el canal, y completed (completado) en status, el estado. Sus importes, en amount, son 200, 300, 200 y 100.
```

## Definición precisa

SUMIFS (SUMAR.SI.CONJUNTO) recibe primero el rango que se sumará. Después recibe parejas de rango y criterio. Solo aporta su importe la fila que supera todas las pruebas.

## Ejemplo [1] · Sumar ventas completadas por internet

1. En la hoja Sales, busca la tabla tSales. La referencia estructurada `tSales[amount]` abarca los importes. Localiza también el canal (channel) y el estado (status).

2. En A421 de Scratch empieza por los importes. Escribe después la pareja de canal con Online y la de estado con completed. Pon los textos entre comillas. Pulsa Entrar y selecciona A421.

```excel probar
=SUMIFS(tSales[amount],tSales[channel],"Online",tSales[status],"completed")
```

### Resultado

```text
800
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=SUMIFS(tSales[amount],tSales[channel],"Online",tSales[status],"completed")'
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
    - ['800', '']
    - ['', '']
  desde: A421
  pestana: Scratch
  mostrar: A421:B422
  seleccionar: A421
descripcion: En Scratch, tras pulsar Entrar, A421 muestra 800. Con A421 seleccionada, la barra de fórmulas muestra =SUMIFS(tSales[amount],tSales[channel],"Online",tSales[status],"completed").
```

Los cuatro importes suman 200 + 300 + 200 + 100 = 800. El pedido por internet de 600 tiene estado cancelled (cancelado) y queda fuera. El estado pending significa pendiente y Store indica una tienda.

## Comprueba

Si intercambias las dos parejas completas, ¿cuánto obtienes?

### Respuesta

Obtienes 800. Cada fila debe cumplir las dos condiciones, independientemente de cuál pruebes primero.

## Error frecuente

Con solo la pareja del canal obtienes 1400 porque entran también los 600 cancelados. Comprueba que cada requisito tenga su rango y su valor.

## Para recordar

Antes de escribir las condiciones de SUMIFS, apunta qué quieres sumar.

## Ejercicio

Para la tienda (Store), calcula solo lo completado. ¿Qué cifra corresponde?

### Solución

`=SUMIFS(tSales[amount],tSales[channel],"Store",tSales[status],"completed")` suma 300 y 100. Da 400 porque el otro importe de 300 en tienda sigue pendiente.

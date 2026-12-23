---
titulo: SUMIF
orden: 20
busqueda: [SUMAR.SI, suma condicional]
ensena: funcion-sumif
terminos: [SUMIF, SUMAR.SI]
referencia: https://support.microsoft.com/es-es/excel/functions/sumif-function
---

## Qué aprenderás

A sumar una columna según lo que indica otra.

## Para qué sirve

Quieres comparar los pedidos recibidos por internet con los recibidos en tienda. Esta vez interesan todos los pedidos, cualquiera que sea su estado.

## Idea intuitiva

Recorre el canal de venta con un dedo y sigue la misma fila hasta su importe. Si el canal coincide, suma ese importe.

```datos
tablas:
  - nombre: Sales
    fuente: excel-ventas@1/Sales
    columnas: [channel, amount]
    filas: [[Online, '200'], [Store, '300'], [Online, '600'], [Online, '300'], [Store, '100'], [Online, '200'], [Store, '300'], [Online, '100']]
    resaltar: {filas: [1, 3, 4, 6, 8]}
descripcion: En la columna channel, Online significa por internet y Store significa en tienda. Resaltan las cinco filas de internet. Sus importes (amount) son 200, 600, 300, 200 y 100.
```

## Definición precisa

SUMIF compara las celdas del primer rango con el segundo argumento, el criterio. El tercer argumento es el rango de cantidades que se suman en las posiciones elegidas. Si lo omites, suma en el primer rango.

## Ejemplo [1] · Sumar los pedidos por internet

1. En tSales, identifica la columna channel (canal) y la columna amount (importe). El texto Online indica un pedido por internet. El único pedido cancelado de ese canal vale 600.

2. En A411 de Scratch, escribe las referencias estructuradas en ese orden, con el texto buscado entre comillas en medio. Pulsa Entrar y selecciona A411.

```excel probar
=SUMIF(tSales[channel],"Online",tSales[amount])
```

### Resultado

```text
1400
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=SUMIF(tSales[channel],"Online",tSales[amount])'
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
    - ['1400', '']
    - ['', '']
  desde: A411
  pestana: Scratch
  mostrar: A411:B412
  seleccionar: A411
descripcion: En Scratch, tras pulsar Entrar, A411 muestra 1400. Con A411 seleccionada, la barra de fórmulas muestra =SUMIF(tSales[channel],"Online",tSales[amount]).
```

Las cinco filas por internet dan 200 + 600 + 300 + 200 + 100 = 1400. Incluso el pedido cancelado de 600 cuenta porque solo se mira el canal.

## Comprueba

Sin editar la tabla, imagina que el pedido por internet de 600 cambia a tienda. ¿Seguirá siendo 1400 el total por internet?

### Respuesta

Bajará a 800. Se resta 600 porque su fila deja de cumplir la condición.

## Error frecuente

`=SUMIF(tSales[channel],"Online")` devuelve 0. Encuentra el canal, pero intenta sumar textos. Añade la columna de importes al final.

## Para recordar

El primer rango responde dónde buscar. El último responde de dónde sacar las cantidades.

## Ejercicio

En la tabla original, el otro canal se llama Store. Suma sus importes y comprueba si ambos canales explican los 2100 de la tabla.

### Solución

`=SUMIF(tSales[channel],"Store",tSales[amount])` da 700 al sumar 300 + 100 + 300. Con los 1400 del otro canal se recuperan los 2100.

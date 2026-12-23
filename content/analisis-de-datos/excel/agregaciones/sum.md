---
titulo: SUM
orden: 20
ensena: funcion-sum
terminos: [SUM, SUMA]
referencia: https://support.microsoft.com/es-es/excel/functions/sum-function
busqueda: [SUMA, total]
---

## Qué aprenderás

A sumar un rango con SUM y dejar el total en una celda.

## Para qué sirve

Quieres tener a la vista el importe total aunque cambies de selección. Con SUM el resultado se queda en una celda y se actualiza al cambiar los datos.

## Idea intuitiva

En vez de escribir 200 + 300 + 600, puedes indicar a SUM dónde están esos tres importes.

```datos
tablas:
  - nombre: tres importes
    fuente: excel-ventas@1/Sales
    columnas: [order_id, unit_price, amount]
    filas: [['101', '100', '200'], ['102', '300', '300'], ['103', '300', '600']]
    resaltar: {columnas: [amount]}
  - nombre: suma
    columnas: [fórmula, resultado]
    filas: [['=SUM(Sales!I2:I4)', '1100']]
operacion: sumar los tres importes
descripcion: Los pedidos 101, 102 y 103 tienen precios unitarios de 100, 300 y 300. La columna resaltada, amount, recoge sus importes de 200, 300 y 600. La fórmula =SUM(Sales!I2:I4) los suma y da 1100.
```

## Definición precisa

La función SUM suma números, referencias a celdas o rangos. Si das varios argumentos, sepáralos con comas. Dentro de un rango ignora el texto y las celdas vacías. En Excel en español se llama SUMA.

## Ejemplo [1] · Sumar pedidos

1. En la hoja Scratch de Excel, selecciona A111 y escribe esta fórmula. La referencia estructurada `tSales[amount]` toma los importes de toda la tabla.

```excel probar
=SUM(tSales[amount])
```

2. Pulsa Entrar y vuelve a seleccionar A111 para ver la fórmula en la barra.

En la práctica de la web, la misma fórmula se abre en A1 de Scratch.

### Resultado

```text
2100
```

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  cinta: [Archivo, Inicio, Insertar, Fórmulas, Datos]
  barra-de-formulas: '=SUM(tSales[amount])'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - ['2100', '']
    - ['', '']
  desde: A111
  pestana: Scratch
  mostrar: A111:B112
  seleccionar: A111
descripcion: Excel en la hoja Scratch tras pulsar Entrar y seleccionar A111 de nuevo. La pestaña Inicio está en la cinta. A111, seleccionada, muestra 2100 con el formato General, y la barra de fórmulas, resaltada, muestra =SUM(tSales[amount]).
```

Los ocho importes suman 2100, igual que en la fila de totales. Si ves $2,100.00, el resultado tiene el formato de número de I2. Para verlo como en la imagen, elige General en Inicio.

## Comprueba

¿Cuánto da `=SUM(tSales[unit_price])`? ¿Por qué difiere del total de los pedidos?

### Respuesta

Da 1250. Suma el precio de una unidad por fila. El importe de cada pedido también tiene en cuenta cuántas unidades se pidieron.

## Error frecuente

Guardar 300 como texto al escribir un apóstrofo delante. SUM ignora esa celda. Si ocurriera en uno de los pedidos de 300, el total bajaría de 2100 a 1800.

## Para recordar

Para sumar una columna que puede crecer, usa su nombre en la tabla. Para sumar solo una parte, indica sus celdas.

## Ejercicio

¿Qué fórmula da el total de los pedidos 101 a 104, y cuánto es?

### Solución

`=SUM(Sales!I2:I5)` da 1400. El rango termina en I5 porque solo interesan los primeros cuatro pedidos, de 200, 300, 600 y 300.

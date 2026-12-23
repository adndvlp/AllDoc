---
titulo: PRODUCT
orden: 70
ensena: funcion-product
terminos: [PRODUCT, PRODUCTO]
referencia: https://support.microsoft.com/es-es/excel/functions/product-function
busqueda: [PRODUCTO, multiplicar]
---

## Qué aprenderás

A multiplicar todos los números de un rango con PRODUCT.

## Para qué sirve

En cada pedido, la cantidad y el precio unitario están uno junto al otro. ¿Cómo calculas el importe con un solo rango?

## Idea intuitiva

SUM suma los números de un rango. PRODUCT los multiplica. Para dos unidades de 50, el cálculo es 2 por 50.

```datos
tablas:
  - nombre: pedido 105
    fuente: excel-ventas@1/Sales
    columnas: [quantity, unit_price]
    filas: [['2', '50']]
  - nombre: PRODUCT
    columnas: [fórmula, resultado]
    filas: [['=PRODUCT(Sales!E6:F6)', '100']]
operacion: multiplicar cantidad y precio
descripcion: En el pedido 105, E6 contiene 2 unidades y F6 un precio de 50. La fórmula =PRODUCT(Sales!E6:F6) multiplica ambos números y da 100.
```

## Definición precisa

La función PRODUCT multiplica los números que recibe. Admite números sueltos, celdas y rangos. Dentro de un rango omite las celdas vacías, el texto y los valores lógicos. En español se llama PRODUCTO.

## Ejemplo [1] · Calcular importe

1. En Scratch, selecciona A161. Escribe la fórmula para el pedido 101. El rango E2:F2 toma de Sales solo la cantidad y el precio de ese pedido.

```excel probar
=PRODUCT(Sales!E2:F2)
```

2. Pulsa Entrar y vuelve a seleccionar A161. Observa que B161, a la derecha, está vacía.

### Resultado

```text
200
```

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=PRODUCT(Sales!E2:F2)'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - ['200', '']
    - ['', '']
  desde: A161
  pestana: Scratch
  mostrar: A161:B162
  seleccionar: A161
descripcion: Excel en la hoja Scratch después de pulsar Entrar. A161, seleccionada, muestra 200 y B161 está vacía. La barra de fórmulas resaltada muestra =PRODUCT(Sales!E2:F2).
```

2 por 100 da 200, el importe del pedido 101.

## Comprueba

¿Qué da `=PRODUCT(Sales!E3:F3)`?

### Respuesta

Da 300 porque el pedido 102 lleva una unidad de 300.

## Error frecuente

Suponer que una celda vacía siempre anula el producto. Desde Scratch, con B161 de esa hoja vacía, `=Sales!E2*B161` da 0. En cambio, `=PRODUCT(Sales!E2,B161)` omite B161 y devuelve el 2 de Sales.

## Para recordar

En PRODUCT, un cero escrito sí hace que el producto sea cero. Una celda vacía se queda fuera del cálculo.

## Ejercicio

¿Qué fórmula da el importe del pedido 104 con un 10% de descuento?

### Solución

`=PRODUCT(Sales!E5:F5,90%)` da 270. Son 3 unidades de 100 y, tras descontar el 10%, pagas el 90% de 300.

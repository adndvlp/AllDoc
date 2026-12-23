---
titulo: MAP y BYROW/BYCOL
orden: 40
busqueda: [MAP, BYROW, BYCOL]
ensena: aplicar-lambda
terminos: [MAP, BYROW, BYCOL]
referencia: https://support.microsoft.com/es-es/excel/functions/map-function
---

## Qué aprenderás

A repetir una función propia en cada valor, cada fila o cada columna de un rango.

## Para qué sirve

Tienes la cantidad y el precio de dos pedidos, y sabes escribir una función que los multiplica. Para usarla tendrías que llamarla pedido por pedido y copiar los datos a mano.

## Idea intuitiva

En la caja de una tienda se repite la misma cuenta en cada línea, cantidad por precio. Cada línea aporta sus datos y recibe su importe.

```datos
tablas:
  - nombre: líneas
    columnas: [cantidad, precio]
    filas: [['2', '100'], ['1', '300']]
  - nombre: importes
    columnas: [importe]
    filas: [['200'], ['300']]
operacion: cantidad por precio en cada fila
descripcion: La primera línea tiene 2 unidades a 100 y da un importe de 200. La segunda tiene 1 unidad a 300 y da 300. Dos líneas de entrada producen dos importes.
```

## Definición precisa

MAP repite una cuenta con los valores de uno o varios rangos del mismo tamaño. En cada repetición entrega a una LAMBDA un valor de cada rango y guarda lo que devuelve. Los rangos van primero y la LAMBDA va al final, con un parámetro por rango.

BYROW y BYCOL reciben un solo rango y una LAMBDA con un solo parámetro. BYROW le entrega una fila entera cada vez y coloca los resultados uno debajo de otro. BYCOL le entrega una columna entera cada vez y los coloca uno al lado del otro. La cuenta debe dar un único valor, como hacen SUM o MAX.

## Ejemplo [1] · Calcular el importe pedido a pedido

```datos
tablas:
  - nombre: Sales
    fuente: excel-ventas@1/Sales
    columnas: [order_id, quantity, unit_price]
    filas: [['101', '2', '100'], ['102', '1', '300']]
descripcion: La columna quantity contiene la cantidad y unit_price el precio por unidad. El pedido 101 tiene 2 unidades a 100. El 102 tiene 1 unidad a 300.
```

1. En Sales, localiza las cantidades de los dos primeros pedidos en E2:E3 y sus precios en F2:F3.

2. En A1291 de Scratch empieza con `=MAP(`. Los dos primeros argumentos son los rangos `Sales!E2:E3` y `Sales!F2:F3`. El tercero es la LAMBDA, que va entera dentro del paréntesis de MAP. Sus parámetros, `cantidad` y `precio`, siguen el orden de los rangos. Aquí no lleva un segundo paréntesis porque MAP le entrega los datos.

3. Cierra el paréntesis de MAP y deja libre la celda de abajo para el derrame. Pulsa Entrar y selecciona A1291.

```excel probar
=MAP(Sales!E2:E3,Sales!F2:F3,LAMBDA(cantidad,precio,cantidad*precio))
```

### Resultado

```text
200
300
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=MAP(Sales!E2:E3,Sales!F2:F3,LAMBDA(cantidad,precio,cantidad*precio))'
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
    - ['300', '']
  desde: A1291
  pestana: Scratch
  mostrar: A1291:B1292
  seleccionar: A1291
descripcion: En Scratch, tras pulsar Entrar, A1291 muestra 200 y A1292 muestra 300. Con A1291 seleccionada, la barra de fórmulas muestra =MAP(Sales!E2:E3,Sales!F2:F3,LAMBDA(cantidad,precio,cantidad*precio)).
```

En la primera repetición, cantidad vale 2 y precio vale 100. Su producto es 200. En la segunda valen 1 y 300, y el producto es 300. MAP coloca los resultados en el mismo orden que los pedidos.

## Comprueba

```datos
tablas:
  - nombre: Targets
    fuente: excel-ventas@1/Targets
    columnas: [month, target, actual]
    filas: [['2026-01-01', '600', '500'], ['2026-02-01', '650', '700']]
descripcion: En Targets, cada fila es un mes (month). La columna target contiene la meta y actual contiene lo vendido. En enero son 600 y 500. En febrero son 650 y 700.
```

En Targets, target es la meta de cada mes y actual, lo vendido. ¿Qué devuelve `=BYROW(Targets!B2:C3,LAMBDA(fila,MAX(fila)))` con esos datos?

### Respuesta

Devuelve 600 y 700, uno debajo del otro. La primera fila entrega 600 y 500, y MAX elige 600. La segunda entrega 650 y 700, y elige 700. Sin BYROW, `=MAX(Targets!B2:C3)` da un solo número, 700.

## Error frecuente

`=MAP(Sales!E2:E3,Sales!F2:F3,LAMBDA(cantidad,cantidad*2))` muestra `#VALUE!`, error de valor. MAP entrega dos datos cada vez y la LAMBDA solo tiene un parámetro. Añade el segundo parámetro o quita el segundo rango.

## Nota

Para multiplicar dos rangos también basta `=Sales!E2:E3*Sales!F2:F3`. MAP hace falta con funciones que dan un solo resultado aunque reciban varios rangos. Por ejemplo, `=MAX(Sales!E2:E3,Sales!F2:F3)` da solo 300, el mayor de los cuatro números. Dentro de MAP daría el mayor de cada pedido, 100 y 300.

MAP, BYROW y BYCOL están en Microsoft 365 y Excel 2024. En versiones anteriores escribe la cuenta para el primer pedido y cópiala hacia abajo.

## Para recordar

Si la cuenta usa un valor de cada rango, elige MAP. Si necesita una fila completa, BYROW. Si necesita una columna completa, BYCOL.

## Ejercicio

En la hoja Targets, el rango B2:C3 tiene dos columnas, las metas de dos meses y lo vendido en ellos. ¿Cómo obtienes con una sola fórmula la suma de cada columna por separado?

### Solución

`=BYCOL(Targets!B2:C3,LAMBDA(columna,SUM(columna)))` devuelve 1250 y 1200, uno al lado del otro. Cada columna llega entera a SUM. En cambio, `=SUM(Targets!B2:C3)` mezcla las dos y da 2450.

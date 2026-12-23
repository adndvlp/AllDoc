---
titulo: SUMPRODUCT
orden: 90
busqueda: [SUMAPRODUCTO, media ponderada, varios criterios]
ensena: funcion-sumproduct
terminos: [SUMPRODUCT, SUMAPRODUCTO]
referencia: https://support.microsoft.com/es-es/excel/functions/sumproduct-function
---

## Qué aprenderás

A calcular un total multiplicando cada cantidad por su propio precio.

## Para qué sirve

Te dan las unidades y el precio de cada artículo. Necesitas comprobar el total de los pedidos antes de separar los estados.

## Idea intuitiva

Como en un recibo, resuelve cada línea antes de sumar. Dos artículos de 100 y uno de 300 cuestan juntos 500.

```datos
tablas:
  - nombre: Sales
    fuente: excel-ventas@1/Sales
    columnas: [quantity, unit_price]
    filas: [['2', '100'], ['1', '300'], ['2', '300'], ['3', '100'], ['2', '50'], ['4', '50'], ['1', '300'], ['2', '50']]
    resaltar: {filas: [1, 2]}
descripcion: Las dos primeras filas resaltadas muestran dos unidades a 100 y una a 300. La cantidad se llama quantity y el precio por unidad se llama unit_price.
```

## Definición precisa

SUMPRODUCT (SUMAPRODUCTO) multiplica los valores que ocupan la misma posición en rangos de igual tamaño y suma los productos. Con dos columnas, cada pareja está en la misma fila.

## Ejemplo [1] · Calcular el importe desde las unidades

1. En tSales sigue de arriba abajo las columnas quantity (unidades) y unit_price (precio por unidad).

2. En A481 de Scratch escribe la función con ambas referencias estructuradas separadas por una coma. Pulsa Entrar y selecciona A481.

```excel probar
=SUMPRODUCT(tSales[quantity],tSales[unit_price])
```

### Resultado

```text
2100
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=SUMPRODUCT(tSales[quantity],tSales[unit_price])'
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
    - ['2100', '']
    - ['', '']
  desde: A481
  pestana: Scratch
  mostrar: A481:B482
  seleccionar: A481
descripcion: En Scratch, tras pulsar Entrar, A481 muestra 2100. Con A481 seleccionada, la barra de fórmulas muestra =SUMPRODUCT(tSales[quantity],tSales[unit_price]).
```

Las ocho multiplicaciones dan 200, 300, 600, 300, 100, 200, 300 y 100. Al reunirlas obtienes 2100. Se incluyeron todos los estados.

## Comprueba

Si en la primera fila pasas de dos a tres unidades y conservas el precio, ¿cuánto da ahora el total?

### Respuesta

Ahora da 2200. La unidad adicional suma 100 al importe anterior.

## Error frecuente

`=SUMPRODUCT(Sales!E2:E3,Sales!F2:F4)` produce `#VALUE!` (error de valor). Hay dos cantidades para tres precios. Usa los mismos límites de fila en ambos rangos.

## Para recordar

Cada pareja produce un importe. Sumar las columnas por separado pierde esas parejas.

## Ejercicio

En Sales, E5:E6 guarda 3 y 2 unidades. F5:F6 guarda precios de 100 y 50. ¿Cómo calculas el total de esas dos filas?

### Solución

`=SUMPRODUCT(Sales!E5:E6,Sales!F5:F6)` devuelve 400. La primera fila aporta 3 por 100 y la segunda 2 por 50.

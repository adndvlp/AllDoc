---
titulo: Media ponderada
orden: 70
busqueda: [weighted average, precio medio unidad, promedio ponderado]
ensena: media-ponderada
terminos: [media ponderada, medias ponderadas]
referencia: https://support.microsoft.com/es-es/office/calcular-el-promedio-de-un-grupo-de-n%C3%BAmeros-e158ef61-421c-4839-8290-34d7b1e68283
---

## Qué aprenderás

A calcular una media en la que unos números cuentan más que otros.

## Para qué sirve

Compras 1 cuaderno a 4 y 3 cuadernos a 2. ¿Cuánto te costó cada cuaderno, de media? La media de 4 y 2 es 3. Pero pagaste 10 por 4 cuadernos, así que salen a 2.50. La media normal no sabe que compraste más de los baratos.

## Idea intuitiva

Escribe el precio de cada cuaderno en su propia fila. Ahora la media sale bien: 4 + 2 + 2 + 2 = 10, y 10 ÷ 4 = 2.50.

```datos
tablas:
  - nombre: la compra
    columnas: [precio, cuadernos]
    filas: [[4, 1], [2, 3]]
  - nombre: uno por fila
    columnas: [cuaderno, precio]
    filas: [[1, 4], [2, 2], [3, 2], [4, 2]]
operacion: escribir cada cuaderno en su fila
descripcion: La compra tiene dos filas, 1 cuaderno a 4 y 3 cuadernos a 2. Con un cuaderno por fila, los precios son 4, 2, 2 y 2.
```

El precio 2 aparece tres veces porque hay tres cuadernos con ese precio.

## Definición precisa

En una **media ponderada** (weighted average) cada número cuenta según su peso, que dice cuántas veces vale. En la compra, el peso de cada precio es su cantidad de cuadernos. Se calcula así:

1. Multiplica cada número por su peso: 4 × 1 = 4 y 2 × 3 = 6.
2. Suma esos resultados: 4 + 6 = 10.
3. Divide entre la suma de los pesos: 10 ÷ (1 + 3) = 2.50.

En Excel, SUMPRODUCT (SUMAPRODUCTO) hace los dos primeros pasos a la vez.

## Ejemplo [1] · Precio medio de una unidad

1. En la hoja de ventas (Sales), mira la cantidad de unidades (quantity) y el precio de cada una (unit_price). El peso de cada precio es su cantidad.

```datos
tablas:
  - nombre: Sales
    fuente: excel-ventas@1/Sales
    columnas: [order_id, quantity, unit_price]
    filas: [['101', '2', '100'], ['102', '1', '300'], ['103', '2', '300'], ['104', '3', '100'], ['105', '2', '50'], ['106', '4', '50'], ['107', '1', '300'], ['108', '2', '50']]
descripcion: Los ocho pedidos con su número (order_id), sus unidades y su precio. En total hay 8 unidades a 50, 5 unidades a 100 y 4 unidades a 300.
```

2. En A2241 de Scratch, la hoja de pruebas, escribe la fórmula y pulsa Entrar. Entran los ocho pedidos, sea cual sea su estado.

```excel probar
=SUMPRODUCT(tSales[quantity],tSales[unit_price])/SUM(tSales[quantity])
```

### Resultado

```text
123.529411765
```

Vuelve a seleccionar A2241. La celda muestra los decimales que caben:

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=SUMPRODUCT(tSales[quantity],tSales[unit_price])/SUM(tSales[quantity])'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - ['123.529412', '']
    - ['', '']
    - ['', '']
  desde: A2241
  pestana: Scratch
  mostrar: A2241:B2243
  seleccionar: A2241
descripcion: Excel en la hoja Scratch. A2241, seleccionada, muestra 123.529412, con menos decimales porque no caben más. La barra de fórmulas contiene SUMPRODUCT dividida entre SUM.
```

Es 2100 ÷ 17: el dinero de todos los pedidos entre las 17 unidades. Cada unidad pedida sale, de media, a 123.53.

La media normal de los ocho precios, `=AVERAGE(tSales[unit_price])`, da 156.25. Sale más alta porque cuenta igual un pedido de 1 unidad a 300 que otro de 4 unidades a 50.

## Comprueba

El pedido 102 pasa de 1 a 10 unidades, con el mismo precio de 300. ¿Qué le pasa a la media ponderada? ¿Y a la media normal de los precios? No hace falta que calcules los números.

### Respuesta

La ponderada sube, porque ahora hay más unidades caras. Pasa de 123.53 a 184.62.

La normal no cambia, porque los ocho precios son los mismos.

## Error frecuente

Hacer la media de dos medias. En enero cada pedido completado valió 250 de media y en febrero, 175. La media de 250 y 175 es 212.50, pero la de los seis pedidos es 200. En enero hubo 2 pedidos y en febrero 4, así que febrero tiene que pesar el doble: (250 × 2 + 175 × 4) ÷ 6 = 200.

## Para recordar

Antes de hacer una media, piensa si todas las filas merecen contar lo mismo.

## Ejercicio

En un curso, el examen cuenta 3 veces y el trabajo, 1 vez. Sacas un 6 en el examen y un 10 en el trabajo. ¿Cuál es tu nota final? ¿Es más alta o más baja que la media normal de 6 y 10?

### Solución

Es 7: (6 × 3 + 10 × 1) ÷ (3 + 1) = 28 ÷ 4. La media normal es 8. La final es más baja, porque el examen, donde sacaste menos, pesa más.

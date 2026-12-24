---
titulo: Contexto de fila
orden: 25
busqueda: [row context, fila actual, valor único en una medida, no se puede determinar un valor]
ensena: contexto-de-fila
terminos: [contexto de fila, contextos de fila]
requiere: [analisis-de-datos/excel/dax-en-excel/columnas-calculadas]
referencia: https://support.microsoft.com/es-es/office/contexto-de-las-f%C3%B3rmulas-dax-2728fae0-8309-45b6-9d32-1d600440a7ad
---

## Qué aprenderás

A saber qué valor toma una columna dentro de una fórmula de DAX y por qué la misma fórmula puede fallar en una medida.

## Para qué sirve

En la ficha anterior multiplicaste la cantidad de unidades por el precio. Cada una de esas columnas tiene ocho números, y la fórmula no decía cuál usar. Aun así, cada fila salió bien.

Si no sabes cómo elige, no entenderás por qué otras veces falla.

## Idea intuitiva

El contexto de fila es la fila que DAX tiene delante en cada momento de la cuenta.

En la caja del supermercado, los productos pasan de uno en uno. Cuando se oye «precio», es el del producto que está pasando, no el de toda la compra.

```datos
tablas:
  - nombre: 'la caja'
    columnas: ['producto', 'precio', 'momento']
    filas: [['pan', 2, 'ya pasó'], ['leche', 3, 'pasa ahora'], ['jabón', 5, 'espera']]
    resaltar: {filas: [2]}
descripcion: Tres productos. El pan, a 2, ya pasó. La leche, a 3, pasa ahora y está resaltada. El jabón, a 5, espera.
```

## Definición precisa

El **contexto de fila** (row context) es la fila que se está calculando. En una columna calculada del modelo, DAX hace la cuenta una vez por fila, y cada vez mira solo una.

- El nombre de una columna sin ninguna función alrededor, como tSales[amount], da el valor de esa fila.
- Una función que resume, como `SUM(tSales[amount])`, no se fija en la fila. En una columna calculada suma la columna entera, y da lo mismo en todas las filas.
- En una medida no hay, de entrada, contexto de fila. Una medida da un número para un grupo de filas de la tabla, y ninguna de ellas es «la de ahora».

## Ejemplo [1] · Qué parte del total es cada pedido

Quieres saber cuánto pesa cada pedido en el total de ventas. Un pedido de 200 sobre un total de 2100 pesa 200 ÷ 2100.

1. En modelo.xlsx, pulsa Power Pivot > Administrar (Manage) y haz clic abajo en la pestaña tSales, la tabla de ventas.
2. Haz clic en la primera casilla de Agregar columna (Add Column), la última de la derecha. Escribe esta fórmula y pulsa Entrar. amount es el importe:

```dax
=tSales[amount] / SUM(tSales[amount])
```

3. Haz doble clic en el nombre de la columna nueva, escribe `parte` y pulsa Entrar.

### Resultado

```interfaz
app: excel-power-pivot
resaltar: datos
valores:
  cinta: ['Archivo', 'Inicio', 'Diseñar', 'Avanzadas']
  barra-de-formulas: '=tSales[amount] / SUM(tSales[amount])'
  tablas: ['tSales', 'tCustomers', 'tProducts', 'tCalendar']
elegir: {cinta: 'Inicio', tablas: 'tSales'}
vista:
  columnas: {order_id: entero, amount: entero, parte: texto}
  filas:
    - [101, 200, '0.0952']
    - [102, 300, '0.1429']
    - [103, 600, '0.2857']
    - [104, 300, '0.1429']
    - [105, 100, '0.0476']
    - [106, 200, '0.0952']
    - [107, 300, '0.1429']
    - [108, 100, '0.0476']
descripcion: La ventana de Power Pivot con los ocho pedidos y la columna parte. 101, 200 y 0.0952. 102, 300 y 0.1429. 103, 600 y 0.2857. 104, 300 y 0.1429. 105, 100 y 0.0476. 106, 200 y 0.0952. 107, 300 y 0.1429. 108, 100 y 0.0476.
```

La figura muestra 3 columnas y cuatro decimales. Power Pivot puede enseñar más.

La misma fórmula tiene una mitad que cambia y otra que no:

```datos
tablas:
  - nombre: 'la división en tres filas'
    columnas: ['pedido', 'arriba', 'abajo', 'parte']
    filas: [[101, 200, 2100, '0.0952'], [103, 600, 2100, '0.2857'], [105, 100, 2100, '0.0476']]
    resaltar: {columnas: [arriba]}
descripcion: En el pedido 101 se divide 200 entre 2100 y sale 0.0952. En el 103, 600 entre 2100 y sale 0.2857. En el 105, 100 entre 2100 y sale 0.0476. La columna arriba está resaltada.
```

- `tSales[amount]`, arriba, cambia en cada fila: 200, 300, 600…
- `SUM(tSales[amount])`, abajo, es 2100 en todas.

El pedido 103 pesa el triple que el 101, porque su importe es el triple. Sin redondear, los ocho valores suman 1.

Cierra la ventana de Power Pivot y guarda el libro.

## Comprueba

Imagina que añades a tSales estas dos columnas. ¿Qué sale en la fila del pedido 106?

```dax
=SUM(tSales[quantity])
=tSales[quantity] / SUM(tSales[quantity])
```

```datos
tablas:
  - nombre: 'unidades de cada pedido'
    columnas: ['order_id', 'quantity']
    filas: [[101, 2], [102, 1], [103, 2], [104, 3], [105, 2], [106, 4], [107, 1], [108, 2]]
descripcion: Las unidades de los ocho pedidos. 101, 2. 102, 1. 103, 2. 104, 3. 105, 2. 106, 4. 107, 1. 108, 2.
```

### Respuesta

La primera da 17, la suma de todas las unidades, en esa fila y en todas las demás. La segunda da 0.2353: las 4 unidades del pedido 106 entre 17.

## Error frecuente

Escribir una medida con el nombre de una columna y ninguna función:

```dax
Importe := tSales[amount]
```

La medida queda en error. El aviso dice que no se puede saber qué valor de amount usar. Es lógico: una medida no tiene delante una fila de tSales, sino un grupo, y la columna tiene ocho valores. Dile cómo juntarlos en uno, por ejemplo con SUM:

```dax
Importe := SUM(tSales[amount])
```

## Para recordar

Antes de escribir una columna en una fórmula, pregúntate si quieres el dato de una línea o el resumen de todas.

## Ejercicio

Tres vecinos reparten la factura del agua, que es de 80, según lo que gastó cada uno. Tienen esta tabla en un modelo:

```datos
tablas:
  - nombre: 'tAgua'
    columnas: ['piso', 'litros']
    filas: [['A', 30], ['B', 50], ['C', 120]]
descripcion: Tres pisos con sus litros. A, 30. B, 50. C, 120.
```

1. Escribe la fórmula de una columna con la parte del gasto de cada piso.
2. ¿Qué sale en cada fila?
3. Escribe otra columna con lo que paga cada uno. ¿Cuánto es?
4. ¿Por qué esta medida no sirve?

```dax
Pago := 80 * tAgua[litros]
```

### Solución

1. `=tAgua[litros] / SUM(tAgua[litros])`
2. La suma es 200. A, 0.15: 30 entre 200. B, 0.25: 50 entre 200. C, 0.6: 120 entre 200.
3. `=80 * tAgua[litros] / SUM(tAgua[litros])`. A paga 12; B, 20; C, 48. Juntos son 80.
4. Porque en una medida no hay contexto de fila. Hay tres valores de litros y la fórmula no dice cuál usar.

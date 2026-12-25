---
titulo: Rango
ensena: rango
terminos: [rango de celdas, rangos de celdas]
referencia: https://support.microsoft.com/es-es/excel/get-started/overview-of-formulas-in-excel
busqueda: [rango, rango de celdas, dos puntos, varias celdas]
---

## Qué aprenderás

A nombrar un bloque de celdas con dos direcciones, como B2:B4, y a contar cuántas celdas tiene.

## Para qué sirve

Para hablar de todas las cantidades de los pedidos tendrías que nombrarlas una por una: B2, B3, B4… Es largo y es fácil saltarse una.

## Idea intuitiva

Un rango es un bloque de celdas vecinas. Se nombra con la primera celda, dos puntos y la última: B2:B4 va de B2 a B4, las dos incluidas. Los dos puntos se leen «hasta».

```hoja
datos:
  - [Pedido, Cantidad, Precio]
  - [101, 2, 100]
  - [102, 1, 300]
  - [103, 2, 300]
pestana: Pedidos
mostrar: A1:C4
seleccionar: B2:B4
descripcion: En la hoja Pedidos está marcado el rango B2:B4, las tres cantidades de la columna B, de la fila 2 a la 4.
```

## Definición precisa

Un rango de celdas es un rectángulo de celdas de una hoja. Se escribe con la celda de la esquina superior izquierda, dos puntos y la de la esquina inferior derecha. La ayuda de Excel da dos ejemplos: A10:A20 es la columna A de la fila 10 a la 20, y B15:E15 es la fila 15 de la columna B a la E.

## Ejemplo [1] · Contar las celdas de un rango

¿Cuántas celdas tiene A2:A4? Cuenta las filas de la 2 a la 4, incluidas las dos.

```hoja
datos:
  - [Pedido, Cantidad, Precio]
  - [101, 2, 100]
  - [102, 1, 300]
  - [103, 2, 300]
pestana: Pedidos
mostrar: A1:C4
seleccionar: A2:A4
descripcion: Está marcado el rango A2:A4, con los pedidos 101, 102 y 103.
```

### Resultado

3 celdas, las filas 2, 3 y 4: los pedidos 101, 102 y 103.

## Ejemplo [2] · Un rango de varias columnas

B2:C3 tiene sus esquinas en B2 y C3, así que abarca dos columnas y dos filas.

```hoja
datos:
  - [Pedido, Cantidad, Precio]
  - [101, 2, 100]
  - [102, 1, 300]
  - [103, 2, 300]
pestana: Pedidos
mostrar: A1:C4
seleccionar: B2:C3
descripcion: Está marcado el rango B2:C3, un cuadrado de cuatro celdas con la cantidad y el precio de los pedidos 101 y 102.
```

### Resultado

4 celdas: 2 columnas por 2 filas. Son la cantidad y el precio de los pedidos 101 y 102.

## Comprueba

¿Cuántas celdas tiene A2:A9?

### Respuesta

Ocho: las filas 2, 3, 4, 5, 6, 7, 8 y 9.

## Error frecuente

Restar los números de fila y olvidar un extremo: para A3:A7, 7 − 3 = 4. Faltaría una celda, porque A3 y A7 también cuentan. Suma 1 a la resta: 7 − 3 + 1 = 5. Si el rango tiene varias columnas, multiplica después por cuántas son.

## Para recordar

Dos esquinas bastan para nombrar un bloque de cualquier tamaño.

¿Dudas del número de celdas? Cuéntalas en un caso pequeño.

## Ejercicio

En esta hoja Catálogo, ¿qué rango ocupan los tres precios? ¿Cuántas celdas tiene A1:C1?

```hoja
datos:
  - [Producto, Categoría, Precio]
  - [Teclado, Electrónica, 100]
  - [Monitor, Electrónica, 300]
  - [Cable, Accesorios, 50]
pestana: Catálogo
mostrar: A1:C4
seleccionar: A1
descripcion: La hoja Catálogo. En la fila 1 están los títulos Producto, Categoría y Precio, y en las filas 2 a 4 el teclado, el monitor y el cable.
```

### Solución

C2:C4, porque los precios están en la columna C, de la fila 2 a la 4. A1:C1 tiene 3 celdas: los títulos Producto, Categoría y Precio.

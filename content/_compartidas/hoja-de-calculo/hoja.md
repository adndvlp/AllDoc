---
titulo: Hoja
ensena: hoja
terminos: [hoja, hojas]
anticipa: [celda]
referencia: https://support.microsoft.com/es-es/excel/get-started/overview-of-formulas-in-excel
busqueda: [hoja, hoja de cálculo, filas, columnas, pestaña]
---

## Qué aprenderás

A encontrar un dato en una hoja por su columna y su fila.

## Para qué sirve

Si anotas los pedidos de una tienda en un párrafo, para saber un precio tienes que leerlo entero. En una cuadrícula cada dato tiene su lugar y lo encuentras de un vistazo.

## Idea intuitiva

Una hoja es un papel cuadriculado. Las **columnas** van de arriba abajo y se nombran con letras. Las **filas** van de izquierda a derecha y se nombran con números.

```hoja
datos:
  - [Pedido, Cantidad, Precio]
  - [101, 2, 100]
  - [102, 1, 300]
  - [103, 2, 300]
pestana: Pedidos
mostrar: A1:C4
seleccionar: C4
descripcion: Una hoja llamada Pedidos. Las columnas se llaman A, B y C, y las filas van de la 1 a la 4. La casilla marcada está en la columna C y en la fila 4, y contiene el precio del pedido 103, que es 300.
```

El precio del pedido 103 está en la columna C, fila 4. Cada casilla se llama celda, y de ellas trata la ficha siguiente. Arriba, un recuadro nombra la marcada: C4. Abajo, la pestaña dice el nombre de la hoja: Pedidos.

## Definición precisa

Una hoja es una cuadrícula de filas y columnas. Las columnas se nombran con letras desde la A, y después de la Z con dos letras (AA, AB, AC…). Las filas se numeran desde el 1. Un archivo puede tener varias hojas, cada una con su nombre en una pestaña.

## Ejemplo [1] · Encontrar un dato por su columna y su fila

¿Cuántas unidades pidió el pedido 102?

1. En la fila 1, busca el título Cantidad: columna B.
2. En la columna A, busca 102: fila 3.
3. Lee el cruce de las dos.

```hoja
datos:
  - [Pedido, Cantidad, Precio]
  - [101, 2, 100]
  - [102, 1, 300]
  - [103, 2, 300]
pestana: Pedidos
mostrar: A1:C4
seleccionar: B3
descripcion: En la hoja Pedidos está marcada la casilla de la columna B y la fila 3. Contiene 1, la cantidad del pedido 102.
```

### Resultado

1 unidad, en el cruce de la columna B y la fila 3.

## Ejemplo [2] · Pasar de una hoja a otra

El archivo de la tienda tiene dos hojas, Pedidos y Clientes. Elige Clientes por su pestaña.

```hoja
datos:
  - [Nombre, País]
  - [Ana, México]
  - [Luis, México]
  - [Marta, España]
pestana: Clientes
mostrar: A1:B4
seleccionar: A1
descripcion: La hoja Clientes tiene su propia cuadrícula. En la fila 1 están los títulos Nombre y País, en las columnas A y B. Está marcada la primera casilla, en la columna A y la fila 1.
```

### Resultado

Clientes es otra cuadrícula, que también empieza en la columna A y la fila 1. Por eso la columna A y la fila 2 guardan 101 en Pedidos y Ana en Clientes.

## Comprueba

En la hoja Pedidos, la del primer dibujo, ¿qué hay en la columna C, fila 2?

### Respuesta

100, el precio del pedido 101: la columna C es la de Precio y la fila 2, la del pedido 101.

## Error frecuente

Decir «la fila C» o «la columna 3». Las letras siempre nombran columnas y los números, filas. Quien busca «la columna 3» acaba en la fila 3 y lee otro dato.

## Para recordar

Arriba, letras; a la izquierda, números.

Cambiar de pestaña es cambiar de papel, no borrar el anterior.

## Ejercicio

En esta hoja Productos, ¿en qué columna y en qué fila está el precio del cable?

```hoja
datos:
  - [Producto, Categoría, Precio]
  - [Teclado, Electrónica, 100]
  - [Monitor, Electrónica, 300]
  - [Cable, Accesorios, 50]
pestana: Productos
mostrar: A1:C4
seleccionar: A1
descripcion: La hoja Productos. En la fila 1 están los títulos Producto, Categoría y Precio. Las filas 2 a 4 guardan el teclado, el monitor y el cable con su categoría y su precio.
```

### Solución

Columna C, fila 4: vale 50. Los precios están bajo el título Precio y el cable ocupa la fila 4.

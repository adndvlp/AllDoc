---
titulo: Hoja
ensena: hoja
terminos: [hoja, hojas]
anticipa: [celda]
referencia: https://support.microsoft.com/es-es/excel/get-started/overview-of-formulas-in-excel
busqueda: [hoja, hoja de cálculo, filas, columnas, pestaña]
---

## Qué aprenderás

A reconocer una hoja: una cuadrícula con las columnas marcadas con letras y las filas con números. Podrás encontrar un dato diciendo en qué columna y en qué fila está.

## Para qué sirve

Anotas los pedidos de una tienda: número de pedido, cantidad y precio. Si lo escribes todo seguido en un párrafo, para saber el precio del tercer pedido tienes que leerlo entero. Si cada pedido ocupa su propio renglón y cada dato tiene un lugar fijo, lo encuentras de un vistazo. Una hoja te da ese orden ya preparado.

## Idea intuitiva

Una hoja es como un papel cuadriculado. Las columnas, que van de arriba abajo, se marcan con letras. Los renglones, que en una hoja se llaman filas y van de izquierda a derecha, se marcan con números. Cada dato ocupa una casilla, y cualquier casilla se encuentra diciendo su columna y su fila.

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

Las letras de arriba nombran las columnas y los números de la izquierda nombran las filas. Para encontrar el precio del pedido 103 no hace falta leer todo: bajas por la columna C hasta la fila 4. Encima de la cuadrícula, el cuadro de nombres escribe juntas la letra y el número de la casilla marcada, C4. Debajo aparece el nombre de la hoja, Pedidos. A cada casilla se la llama celda, y en la ficha siguiente aprenderás a usar esos nombres.

## Definición precisa

Una hoja es una cuadrícula de filas y columnas. Las columnas se identifican con letras, empezando por A de izquierda a derecha, y las filas con números, empezando por 1 de arriba abajo. Después de la columna Z, los nombres pasan a tener dos letras (AA, AB, AC…). Un mismo archivo puede reunir varias hojas, y cada una tiene un nombre propio que se muestra en una pestaña.

## Ejemplo [1] · Encontrar un dato por su columna y su fila

En la hoja Pedidos quieres saber qué cantidad pidió el pedido 102. Primero busca, en la fila 1, el título Cantidad: está en la columna B. Después busca, en la columna A, el pedido 102: está en la fila 3. El dato está donde se cruzan esa columna y esa fila.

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

El pedido 102 pidió 1 unidad. La columna B guarda las cantidades porque su título, en la fila 1, dice Cantidad; la fila 3 guarda el pedido 102 porque ese número está en su columna A. Su cruce es la única casilla con ese dato.

## Ejemplo [2] · Pasar de una hoja a otra

Un archivo de la tienda tiene dos hojas: Pedidos y Clientes. Cada una tiene su propia cuadrícula, que empieza otra vez en la columna A y en la fila 1. Para ver los clientes, eliges la hoja Clientes por el nombre de su pestaña.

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

La hoja Clientes muestra otros datos en las mismas posiciones: su columna A guarda nombres, no números de pedido. Cada hoja es una cuadrícula independiente dentro del mismo archivo, así que la columna A y la fila 2 contienen 101 en Pedidos y Ana en Clientes.

## Comprueba

En la hoja Pedidos, ¿qué precio aparece en la columna C y en la fila 2? ¿Y a qué pedido corresponde?

### Respuesta

100, del pedido 101. La columna C guarda los precios, porque su título en la fila 1 es Precio. En la fila 2, la columna A dice 101, así que ese precio es del pedido 101.

## Error frecuente

Intercambiar columnas y filas: buscar «la fila C» o «la columna 3». En la hoja, las letras solo nombran columnas y los números solo nombran filas, así que esas posiciones no existen. Quien busca «la columna 3» suele acabar en la fila 3 y lee un dato equivocado. La corrección es usar siempre la letra para la columna, que va de arriba abajo, y el número para la fila, que va de izquierda a derecha.

## Para recordar

Las letras señalan columnas; los números, filas.

Cada pestaña abre una cuadrícula distinta que vuelve a empezar en A y en 1.

Un dato queda ubicado con dos señas: una letra y un número.

## Ejercicio

Esta es la hoja Productos de la misma tienda. ¿En qué columna y en qué fila está el precio del cable?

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

En la columna C y en la fila 4, y vale 50. Los precios están en la columna C, porque ahí está el título Precio. El cable está en la fila 4, porque la palabra Cable aparece en la columna A de esa fila.

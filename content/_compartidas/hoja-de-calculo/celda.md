---
titulo: Celda
ensena: celda
terminos: [celda, celdas, referencia de celda]
referencia: https://support.microsoft.com/es-es/office/glosario-de-excel-53b6ce43-1a9f-4ac2-a33c-d6f64ea2d1fc
busqueda: [celda, dirección de celda, A1, B3]
---

## Qué aprenderás

A encontrar una celda a partir de su dirección, por ejemplo B3, y a escribir la dirección de una celda que estás viendo.

## Para qué sirve

Si alguien te dice «el total está en la tercera casilla de la segunda columna», tienes que contar y es fácil equivocarse. Si te dice «está en B3», vas directo a ese lugar. Para hablar de un dato sin dudas, cada casilla de una hoja necesita un nombre corto que no se repita dentro de esa hoja.

## Idea intuitiva

Cada casilla de una hoja se llama celda. Su dirección es la letra de su columna seguida del número de su fila. Funciona como una esquina, que queda señalada por las dos calles que se cruzan en ella, pero con un orden fijo: primero la letra y después el número. B3 es la casilla donde se cruzan la columna B y la fila 3.

```hoja
datos:
  - [Pedido, Cantidad, Precio]
  - [101, 2, 100]
  - [102, 1, 300]
  - [103, 2, 300]
pestana: Pedidos
mostrar: A1:C4
seleccionar: B3
descripcion: La celda marcada está donde se cruzan la columna B y la fila 3. Su dirección es B3 y contiene 1.
```

Dentro de una hoja no hay dos celdas con la misma dirección, porque cada columna y cada fila se cruzan en un solo punto. En otra hoja, B3 es otra celda, con su propio contenido.

## Definición precisa

Una celda es la casilla que se forma donde se cruzan una fila y una columna de una hoja. Su dirección, que la documentación oficial de Excel llama referencia de celda, se escribe con la letra de la columna seguida del número de la fila. Por ejemplo, la celda donde se cruzan la columna B y la fila 3 es B3. La letra va siempre primero.

## Ejemplo [1] · Encontrar una celda por su dirección

En la hoja Pedidos te piden el valor de C2. Separa la dirección en sus dos partes: C es la columna y 2 es la fila. Busca la letra C arriba y baja por esa columna hasta la fila 2.

```hoja
datos:
  - [Pedido, Cantidad, Precio]
  - [101, 2, 100]
  - [102, 1, 300]
  - [103, 2, 300]
pestana: Pedidos
mostrar: A1:C4
seleccionar: C2
descripcion: Está marcada la celda C2, en la columna C y en la fila 2. Contiene 100.
```

### Resultado

C2 contiene 100. La columna C guarda los precios y la fila 2 corresponde al pedido 101, así que C2 es el precio de ese pedido.

## Ejemplo [2] · Escribir la dirección de una celda que ves

Ahora haces el camino inverso. Quieres decirle a alguien dónde está la cantidad del pedido 103 sin explicarle toda la hoja. Encuentra la celda, mira la letra de su columna y el número de su fila, y escríbelos juntos.

```hoja
datos:
  - [Pedido, Cantidad, Precio]
  - [101, 2, 100]
  - [102, 1, 300]
  - [103, 2, 300]
pestana: Pedidos
mostrar: A1:C4
seleccionar: B4
descripcion: Está marcada la cantidad del pedido 103. Arriba de su columna se lee la letra B y a la izquierda de su fila, el número 4.
```

### Resultado

La dirección es B4. La cantidad está en la columna B, la de las cantidades, y el pedido 103 ocupa la fila 4. Con escribir «B4» basta para que cualquiera encuentre ese 2 sin buscarlo.

## Comprueba

¿Qué celda está justo debajo de B3? ¿Y justo a su derecha?

### Respuesta

Debajo está B4: sigues en la misma columna, así que la letra no cambia, y bajas una fila, así que el número sube de 3 a 4. A la derecha está C3: sigues en la misma fila, así que el número no cambia, y pasas a la columna siguiente, de B a C.

## Error frecuente

Contar las filas desde el primer dato en lugar de leer su número. En la hoja Pedidos, quien busca la cantidad del primer pedido piensa «primera fila» y escribe B1. Pero B1 contiene el título Cantidad, no un dato, porque la fila 1 está ocupada por los títulos. El primer pedido está en la fila 2, así que su cantidad es B2. La corrección es leer el número que aparece a la izquierda de la fila, sin contar.

## Para recordar

Columna primero, fila después: B3 y nunca 3B.

Cada dirección señala una única casilla de su hoja.

El número de fila se lee en el borde izquierdo; no se cuenta.

## Ejercicio

Esta es la hoja Productos. ¿Qué contiene B3? ¿Qué dirección tiene el precio del teclado?

```hoja
datos:
  - [Producto, Categoría, Precio]
  - [Teclado, Electrónica, 100]
  - [Monitor, Electrónica, 300]
  - [Cable, Accesorios, 50]
pestana: Productos
mostrar: A1:C4
seleccionar: A1
descripcion: La hoja Productos. En la fila 1 están los títulos Producto, Categoría y Precio. Las filas 2 a 4 guardan el teclado, el monitor y el cable.
```

### Solución

B3 contiene Electrónica: la columna B guarda las categorías y la fila 3 es la del monitor. El precio del teclado está en C2, porque los precios están en la columna C y el teclado ocupa la fila 2. Vale 100.

---
titulo: Celda
ensena: celda
terminos: [celda, celdas, referencia de celda]
referencia: https://support.microsoft.com/es-es/office/glosario-de-excel-53b6ce43-1a9f-4ac2-a33c-d6f64ea2d1fc
busqueda: [celda, dirección de celda, A1, B3]
---

## Qué aprenderás

A leer y escribir la dirección de una celda, como B3.

## Para qué sirve

«La tercera casilla de la segunda columna» obliga a contar. «B3» te lleva directo.

## Idea intuitiva

Cada casilla de una hoja es una celda. Su dirección es la letra de su columna y el número de su fila, en ese orden: B3 es el cruce de la columna B y la fila 3.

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

En una hoja no hay dos celdas con la misma dirección. Otra hoja tiene su propia B3.

## Definición precisa

Una celda es el cruce de una fila y una columna de una hoja. Su dirección, que la ayuda de Excel llama referencia de celda, es la letra de la columna seguida del número de la fila.

## Ejemplo [1] · Encontrar una celda por su dirección

¿Qué hay en C2? C es la columna y 2, la fila.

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

100, el precio del pedido 101.

## Ejemplo [2] · Escribir la dirección de una celda que ves

¿Qué dirección tiene la cantidad del pedido 103? Lee la letra de arriba y el número de la izquierda.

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

B4: columna B, fila 4. Con decir «B4», cualquiera encuentra ese 2.

## Comprueba

¿Qué celda está justo debajo de B3? ¿Y justo a su derecha?

### Respuesta

Debajo, B4: misma columna y una fila más. A la derecha, C3: misma fila y la columna siguiente.

## Error frecuente

Contar las filas desde el primer dato. La cantidad del primer pedido no está en B1, porque la fila 1 tiene los títulos: está en B2. Lee el número del borde izquierdo en vez de contar.

## Para recordar

Columna primero, fila después: B3 y nunca 3B.

Cada dirección señala una única casilla de su hoja.

El número de fila se lee en el borde izquierdo; no se cuenta.

## Ejercicio

En esta hoja Productos, ¿qué contiene B3? ¿Qué dirección tiene el precio del teclado?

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

B3 contiene Electrónica, la categoría del monitor. El precio del teclado está en C2: columna de precios, fila del teclado.

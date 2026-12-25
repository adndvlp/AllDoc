---
monta: hoja-de-calculo/celda
orden: 7
referencia: https://developers.google.com/workspace/sheets/api/guides/concepts?hl=es-419
---

## Definición precisa

Una celda es el cruce de una fila y una columna de una hoja. Su dirección, o referencia de celda, es la letra de la columna seguida del número de la fila. Google llama «notación A1» a esta manera de escribirla.

## Ejemplo [1] · Ir a una celda con el cuadro de nombre

En la hoja Clientes, ve a la celda B4:

1. Haz clic en el cuadro de nombre (Name box), arriba a la izquierda.
2. Escribe B4 en lugar de lo que tenga. Se ve así:

```interfaz
app: google-sheets
resaltar: cuadro-de-nombre
valores:
  nombre-del-archivo: Tienda
  pestanas: [Ventas, Clientes, Productos, Practica]
  cuadro-de-nombre: B4
hoja:
  datos: google-ventas@1
  pestana: Clientes
  mostrar: A1:C4
  seleccionar: A1
descripcion: Google Sheets muestra la hoja Clientes con A1 seleccionada. En el cuadro de nombre, resaltado, está escrito B4, antes de pulsar Entrar.
```

3. Pulsa Entrar (Enter).

### Resultado

Google Sheets marca B4, que contiene Marta.

```interfaz
app: google-sheets
resaltar: cuadro-de-nombre
valores:
  nombre-del-archivo: Tienda
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos: google-ventas@1
  pestana: Clientes
  mostrar: A1:C4
  seleccionar: B4
descripcion: Ahora está seleccionada la celda B4, que contiene Marta, y el cuadro de nombre muestra B4.
```

## Ejemplo [2] · Leer la dirección en el cuadro de nombre

En la hoja Productos, haz clic en el precio de la Lampara, 200, y mira el cuadro de nombre.

```interfaz
app: google-sheets
resaltar: cuadro-de-nombre
valores:
  nombre-del-archivo: Tienda
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos: google-ventas@1
  pestana: Productos
  mostrar: A1:D5
  seleccionar: D4
descripcion: Google Sheets muestra la hoja Productos con la celda del precio de la Lampara seleccionada. Contiene 200, y el cuadro de nombre, resaltado, muestra D4.
```

### Resultado

D4: columna D, la de precio, y fila 4, la de la Lampara. Al hacer clic en una celda, el cuadro te da su dirección.

## Ejercicio

El dibujo muestra solo las columnas D, E y F de la hoja Ventas. Escribes E4 en el cuadro de nombre y pulsas Entrar. ¿Qué contiene esa celda? ¿Qué escribirías para ir al precio del pedido de la fila 3?

```interfaz
app: google-sheets
resaltar: cuadro-de-nombre
valores:
  nombre-del-archivo: Tienda
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos: google-ventas@1
  pestana: Ventas
  mostrar: D1:F4
  seleccionar: D1
descripcion: Google Sheets muestra la hoja Ventas. En las columnas D, E y F están los títulos producto_id, cantidad y precio, y en las filas 2 a 4 los datos de tres pedidos.
```

### Solución

E4 contiene 2, la cantidad de ese pedido. Para el precio de la fila 3 escribes F3, que contiene 300.

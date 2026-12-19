---
titulo: Inmovilizar paneles
orden: 50
ensena: inmovilizar-paneles
terminos: [inmovilizar paneles, Inmovilizar paneles]
referencia: https://support.microsoft.com/es-es/office/inmovilizar-paneles-para-bloquear-filas-y-columnas-dab2ffc9-020d-4026-8121-67dd25f2508f
busqueda: [Ctrl flechas, freeze panes, encabezados, inmovilizar, fijar fila]
---

## Qué aprenderás

A dejar fija la fila de títulos mientras bajas por la hoja.

## Para qué sirve

Al bajar hasta los últimos pedidos, la fila 1 desaparece de la pantalla y ya no sabes qué guarda cada columna.

## Idea intuitiva

Inmovilizar es como sujetar con un clip la primera línea de una lista larga: el resto se desplaza por debajo y los títulos siguen a la vista. Una línea gruesa marca dónde termina la parte fija.

```hoja
datos:
  - [Pedido, Cantidad]
  - [101, 2]
  - [102, 1]
  - [103, 2]
  - [104, 3]
  - [105, 2]
  - [106, 4]
pestana: Pedidos
inmovilizar: 1
mostrar: A5:B7
seleccionar: A7
descripcion: La hoja Pedidos desplazada hacia abajo. La fila 1, con los títulos Pedido y Cantidad, sigue arriba; debajo de una línea gruesa se ven las filas 5 a 7.
```

## Definición precisa

Según la ayuda de Excel, Inmovilizar paneles inmoviliza las filas superiores y las columnas a la izquierda de la celda seleccionada, para que sigan visibles mientras te desplazas por el resto de la hoja. Cada parte que se mueve por separado se llama panel.

## Ejemplo [1] · Fijar títulos

En la hoja Sales, deja fija la fila 1:

1. Haz clic en A2, la celda justo debajo de la fila que quieres fijar.
2. En la cinta, pulsa la pestaña Vista (View) y después el botón Inmovilizar paneles (Freeze Panes). En la lista que se abre, elige la opción que se llama igual. Inmovilizar fila superior fijaría solo la fila 1; esta opción fija lo que quede arriba y a la izquierda de la celda elegida.

```interfaz
app: excel-menu
resaltar: [boton, lista]
valores:
  cinta: [Archivo, Inicio, Insertar, Fórmulas, Datos, Vista]
  boton: Inmovilizar paneles ▾
  lista: [Inmovilizar paneles, Inmovilizar fila superior, Inmovilizar primera columna]
elegir:
  cinta: Vista
  lista: Inmovilizar paneles
descripcion: La cinta con la pestaña Vista elegida. Debajo, el botón Inmovilizar paneles con su lista abierta y la opción Inmovilizar paneles elegida.
```

3. Baja hasta el último pedido y haz clic en él.

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  cinta: [Archivo, Inicio, Insertar, Fórmulas, Datos, Vista]
  pestanas: [Sales, Customers, Products, Targets, Leads, Scratch]
hoja:
  datos: excel-ventas@1
  pestana: Sales
  inmovilizar: 1
  mostrar: A6:B9
  seleccionar: A9
descripcion: Excel con la hoja Sales desplazada hasta los últimos pedidos. La fila 1, con order_id y order_date, sigue arriba sobre una línea gruesa; debajo se ven las filas 6 a 9.
```

### Resultado

Aunque ves las filas 6 a 9, la fila 1 sigue arriba con order_id (número de pedido) y order_date (fecha del pedido, en orden año-mes-día).

## Comprueba

Haces clic en B2 y eliges Inmovilizar paneles. ¿Qué queda fijo?

### Respuesta

La fila 1 y la columna A: Excel fija las filas que hay encima de la celda elegida y las columnas a su izquierda.

## Error frecuente

Hacer clic en una celda del medio, como C5, antes de inmovilizar. Excel fija las cuatro filas de encima y las dos columnas de la izquierda, y casi no queda espacio para desplazarse. Para fijar solo la fila 1, haz clic en A2.

## Para recordar

Queda fijo lo que está arriba y a la izquierda de la celda elegida.

Inmovilizar cambia lo que ves, no los datos.

## Ejercicio

En la hoja Customers quieres fijar las dos primeras filas, sin ninguna columna. ¿En qué celda haces clic antes de inmovilizar?

### Solución

En A3: encima tiene las filas 1 y 2, y a su izquierda no hay columnas.

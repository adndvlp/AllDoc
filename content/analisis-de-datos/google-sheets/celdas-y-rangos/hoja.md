---
monta: hoja-de-calculo/hoja
orden: 5
referencia: https://developers.google.com/workspace/sheets/api/guides/concepts?hl=es-419
---

## Definición precisa

En Google Sheets, la aplicación de Google para ordenar datos en cuadrículas, una hoja es una cuadrícula de filas y columnas con su propio nombre. Cada una se abre desde su pestaña. Las columnas llevan letras y, después de la Z, siguen con dos (AA, AB, AC…). Las filas llevan números desde el 1. El signo más (+), junto a las pestañas, agrega otra hoja.

## Ejemplo [1] · Encontrar un dato por su columna y su fila

Desde aquí los dibujos muestran Google Sheets, que se usa en el navegador. Cada dibujo enseña solo una parte de la hoja. Sigue los pasos con la vista: en «Celdas y rangos» tendrás un archivo para hacerlos tú. Cada zona lleva también su nombre en inglés, por si tu Google Sheets está en inglés. Fíjate solo en la cuadrícula.

El archivo se llama Tienda; en Google Sheets los nombres no llevan extensión. En su hoja Productos, ¿cuánto cuesta el Monitor?

1. En la fila 1, busca precio: columna D.
2. En la columna B, nombre, busca Monitor: fila 3.

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Tienda
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos: google-ventas@1
  pestana: Productos
  mostrar: A1:D5
  seleccionar: D3
descripcion: Google Sheets con el archivo Tienda y la hoja Productos. En la fila 1 están los títulos id, nombre, categoria y precio, y en las filas 2 a 5 el Mouse, el Monitor, la Lampara y la Silla. Está marcada la casilla de la columna D y la fila 3, que contiene 300.
```

### Resultado

300, en el cruce de la columna D y la fila 3. La columna A, id, guarda un código para cada producto. En categoria, Tech es tecnología y Home, hogar. Los títulos de Tienda están escritos sin tildes.

## Ejemplo [2] · Pasar de una hoja a otra

Tienda tiene cuatro hojas, una por pestaña. No las confundas con las pestañas del navegador, que están arriba: estas quedan debajo de la cuadrícula. La subrayada es la que ves: Ventas, con un pedido en cada fila. Haces clic en Clientes.

```interfaz
app: google-sheets
resaltar: pestanas
valores:
  nombre-del-archivo: Tienda
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos: google-ventas@1
  pestana: Ventas
  mostrar: A1:B4
  seleccionar: A1
descripcion: Google Sheets muestra la hoja Ventas, con los títulos id y fecha en las columnas A y B y los pedidos 101, 102 y 103. Debajo están el botón del signo más y las cuatro pestañas. Ventas está marcada como la hoja visible.
```

### Resultado

Ahora ves Clientes, otra cuadrícula que también empieza en la columna A y la fila 1. Ventas sigue igual: solo cambiaste de hoja.

```interfaz
app: google-sheets
resaltar: pestanas
valores:
  nombre-del-archivo: Tienda
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos: google-ventas@1
  pestana: Clientes
  mostrar: A1:B4
  seleccionar: A1
descripcion: Google Sheets muestra la hoja Clientes, con los títulos id y nombre en las columnas A y B y los clientes Ana, Luis y Marta. Debajo están las mismas cuatro pestañas, y Clientes está marcada como la hoja visible.
```

## Ejercicio

En Clientes, ¿en qué columna y en qué fila está el país de John? Los países están en inglés (Spain es España y USA, Estados Unidos).

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Tienda
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos: google-ventas@1
  pestana: Clientes
  mostrar: A1:C6
  seleccionar: A1
descripcion: Google Sheets muestra la hoja Clientes. En la fila 1 están los títulos id, nombre y pais, y en las filas 2 a 6 los clientes Ana, Luis, Marta, John y Diego con su país. La casilla del país de Diego está vacía.
```

### Solución

Columna C, fila 5: USA. Los países están bajo pais y John ocupa la fila 5. La casilla del país de Diego está vacía: no se anotó.

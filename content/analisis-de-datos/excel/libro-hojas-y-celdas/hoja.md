---
monta: hoja-de-calculo/hoja
orden: 5
---

## Definición precisa

En Excel, la hoja se llama hoja de cálculo. Tras la Z, las columnas siguen con dos letras (AA, AB…) y después con tres; las filas llegan a 1 048 576. Las pestañas de hoja, bajo la cuadrícula, muestran sus nombres, y el signo más (+) añade otra.

## Ejemplo [1] · Encontrar un dato por su columna y su fila

Desde aquí las maquetas dibujan Excel: si no lo tienes, basta con mirarlas. Cada zona lleva también su nombre en inglés, por si tu Excel está en inglés. Fíjate solo en la cuadrícula.

En la hoja Products (productos) de ventas.xlsx, ¿cuánto cuesta el Monitor?

1. En la fila 1, busca price (precio): columna D.
2. En la columna B, product_name (nombre del producto), busca Monitor: fila 3.

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  pestanas: [Sales, Customers, Products, Targets, Leads, Scratch]
hoja:
  datos: excel-ventas@1
  pestana: Products
  mostrar: B1:D4
  seleccionar: D3
descripcion: Excel con el archivo ventas.xlsx y la hoja Products. Se ven las columnas B, C y D, con los títulos product_name, category y price, y las filas 1 a 4. Está marcada la casilla de la columna D y la fila 3, que contiene 300.
```

### Resultado

300, en el cruce de la columna D y la fila 3. La maqueta omite la columna A, que guarda un código de producto.

## Ejemplo [2] · Pasar de una hoja a otra

ventas.xlsx tiene seis hojas, una por pestaña. La subrayada es la que ves: Sales (ventas), con order_id (número de pedido) en la columna A. Haz clic en Customers (clientes).

```interfaz
app: excel
resaltar: pestanas
valores:
  barra-de-titulo: ventas.xlsx - Excel
  pestanas: [Sales, Customers, Products, Targets, Leads, Scratch]
hoja:
  datos: excel-ventas@1
  pestana: Sales
  mostrar: A1:A4
  seleccionar: A1
descripcion: Excel muestra la hoja Sales, con el título order_id y los números de pedido 101, 102 y 103 en la columna A. Debajo están las seis pestañas y el botón del signo más. Sales está marcada como la hoja visible.
```

### Resultado

Ahora ves Customers, con name (nombre) y country (país); Mexico es México y Spain, España. Su columna A, con un código de cliente, queda fuera de la maqueta. Sales sigue igual: solo cambiaste de hoja.

```interfaz
app: excel
resaltar: pestanas
valores:
  barra-de-titulo: ventas.xlsx - Excel
  pestanas: [Sales, Customers, Products, Targets, Leads, Scratch]
hoja:
  datos: excel-ventas@1
  pestana: Customers
  mostrar: B1:C4
  seleccionar: B1
descripcion: Excel muestra la hoja Customers, con los títulos name y country en las columnas B y C, y los clientes Ana, Luis y Marta. Debajo están las mismas seis pestañas, y Customers está marcada como la hoja visible.
```

## Ejercicio

En Customers, ¿en qué columna y en qué fila está el país de Eva? La maqueta omite la columna A.

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  pestanas: [Sales, Customers, Products, Targets, Leads, Scratch]
hoja:
  datos: excel-ventas@1
  pestana: Customers
  mostrar: B1:C6
  seleccionar: B1
descripcion: Excel muestra la hoja Customers. En las columnas B y C están los títulos name y country, y en las filas 2 a 6 los clientes Ana, Luis, Marta, Leo y Eva con su país. La casilla del país de Leo está vacía.
```

### Solución

Columna C, fila 6: Mexico, es decir, México. Los países están bajo country y Eva ocupa la fila 6. La casilla del país de Leo está vacía: no se anotó.

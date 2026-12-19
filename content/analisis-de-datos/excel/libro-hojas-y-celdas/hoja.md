---
monta: hoja-de-calculo/hoja
orden: 5
---

## Definición precisa

En Excel, cada hoja se llama hoja de cálculo. Excel nombra las columnas con letras (de A a XFD, 16.384 columnas) y las filas con números (del 1 al 1.048.576). Después de la columna Z, los nombres pasan a tener dos letras (AA, AB, AC…) y más adelante tres. Un archivo de Excel puede tener varias hojas. Sus nombres aparecen en las pestañas de hoja, debajo de la cuadrícula, y el botón del signo más (+) que está junto a ellas añade una hoja nueva.

## Ejemplo [1] · Encontrar un dato por su columna y su fila

Desde aquí, las maquetas dibujan la ventana de Excel. Si tienes Excel, puedes repetir cada paso en él; si no, basta con seguir la maqueta, que muestra lo que verías. Cada zona resaltada lleva su nombre en español y, entre paréntesis, en inglés, por si tu Excel está en inglés. Por ahora fíjate solo en la cuadrícula: las demás zonas se explican cuando hacen falta. Además, cada maqueta dibuja solo la parte de la hoja que el ejemplo necesita, así que no siempre empieza en la columna A. Las letras de arriba y los números de la izquierda te dicen qué parte estás viendo.

El archivo ventas.xlsx guarda los datos de una tienda. Sus hojas y sus títulos están en inglés, y la ficha los traduce. En la hoja Products, que significa productos, la fila 1 tiene los títulos product_name (nombre del producto), category (categoría) y price (precio). Esta maqueta empieza en la columna B, porque la columna A guarda un código de cada producto que aquí no hace falta. Quieres saber el precio del Monitor. Busca el título price en la fila 1: está en la columna D. Después busca Monitor en la columna B: está en la fila 3.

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

El Monitor cuesta 300. La columna D guarda los precios porque su título, en la fila 1, es price. La fila 3 es la del Monitor porque ese nombre aparece en su columna B. El dato está en el cruce de las dos. En la columna C, Electronics significa electrónica y Accessories, accesorios.

## Ejemplo [2] · Pasar de una hoja a otra

El mismo archivo tiene seis hojas. Sus nombres aparecen en las pestañas de hoja (Sheet Tabs), debajo de la cuadrícula: Sales (ventas), Customers (clientes), Products (productos), Targets (objetivos), Leads (contactos) y Scratch (borrador). La pestaña subrayada es la de la hoja que ves: Sales, con sus números de pedido en la columna A. Haz clic en la pestaña Customers.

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

La cuadrícula cambia y muestra la hoja Customers. Ahora la pestaña subrayada es Customers.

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

Customers tiene su propia cuadrícula con otros datos: name es el nombre del cliente y country, su país (Mexico es México y Spain, España). Como todas, empieza en la columna A y en la fila 1. La maqueta la muestra desde la columna B porque la columna A guarda un código de cada cliente que aquí no hace falta. Los datos de Sales siguen guardados en su hoja; solo cambiaste la que ves. Cada pestaña abre una hoja distinta del mismo archivo.

## Ejercicio

En la hoja Customers, ¿en qué columna y en qué fila está el país de Eva? Recuerda que la maqueta empieza en la columna B.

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

En la columna C y en la fila 6, y dice Mexico, es decir, México. Los países están en la columna C, porque ahí está el título country. Eva está en la fila 6, porque su nombre aparece en la columna B de esa fila.

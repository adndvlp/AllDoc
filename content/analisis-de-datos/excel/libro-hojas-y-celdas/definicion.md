---
titulo: Libro, hojas y celdas
orden: 10
ensena: libro
terminos: [libro, libros]
referencia: https://support.microsoft.com/es-es/office/tareas-b%C3%A1sicas-en-excel-dc775dd1-fa52-430f-9c3c-d998d1735fca
busqueda: [libro, worksheet, celda, rango, libro de Excel, xlsx]
---

## Qué aprenderás

A reconocer un libro, el archivo de Excel que reúne una o varias hojas, y a decir cuántas hojas tiene uno y cómo se llaman.

## Para qué sirve

Una tienda anota sus pedidos, sus clientes y sus productos. Si lo mezcla todo en una sola cuadrícula, cada consulta se vuelve un desorden. Si lo guarda en tres archivos separados, tiene que abrir y buscar cada uno por su lado. Excel resuelve las dos cosas: guarda todo en un único archivo y pone cada tipo de dato en su propia hoja.

## Idea intuitiva

Un libro es el archivo de Excel, y funciona como un cuaderno: el cuaderno es uno solo, tiene varias hojas y en cada hoja se escribe en casillas. Al guardar el libro se guardan juntas todas sus hojas. Y como un cuaderno recién comprado, un libro recién creado trae una sola hoja: las demás se añaden cuando hacen falta.

```diagrama
tipo: contenedor
nodos:
  - {id: libro, rotulo: Libro ventas.xlsx}
  - {id: sales, rotulo: Hoja Sales, dentro: libro}
  - {id: a1, rotulo: Celda A1 · order_id, dentro: sales}
  - {id: a2, rotulo: Celda A2 · 101, dentro: sales}
  - {id: customers, rotulo: Hoja Customers, dentro: libro}
  - {id: b2, rotulo: Celda B2 · Ana, dentro: customers}
  - {id: products, rotulo: Hoja Products, dentro: libro}
  - {id: d2, rotulo: Celda D2 · 100, dentro: products}
descripcion: El libro ventas.xlsx contiene las hojas Sales, Customers y Products, entre otras. Cada hoja contiene sus propias celdas, como A2 con 101 en Sales o B2 con Ana en Customers.
```

El libro es la caja exterior: lo que guardas, abres y compartes como un solo archivo. Las hojas viven dentro de él, y las celdas, dentro de cada hoja. El diagrama dibuja solo tres hojas para no llenarse; en el ejemplo verás que ventas.xlsx tiene seis.

## Definición precisa

En Excel, cada archivo se llama libro. Cada libro tiene hojas, también llamadas hojas de cálculo, y se le pueden agregar tantas hojas como se quiera, o crear libros nuevos para separar los datos. Un libro nuevo empieza con una sola hoja. Al guardarlo, Excel pide un nombre y le añade la extensión xlsx, la de los libros de Excel.

## Ejemplo [1] · Contar las hojas de un libro

Abres el libro ventas.xlsx, el de la tienda de las fichas anteriores. La hoja que ves es Sales, que significa ventas, con los números de pedido en la columna A. Excel lo muestra en una ventana, el recuadro que ocupa la pantalla mientras trabajas. Mira dos zonas. Arriba del todo, la barra de título (Title Bar) muestra el nombre del archivo. Debajo de la cuadrícula, las pestañas de hoja (Sheet Tabs) muestran una pestaña por cada hoja del libro, seguidas del botón del signo más. Cuenta las pestañas, sin contar el signo más.

```interfaz
app: excel
resaltar: [barra-de-titulo, pestanas]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  pestanas: [Sales, Customers, Products, Targets, Leads, Scratch]
hoja:
  datos: excel-ventas@1
  pestana: Sales
  mostrar: A1:A4
  seleccionar: A1
descripcion: Excel con el libro ventas.xlsx abierto. La barra de título, resaltada, muestra ventas.xlsx. Las pestañas de hoja, resaltadas, son Sales, Customers, Products, Targets, Leads y Scratch; Sales es la hoja visible.
```

### Resultado

El libro ventas.xlsx tiene seis hojas: Sales, Customers, Products, Targets, Leads y Scratch. Son seis porque hay seis pestañas y cada pestaña corresponde a una hoja; el signo más no es una hoja, es el botón para añadir otra. Las seis están dentro de un único archivo, ventas.xlsx, así que al guardarlo se guardan todas a la vez.

## Comprueba

Creas un libro nuevo y le añades dos hojas con el botón del signo más que está junto a las pestañas. ¿Cuántos archivos tienes? ¿Cuántas hojas?

### Respuesta

Un archivo y tres hojas. Como dice la definición, el libro nuevo empieza con una sola hoja, y cada clic en el signo más añade una hoja dentro de ese mismo libro. Añadir hojas nunca crea archivos nuevos.

## Error frecuente

Crear un libro nuevo cuando lo que querías era una hoja nueva. Quien quiere separar los clientes de los pedidos hace clic en Archivo (File), la primera palabra de la cinta de opciones, que es la franja de botones bajo la barra de título. Después elige Nuevo (New) y Libro en blanco (Blank workbook). Así Excel crea otro libro, vacío y separado del primero: sus pestañas ya no muestran Sales ni las demás hojas. Al guardar, los clientes acaban en otro archivo. Para añadir una hoja al mismo libro se usa el botón del signo más, al final de las pestañas de hoja.

```interfaz
app: excel
resaltar: [cinta, pestanas]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  pestanas: [Sales, Customers, Products, Targets, Leads, Scratch]
hoja:
  datos: excel-ventas@1
  pestana: Sales
  mostrar: A1:A4
  seleccionar: A1
descripcion: Excel con el libro ventas.xlsx y dos zonas resaltadas. En la cinta de opciones, la palabra Archivo es el comienzo del camino que crea otro libro. Al final de las pestañas de hoja, el botón del signo más añade una hoja a este mismo libro.
```

En la maqueta, la cinta resaltada es donde empieza el camino equivocado, el de Archivo, y las pestañas resaltadas son donde está el correcto, el signo más.

## Para recordar

Un libro es un solo archivo con todas sus hojas dentro.

El signo más junto a las pestañas añade una hoja; Libro en blanco crea otro archivo.

Hay tantas hojas como pestañas abajo de la cuadrícula.

## Ejercicio

Abres un libro llamado tienda.xlsx y ves estas pestañas. ¿Cuántas hojas tiene? ¿Cuántos archivos son? Si añades una hoja para abril, ¿cuántas tendrá?

```interfaz
app: excel
resaltar: pestanas
valores:
  barra-de-titulo: tienda.xlsx - Excel
  pestanas: [Enero, Febrero, Marzo, Resumen]
hoja:
  datos:
    - [Día, Ventas]
    - [1, 200]
    - [2, 150]
  pestana: Enero
  mostrar: A1:B3
  seleccionar: A1
descripcion: Excel con el libro tienda.xlsx abierto en la hoja Enero, que anota las ventas de cada día. Las pestañas de hoja, resaltadas, son Enero, Febrero, Marzo y Resumen, seguidas del botón del signo más.
```

### Solución

Tiene cuatro hojas, una por pestaña: Enero, Febrero, Marzo y Resumen. Es un solo archivo, tienda.xlsx, porque todas las pestañas pertenecen al mismo libro. Con la hoja de abril tendrá cinco hojas y seguirá siendo un solo archivo.

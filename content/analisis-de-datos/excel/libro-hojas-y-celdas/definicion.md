---
titulo: Libro, hojas y celdas
orden: 10
ensena: libro
terminos: [libro, libros]
referencia: https://support.microsoft.com/es-es/office/tareas-b%C3%A1sicas-en-excel-dc775dd1-fa52-430f-9c3c-d998d1735fca
busqueda: [libro, worksheet, celda, rango, libro de Excel, xlsx]
---

## Qué aprenderás

A reconocer un libro de Excel y a contar sus hojas.

## Para qué sirve

Una tienda anota pedidos, clientes y productos. En una sola cuadrícula se mezclan; en tres archivos, se dispersan. Un libro los junta en un archivo, cada uno en su hoja.

## Idea intuitiva

Un libro es un archivo de Excel. Es como un cuaderno: uno solo, con varias hojas. Uno recién creado trae una sola hoja.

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

El libro contiene hojas, y cada hoja, celdas con datos: en Sales, A2 guarda 101. Al guardar el libro se guardan todas sus hojas. El dibujo muestra tres de ellas.

## Definición precisa

En Excel, cada archivo es un libro. Tiene hojas, también llamadas hojas de cálculo, y se le pueden agregar tantas como se quiera. Al guardarlo, Excel le añade la extensión xlsx.

## Ejemplo [1] · Contar las hojas de un libro

Abre ventas.xlsx y mira dos zonas:

- arriba, la barra de título (Title Bar), con el nombre del archivo;
- abajo, las pestañas de hoja (Sheet Tabs): una por hoja y, al final, el signo más.

Cuenta las pestañas, sin el signo más.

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

Seis hojas en un solo archivo, ventas.xlsx. El signo más no es una hoja: sirve para añadir otra.

## Comprueba

Creas un libro nuevo y le añades dos hojas con el signo más. ¿Cuántos archivos tienes? ¿Cuántas hojas?

### Respuesta

Un archivo y tres hojas: el libro nuevo trae una y añades dos. Añadir hojas nunca crea archivos.

## Error frecuente

Crear un libro cuando querías una hoja. Hacer clic en Archivo (File), la primera palabra de la cinta de opciones (la franja de botones bajo el título), y elegir Nuevo (New) y Libro en blanco (Blank workbook) crea otro archivo, sin tus hojas. Para añadir una hoja al mismo libro, usa el signo más.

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

## Para recordar

Un libro es un solo archivo con todas sus hojas dentro.

El signo más junto a las pestañas añade una hoja; Libro en blanco crea otro archivo.

Hay tantas hojas como pestañas abajo de la cuadrícula.

## Ejercicio

Abres tienda.xlsx y ves estas pestañas. ¿Cuántas hojas tiene? ¿Cuántos archivos son? Si añades una para abril, ¿cuántas tendrá?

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

Cuatro hojas, una por pestaña, en un solo archivo, tienda.xlsx. Con la de abril tendrá cinco y seguirá siendo un archivo.

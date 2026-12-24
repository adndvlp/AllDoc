---
titulo: Importar de otro libro
orden: 30
busqueda: [import xlsx, folder, combinar archivos, navegador, Navigator, importar libro de Excel]
ensena: importar-de-libro
terminos: [importar de un libro, Navegador]
requiere: [analisis-de-datos/excel/importacion-y-conexiones/definicion, analisis-de-datos/excel/referencias/entre-hojas-y-libros]
referencia: https://support.microsoft.com/es-es/office/importar-datos-de-or%C3%ADgenes-de-datos-power-query-be4330b3-5356-486c-a168-b68e9e616f5a
---

## Qué aprenderás

A traer a tu libro una tabla que está dentro de otro libro de Excel.

## Para qué sirve

Los precios están en el libro de otra persona, entre otras ocho hojas. Tú solo necesitas una tabla, y no quieres abrir ese libro ni tocarlo.

## Idea intuitiva

Un libro es como un mueble con cajones. Lees los rótulos, eliges uno y te llevas una copia de lo que hay dentro. El mueble se queda como estaba.

```diagrama
tipo: contenedor
nodos:
  - {id: libro, rotulo: catalog.xlsx · el libro}
  - {id: hoja, rotulo: Products · una hoja, dentro: libro}
  - {id: tabla, rotulo: tProducts · una tabla, dentro: hoja}
  - {id: otra, rotulo: Customers · otra hoja, dentro: libro}
descripcion: El libro catalog.xlsx contiene la hoja Products y la hoja Customers. Dentro de Products está la tabla tProducts, que es la que quieres copiar.
```

## Definición precisa

**Importar de un libro** lee un archivo .xlsx sin abrirlo en pantalla, trae la tabla o la hoja que elijas y guarda la conexión. Para elegir se abre el **cuadro Navegador** (Navigator), con la lista de tablas y hojas de ese libro. No tiene que ver con el navegador de internet.

- Una tabla de Excel trae justo sus encabezados y sus filas.
- Una hoja trae todo lo escrito en ella, también un título suelto o una nota al margen.

Un vínculo de libro, como `=[clientes.xlsx]Hoja1!$B$2`, lee una celda con una fórmula. Importar trae una tabla entera.

## Ejemplo [1] · Traer la tabla de productos

1. Abre ventas.xlsx y guárdalo con otro nombre, igual que guardaste products.csv y en la misma carpeta. Esta vez el nombre es catalog y el tipo, Libro de Excel (Excel Workbook). Lo que tienes en pantalla ya es la copia, catalog.xlsx. Ciérrala. ventas.xlsx sigue intacto.
2. En importaciones.xlsx, en la pestaña Datos, pulsa Obtener datos (Get Data). Elige Desde un archivo (From File) y, en la lista que sale al lado, Desde un libro de Excel (From Excel Workbook):

```interfaz
app: excel-menu
resaltar: lista
valores:
  cinta: [Archivo, Inicio, Insertar, Fórmulas, Datos]
  boton: Obtener datos ▾ Desde un archivo ▸
  lista: ['Desde un libro de Excel', 'Desde un texto/CSV', 'Desde una carpeta']
elegir: {cinta: Datos, lista: 'Desde un libro de Excel'}
descripcion: La pestaña Datos elegida en la cinta y, debajo, el botón Obtener datos con la opción Desde un archivo. En la lista que se abre al lado, resaltada, está elegido Desde un libro de Excel. También están Desde un texto/CSV y Desde una carpeta.
```

3. Elige catalog.xlsx y pulsa Importar. Se abre Navegador.
4. A la izquierda están primero las tablas y después las hojas. Haz clic en tProducts. A la derecha se ve lo que vas a traer:

```interfaz
app: excel-navegador
resaltar: objetos
valores:
  objetos: ['catalog.xlsx', 'tCustomers', 'tProducts', 'tSales', 'Customers', 'Products', 'Sales']
  vista-previa: ['product_id …', 'P1 …', 'P2 …', 'P3 …']
elegir: {objetos: tProducts}
descripcion: El cuadro Navegador. A la izquierda, resaltada, la lista del libro catalog.xlsx, con las tablas tCustomers, tProducts y tSales y las hojas Customers, Products y Sales. Está elegida tProducts. A la derecha, el comienzo de sus filas, product_id, P1, P2 y P3.
```

La figura muestra solo algunas de las tablas y hojas.

5. Pulsa Cargar.

### Resultado

Hay otra hoja nueva, con la tabla tProducts: 3 productos y 4 columnas. En el panel aparece debajo de lo que ya tenías:

```interfaz
app: excel-consultas-y-conexiones
resaltar: lista
valores:
  pestanas-del-panel: [Consultas, Conexiones]
  lista:
    - 'products · 3 filas cargadas.'
    - 'compras · 3 filas cargadas.'
    - 'codes · 2 filas cargadas.'
    - 'tProducts · 3 filas cargadas.'
elegir: {pestanas-del-panel: Consultas}
descripcion: El panel Consultas y conexiones. En la lista, resaltada, están products, compras y codes, que vienen de fichas anteriores, y al final tProducts, con 3 filas cargadas.
```

Los productos de products y tProducts son los mismos, pero cada consulta recuerda un original distinto: products mira products.csv y tProducts mira catalog.xlsx.

## Comprueba

Un libro tiene una hoja llamada precios. En A1 dice «Lista de enero», la fila 2 está vacía y en A3:C20 hay una tabla llamada tPrecios. ¿Qué eliges en Navegador, la hoja o la tabla?

### Respuesta

tPrecios. Trae solo A3:C20, con sus encabezados. La hoja traería también el título y la fila vacía, y tendrías que quitarlos.

## Error frecuente

Corregir un precio en catalog.xlsx e importarlo sin haber guardado. Excel lee el archivo guardado, no lo que ves en la otra ventana, y llega el precio viejo. Guarda primero.

## Para recordar

Elige la tabla antes que la hoja.

Una celda, vínculo; una lista, importación.

## Ejercicio

El libro inventario.xlsx tiene dos hojas, enero y resumen. En enero hay una tabla llamada tEnero, que ocupa A1:D13. En B2 de resumen está el total.

1. Quieres la lista completa de enero. ¿Qué eliges en Navegador? ¿Cuántas filas cargadas dirá el panel y cuántas columnas tendrá la tabla?
2. Solo quieres ver el total de resumen en una celda de tu libro. ¿Qué usas y cómo se escribe?

### Solución

1. tEnero. De la fila 1 a la 13 hay 13 filas; la primera lleva los encabezados, así que quedan 13 − 1 = 12 filas de datos. De la A a la D hay 4 columnas.
2. Un vínculo de libro. Para una sola celda no hace falta importar nada:

```excel
=[inventario.xlsx]resumen!$B$2
```

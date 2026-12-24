---
titulo: Importación y conexiones
orden: 10
busqueda: [importar, CSV, obtener datos, Desde texto/CSV, conexión]
ensena: importacion
terminos: [importación, conexión, Cargar, Obtener datos]
anticipa: [archivo-csv, codificacion-de-texto]
requiere: [analisis-de-datos/excel/tablas-de-excel/definicion, analisis-de-datos/excel/libro-hojas-y-celdas/definicion]
referencia: https://support.microsoft.com/es-es/excel/create-edit-and-manage-connections-to-external-data?rs=es-es&ui=es-es
---

## Qué aprenderás

A traer a Excel los datos de otro archivo y a reconocer la conexión que queda guardada.

## Para qué sirve

Cada semana te mandan un archivo con los precios. La primera vez lo copias y lo pegas en tu libro. Un mes después, nada en la hoja dice de qué archivo salieron esos precios ni si son los últimos.

## Idea intuitiva

Copias a mano una receta en tu cuaderno. Si además anotas al lado el título del libro y la página, siempre podrás volver a mirarla. Pegar es copiar la receta. Importar es copiarla y anotar de dónde salió.

```diagrama
tipo: flujo
nodos:
  - {id: archivo, rotulo: products.csv}
  - {id: tabla, rotulo: Una tabla en tu libro}
  - {id: nota, rotulo: 'Conexión: «salió de products.csv»'}
flechas:
  - [archivo, tabla, importar]
  - [tabla, nota, Excel lo anota]
descripcion: Al importar products.csv aparece una tabla en tu libro. Además, Excel anota que salió de products.csv. Esa nota es la conexión.
```

## Definición precisa

- **Importar** es traer a tu libro datos que están fuera de él. El original no cambia.
- Una **conexión** (connection) es la información que Excel guarda para volver a ese original: dónde está y cómo leerlo.

Los botones del grupo Obtener y transformar datos (Get & Transform Data), en la pestaña Datos (Data), importan y guardan la conexión a la vez. Al pegar no se guarda ninguna.

## Ejemplo [1] · Importar un archivo CSV

Vas a importar un CSV, un tipo de archivo que guarda una tabla como texto. La ficha siguiente lo mira por dentro. Primero lo preparas tú, como si te lo hubieran mandado:

1. En ventas.xlsx, en la hoja de productos (Products), selecciona A1:D4 y cópialo con Ctrl+C. Crea un libro en blanco (Archivo > Nuevo > Libro en blanco), haz clic en A1 y pega con Ctrl+V.
2. En ese libro nuevo, haz clic en Archivo y en Guardar como (Save As). Pulsa después el botón para buscar una carpeta (Examinar, Browse).
3. En el cuadro que se abre, elige Documentos (Documents) a la izquierda. Es una carpeta: un lugar de la computadora, con nombre, donde se guardan archivos juntos. Escribe el nombre products y elige el tipo CSV UTF-8 (delimitado por comas). Pulsa Guardar (Save):

```interfaz
app: excel-guardar-como
resaltar: [carpeta, nombre-de-archivo, tipo]
valores:
  carpeta: Documentos
  nombre-de-archivo: products
  tipo: CSV UTF-8 (delimitado por comas)
  botones: [Guardar, Cancelar]
descripcion: El cuadro Guardar como. La carpeta es Documentos, el nombre de archivo es products y el tipo es CSV UTF-8 (delimitado por comas), los tres resaltados. Abajo están los botones Guardar y Cancelar.
```

4. Cierra ese libro. Si Excel pregunta si quieres guardar los cambios, pulsa No guardar (Don't Save): products.csv ya está en Documentos.

Ahora lo importas:

5. Crea otro libro en blanco y guárdalo en Documentos como importaciones.xlsx. Lo usarás en las fichas siguientes.
6. En la pestaña Datos de la cinta, pulsa Desde texto/CSV (From Text/CSV). En Documentos, haz clic en products.csv y pulsa Importar.
7. Excel muestra una vista previa. Comprueba que hay cuatro columnas y tres productos, y pulsa Cargar (Load):

```interfaz
app: excel-importar-texto
resaltar: vista-previa
valores:
  barra-de-titulo: products.csv
  origen: '65001: Unicode (UTF-8)'
  delimitador: Coma
  deteccion: Basado en las primeras 200 filas
  vista-previa:
    - 'product_id │ product_name │ category │ price'
    - 'P1 │ Mouse │ Electronics │ 100'
    - 'P2 │ Monitor │ Electronics │ 300'
    - 'P3 │ Cable │ Accessories │ 50'
  botones: [Cargar, Transformar datos, Cancelar]
descripcion: La vista previa de products.csv. El origen de archivo es 65001, Unicode (UTF-8), y el delimitador es la coma. En los datos, resaltados, se ven los encabezados product_id, product_name, category y price, y los tres productos. Abajo están los botones Cargar, Transformar datos y Cancelar.
```

### Resultado

En una hoja nueva aparece una tabla con 3 productos y 4 columnas. Aquí se ven las dos primeras; a la derecha siguen category y price:

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: importaciones.xlsx - Excel
  barra-de-formulas: 'P1'
  pestanas: ['products', 'Hoja1']
hoja:
  datos:
    - ['product_id', 'product_name', 'category', 'price']
    - ['P1', 'Mouse', 'Electronics', '100']
    - ['P2', 'Monitor', 'Electronics', '300']
    - ['P3', 'Cable', 'Accessories', '50']
  pestana: products
  mostrar: A1:B4
  seleccionar: A2
  tabla: A1:D4
descripcion: El libro importaciones.xlsx con una hoja nueva llamada products. La tabla importada empieza en A1. Se ven las columnas product_id y product_name, con los productos P1 Mouse, P2 Monitor y P3 Cable.
```

A la derecha se abre el panel Consultas y conexiones (Queries & Connections):

```interfaz
app: excel-consultas-y-conexiones
resaltar: lista
valores:
  pestanas-del-panel: [Consultas, Conexiones]
  lista:
    - 'products · 3 filas cargadas.'
elegir: {pestanas-del-panel: Consultas}
descripcion: El panel Consultas y conexiones, con la pestaña Consultas elegida. En la lista, resaltada, está products, con 3 filas cargadas.
```

Ahí está lo que Excel anotó. Lo guarda como una consulta (query), que es la lista de pasos para traer los datos. El primer paso dice de qué archivo salen: esa es la conexión. La consulta lleva el nombre del archivo, y las 3 filas son los productos, sin contar los encabezados.

Guarda importaciones.xlsx (Archivo > Guardar). Haz lo mismo cada vez que cargues algo en las fichas siguientes.

## Comprueba

Imagina, sin tocar la hoja, que en la tabla importada cambias el precio de Mouse de 100 a 90. ¿Qué precio queda en products.csv?

### Respuesta

Sigue en 100. Importar trajo una copia. Lo que escribes en tu libro no viaja de vuelta al archivo.

## Error frecuente

Hacer doble clic en products.csv y creer que lo has importado. Se ve casi igual, pero has abierto el propio archivo. No hay conexión, y si cambias algo y guardas, cambias el original.

## Nota

- El nombre del botón varía un poco con la versión: Desde texto/CSV, De texto/CSV. En Mac está en Datos > Obtener datos (Power Query) (Get Data).
- En Excel para la web, importar solo está en algunos planes de pago. Si no te aparece, puedes seguir el grupo con las figuras.
- Si tu Excel usa la coma para los decimales, él mismo pone punto y coma entre las columnas al guardar products.csv. No tienes que hacer nada: al importarlo lo reconoce.

## Para recordar

Lo pegado no sabe de dónde vino; lo importado, sí.

Tu copia y el archivo viven por separado.

Para saber qué trajo un libro de fuera, abre Consultas y conexiones.

## Ejercicio

1. ¿Pegar o importar? Primero, la lista de invitados de una fiesta que ya pasó, para hacer una sola cuenta. Después, la lista de clientes que la oficina corrige cada lunes en el mismo archivo.
2. Un CSV tiene 31 líneas de texto, y la primera lleva los encabezados. ¿Cuántas filas cargadas dirá el panel?

No borres products.csv ni importaciones.xlsx: los usarás en las próximas fichas.

### Solución

1. La lista de la fiesta se puede pegar: no va a cambiar y la usas una vez. La de clientes conviene importarla: cambia cada lunes y la conexión sabe a qué archivo volver.
2. 30, porque la línea de encabezados no cuenta como fila de datos: 31 − 1 = 30.

---
titulo: Importar una carpeta
orden: 35
busqueda: [folder, combinar archivos, combine files, varios CSV, juntar archivos, From Folder]
ensena: importar-carpeta
terminos: [importar una carpeta, Combinar archivos]
requiere: [analisis-de-datos/excel/importacion-y-conexiones/csv-txt-y-delimitadores]
referencia: https://support.microsoft.com/es-es/Excel/import-data-from-a-folder-with-multiple-files-power-query
---

## Qué aprenderás

A juntar en una sola tabla todos los archivos de una carpeta.

## Para qué sirve

Cada mes guardas un archivo de ventas. A final de año tienes doce. Importarlos uno a uno te da doce tablas sueltas, y para sumar el año las necesitas en una.

## Idea intuitiva

Tienes un sobre de recibos por cada día. Los vacías todos en una sola pila y, para no perder el rastro, escribes en cada recibo de qué sobre salió.

```datos
tablas:
  - nombre: sobre lunes
    columnas: [producto, unidades]
    filas: [[pan, 2]]
  - nombre: sobre martes
    columnas: [producto, unidades]
    filas: [[pan, 3], [sal, 1]]
  - nombre: la pila
    columnas: [sobre, producto, unidades]
    filas: [[lunes, pan, 2], [martes, pan, 3], [martes, sal, 1]]
    resaltar: {columnas: [sobre]}
operacion: poner unas filas debajo de otras
descripcion: El sobre del lunes tiene un recibo y el del martes dos. La pila los reúne en tres filas y añade, resaltada, una columna con el sobre del que salió cada uno.
```

## Definición precisa

**Importar una carpeta** lee todos los archivos que hay en ella y pone sus filas en una tabla, unas debajo de otras.

- Excel aprende la forma con uno, el archivo de ejemplo (sample file), y repite lo mismo con los demás.
- Junta las columnas por el nombre del encabezado. El orden no importa, pero los nombres deben ser iguales en todos los archivos. Si uno lleva otro encabezado, sus datos no llegan a la columna.
- Añade una columna, Source.Name (nombre del origen), con el archivo del que salió cada fila. En tu Excel, ese encabezado puede salir en español.

## Ejemplo [1] · Juntar dos meses

Este ejemplo necesita Excel para Windows. En Mac y en la web no se puede importar una carpeta de tu computadora; si usas uno de los dos, síguelo con las figuras.

Vas a guardar estos dos archivos, cada uno hecho en su propio libro en blanco desde A1:

```datos
tablas:
  - nombre: enero
    columnas: [producto, kilos]
    filas: [[café, 12], [té, 8]]
  - nombre: febrero
    columnas: [producto, kilos]
    filas: [[café, 15], [té, 5]]
descripcion: Dos listas con los encabezados producto y kilos. En enero, café 12 y té 8. En febrero, café 15 y té 5.
```

1. Escribe la lista de enero y abre el cuadro Guardar como, igual que con products.csv. En Documentos, pulsa Nueva carpeta (New folder), escribe ventas-por-mes, pulsa Entrar y abre esa carpeta con doble clic.
2. Guarda dentro con el nombre enero y el tipo CSV UTF-8 (delimitado por comas):

```interfaz
app: excel-guardar-como
resaltar: [carpeta, nueva-carpeta]
valores:
  carpeta: Documentos › ventas-por-mes
  nueva-carpeta: Nueva carpeta
  nombre-de-archivo: enero
  tipo: CSV UTF-8 (delimitado por comas)
  botones: [Guardar, Cancelar]
descripcion: El cuadro Guardar como. La carpeta, resaltada, es ventas-por-mes, dentro de Documentos. Debajo está el botón Nueva carpeta, también resaltado. El nombre de archivo es enero y el tipo CSV UTF-8 (delimitado por comas).
```

3. Cierra ese libro y haz lo mismo con la lista de febrero, en la misma carpeta y con el nombre febrero.
4. En importaciones.xlsx, pulsa Datos > Obtener datos > Desde un archivo > Desde una carpeta (From Folder). Elige ventas-por-mes y ábrela.
5. Excel muestra la lista de archivos que ha encontrado. Comprueba que son dos. Abre el botón Combinar (Combine) y elige Combinar y cargar (Combine & Load).
6. En el cuadro Combinar archivos (Combine Files) se ve el archivo de ejemplo. El primero es febrero.csv o enero.csv, según cómo los ordene tu computadora; da igual, porque tienen la misma forma. Pulsa Aceptar (OK):

```interfaz
app: excel-importar-texto
resaltar: [archivo-de-ejemplo, vista-previa]
valores:
  barra-de-titulo: Combinar archivos
  archivo-de-ejemplo: Primer archivo
  origen: '65001: Unicode (UTF-8)'
  delimitador: Coma
  deteccion: Basado en las primeras 200 filas
  vista-previa: ['producto │ kilos', 'café │ 12', 'té │ 8']
  botones: [Aceptar, Cancelar]
descripcion: El cuadro Combinar archivos. El archivo de ejemplo, resaltado, es el primer archivo. Debajo están el origen de archivo UTF-8, el delimitador Coma y la vista previa, resaltada, con producto y kilos, café 12 y té 8.
```

### Resultado

```datos
tablas:
  - nombre: ventas-por-mes
    columnas: [Source.Name, producto, kilos]
    filas:
      - [enero.csv, café, 12]
      - [enero.csv, té, 8]
      - [febrero.csv, café, 15]
      - [febrero.csv, té, 5]
    resaltar: {columnas: [Source.Name]}
descripcion: Una sola tabla con cuatro filas. Las dos primeras, café 12 y té 8, vienen de enero.csv. Las otras dos, café 15 y té 5, de febrero.csv. La columna Source.Name, resaltada, lo dice.
```

Son 2 + 2 = 4 filas y 2 + 1 = 3 columnas. Los meses pueden salir en otro orden. En el panel aparecen también unas consultas de ayuda que Excel usa para leer cada archivo. No las borres.

## Comprueba

Imagina que en la carpeta hubiera también un marzo.csv, con los mismos encabezados y tres productos. ¿Cuántas filas tendría la tabla? ¿Qué diría Source.Name en las de marzo?

### Respuesta

4 + 3 = 7 filas. En las tres de marzo diría marzo.csv.

## Error frecuente

Guardar en esa carpeta cualquier otra cosa, como una lista de precios o una foto. Excel intenta leer todos los archivos, también los de las carpetas que haya dentro, y el que tiene otra forma da error o llena la tabla de filas que no son ventas. Deja la carpeta solo para archivos iguales.

## Para recordar

Mismos encabezados, misma pila.

Antes de fiarte del total, cuenta: archivos por filas.

¿Un dato raro? Mira de qué archivo vino y corrígelo allí.

## Ejercicio

Una carpeta tiene 12 archivos, uno por mes. Todos llevan los encabezados tienda, producto, precio y unidades, y 30 filas de datos.

1. ¿Cuántas filas y cuántas columnas tendrá la tabla?
2. En junio.csv alguien escribió piezas en lugar de unidades. ¿Qué problema tendrás y qué haces antes de importar?

### Solución

1. 12 × 30 = 360 filas. Las 4 columnas de los archivos más Source.Name dan 5.
2. Excel busca en cada archivo un encabezado que se llame unidades, y en junio.csv no está. Esos 30 datos no llegarían a su columna. Abres junio.csv, escribes unidades en lugar de piezas y lo guardas.

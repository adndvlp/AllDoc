---
titulo: Promover los encabezados
orden: 18
busqueda: [promote headers, usar la primera fila como encabezado, Columna1, encabezados de una consulta, Use First Row as Headers]
ensena: promover-encabezados
terminos: [promover los encabezados]
requiere: [analisis-de-datos/excel/power-query/pasos-aplicados, analisis-de-datos/excel/importacion-y-conexiones/deteccion-de-tipos]
referencia: https://support.microsoft.com/es-es/excel/promote-or-demote-rows-and-column-headers-power-query
---

## Qué aprenderás

A convertir la primera fila de datos en los nombres de las columnas.

## Para qué sirve

Traes una lista al editor y sus columnas se llaman Columna1 y Columna2. Nadie las llamó así. Los nombres de verdad están debajo, en la primera fila, como si fueran un producto más.

## Idea intuitiva

En una lista de asistencia alguien escribió «Nombre» en el primer renglón, y al pasar lista llamaron a un alumno llamado Nombre. Esa palabra no es un alumno. Tenía que ir arriba, como título.

```datos
tablas:
  - nombre: 'como llegó'
    columnas: ['Columna1']
    filas: [['Nombre'], ['Ana'], ['Luis']]
    resaltar: {filas: [1]}
  - nombre: 'con su título'
    columnas: ['Nombre']
    filas: [['Ana'], ['Luis']]
descripcion: 'La lista llegó con el título Columna1 y tres filas: Nombre, resaltada, Ana y Luis. Con Nombre subido a título quedan dos filas: Ana y Luis.'
```

## Definición precisa

**Promover los encabezados** (promote headers) es subir la primera fila de datos al sitio de los nombres de columna. Esa fila deja de contar como dato, así que queda una fila menos.

En el editor lo hace el botón Usar la primera fila como encabezado (Use First Row as Headers), en la pestaña Inicio. Después Excel vuelve a mirar los tipos. Mientras el nombre estaba entre los números, la columna mezclaba texto y números. Sin él, solo quedan números.

## Ejemplo [1] · Subir los nombres a su sitio

1. En consultas.xlsx, en la hoja Scratch (borrador), escribe esta lista:

```datos
tablas:
  - nombre: 'lista para Scratch'
    columnas: ['celda', 'escribe', 'celda ', 'escribe ']
    filas: [['A2440', 'producto', 'B2440', 'kilos'], ['A2441', 'arroz', 'B2441', 12], ['A2442', 'café', 'B2442', 8]]
descripcion: En A2440 escribe producto y en B2440 kilos. En A2441 arroz y en B2441 12. En A2442 café y en B2442 8.
```

2. Haz clic en A2440 y pulsa Datos > De una tabla o rango. Como la lista aún no es una tabla, Excel abre el cuadro Crear tabla.
3. Desmarca La tabla tiene encabezados (My table has headers) y pulsa Aceptar. Lo haces a propósito, para ver los nombres como una fila más, igual que llegan de muchos archivos:

```interfaz
app: excel-crear-tabla
resaltar: encabezados
valores:
  rango: '=$A$2440:$B$2442'
  encabezados: '☐ La tabla tiene encabezados'
  botones: ['Aceptar', 'Cancelar']
descripcion: El cuadro Crear tabla con el rango $A$2440:$B$2442. La casilla La tabla tiene encabezados, resaltada, está sin marcar.
```

```interfaz
app: excel-editor-de-power-query
resaltar: [vista-previa, estado]
valores:
  cinta: ['Archivo', 'Inicio', 'Transformar', 'Agregar columna', 'Vista']
  pasos: ['Origen', 'Tipo cambiado']
  estado: '2 columnas, 3 filas'
elegir: {cinta: 'Inicio'}
vista:
  columnas: {Columna1: texto, Columna2: cualquiera}
  filas:
    - ['producto', 'kilos']
    - ['arroz', 12]
    - ['café', 8]
descripcion: El editor con la lista. Las columnas se llaman Columna1 y Columna2, y la primera fila, producto y kilos, está entre los datos. Columna2 lleva el icono ABC 123. Abajo dice 2 columnas, 3 filas.
```

Columna2 lleva ABC 123, sin tipo elegido, porque kilos es texto y 12 y 8 son números.

4. En la pestaña Inicio del editor, pulsa Usar la primera fila como encabezado.

### Resultado

```interfaz
app: excel-editor-de-power-query
resaltar: [vista-previa, pasos]
valores:
  cinta: ['Archivo', 'Inicio', 'Transformar', 'Agregar columna', 'Vista']
  boton: 'Usar la primera fila como encabezado ▾'
  pasos: ['Origen', 'Tipo cambiado', 'Encabezados promovidos', 'Tipo cambiado1']
  estado: '2 columnas, 2 filas'
elegir: {cinta: 'Inicio', pasos: 'Tipo cambiado1'}
vista:
  columnas: {producto: texto, kilos: entero}
  filas:
    - ['arroz', 12]
    - ['café', 8]
descripcion: 'El editor después de promover los encabezados. Las columnas se llaman producto, con icono de texto, y kilos, con icono de número entero. Quedan dos filas: arroz con 12 y café con 8. Los pasos son Origen, Tipo cambiado, Encabezados promovidos y Tipo cambiado1.'
```

Quedan 2 filas, arroz y café. Excel ha añadido dos pasos: subir los nombres y volver a elegir los tipos. Ahora kilos lleva 123, de número entero.

Era una práctica, así que no la cargues. Cierra el editor con la X de la esquina de la ventana. Cuando pregunte si quieres conservar los cambios, pulsa el botón de descartar (Discard). La consulta no se guarda. En Scratch, tu lista es ahora una tabla con los encabezados Columna1 y Columna2. Descartar la consulta no la cambia, y puede quedarse así.

## Comprueba

Un archivo tiene 31 líneas y la primera lleva los nombres. En el editor sale con Columna1, Columna2 y Columna3. ¿Cuántas filas cuenta el editor antes de pulsar el botón? ¿Y después?

### Respuesta

31 antes y 30 después. La línea de los nombres se contaba como dato y ahora está arriba.

## Error frecuente

Pulsar el botón cuando los nombres ya están en su sitio. En la lista de antes, arroz y 12 pasarían a ser los nombres de las columnas y solo quedaría café. No hay que corregirlo a mano: borra los pasos que se acaban de añadir.

## Nota

La flecha ▾ del botón tiene la opción contraria, Usar encabezados como primera fila (Use Headers as First Row). Si dos columnas traen el mismo nombre, Excel añade algo al segundo para distinguirlos.

## Para recordar

Columna1 es una pista: busca los nombres en la primera fila.

¿Un producto llamado producto? Falta promover.

## Ejercicio

Escribiste una lista en una hoja y el editor la muestra así:

```datos
tablas:
  - nombre: 'en el editor'
    columnas: ['Columna1', 'Columna2']
    filas: [['ciudad', 'visitas'], ['Lima', 12], ['Quito', 9], ['Cusco', 20]]
descripcion: 'Columna1 y Columna2 con cuatro filas: ciudad y visitas, Lima y 12, Quito y 9, Cusco y 20.'
```

1. ¿Cómo se llamarán las columnas después de promover los encabezados? ¿Cuántas filas quedarán?
2. ¿Qué icono esperas en la segunda columna antes y después?
3. ¿Cuánto suman las visitas?

### Solución

1. ciudad y visitas. Quedan 3 filas de las 4.
2. Antes, ABC 123, porque mezcla la palabra visitas con números. Después, 123: solo quedan 12, 9 y 20.
3. 12 + 9 + 20 = 41.

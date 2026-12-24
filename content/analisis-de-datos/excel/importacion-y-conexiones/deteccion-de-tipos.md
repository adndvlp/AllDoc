---
titulo: Detección del tipo de datos
orden: 25
busqueda: [ceros a la izquierda, detectar tipos, data type detection, transformar datos, código postal, conservar ceros]
ensena: deteccion-de-tipo
terminos: [detección del tipo de datos]
anticipa: [pasos-aplicados]
requiere: [analisis-de-datos/excel/importacion-y-conexiones/csv-txt-y-delimitadores, analisis-de-datos/excel/nulos-tipos-y-errores/isnumber-istext-e-islogical]
referencia: https://support.microsoft.com/es-es/Excel/add-or-change-data-types-power-query
---

## Qué aprenderás

A impedir que un código como 00123 pierda sus ceros al importarlo.

## Para qué sirve

En el archivo hay un código postal, 00123. En tu hoja aparece 123, y ese código no existe. Nadie lo cambió a mano: al importar, Excel vio cifras y lo trató como un número.

## Idea intuitiva

Alguien ordena tus papeles mirándolos por encima. Todo lo que solo lleva cifras va al cajón de los números, y en ese cajón se borran los ceros de delante, porque 00123 y 123 valen lo mismo. Un código debía ir al cajón de los textos.

```datos
tablas:
  - nombre: en el archivo
    columnas: [código]
    filas: [['00123'], ['00045']]
  - nombre: como número
    columnas: [código]
    filas: [['123'], ['45']]
  - nombre: como texto
    columnas: [código]
    filas: [['00123'], ['00045']]
    resaltar: {columnas: [código]}
descripcion: En el archivo están los códigos 00123 y 00045. Leídos como número quedan 123 y 45. Leídos como texto, resaltados, conservan los ceros.
```

## Definición precisa

Un CSV no dice de qué tipo es cada columna. Al importarlo, Excel mira las 200 primeras filas y elige uno: número entero, número decimal, fecha o texto. Eso es la **detección del tipo de datos** (data type detection).

- Antes de cargar puedes elegir tú otro tipo.
- Si más abajo de la fila 200 hay un dato que no encaja en el tipo elegido, da error y su celda llega vacía. El panel lo avisa junto a las filas cargadas, con el número de errores.

El tipo se cambia en el Editor de Power Query (Power Query Editor). Power Query es la parte de Excel que importa y prepara datos. Su editor es la ventana que abre el botón Transformar datos (Transform Data). Cada encabezado lleva a su izquierda un icono con su tipo: 123 es número entero y ABC es texto.

## Ejemplo [1] · Conservar los ceros de un código

1. Crea un libro en blanco y escribe esta lista desde A1. Delante de cada código escribe un apóstrofo, `'00123`. Así Excel lo guarda como texto. El apóstrofo no se ve en la celda ni pasa al archivo.

```datos
tablas:
  - nombre: lista de códigos
    columnas: [code, amount]
    filas: [['00123', 200], ['00045', 80]]
descripcion: Una lista con los encabezados code (código) y amount (importe) y dos filas. 00123 con 200 y 00045 con 80.
```

2. Guárdalo en la misma carpeta que products.csv, con el tipo CSV UTF-8 (delimitado por comas) y el nombre codes. Después cierra ese libro.
3. En importaciones.xlsx, pulsa Datos > Desde texto/CSV, elige codes.csv y pulsa Importar. En la vista previa, code (código) ya ha perdido los ceros:

```interfaz
app: excel-importar-texto
resaltar: [deteccion, vista-previa]
valores:
  barra-de-titulo: codes.csv
  origen: '65001: Unicode (UTF-8)'
  delimitador: Coma
  deteccion: Basado en las primeras 200 filas
  vista-previa:
    - 'code │ amount'
    - '123 │ 200'
    - '45 │ 80'
  botones: [Cargar, Transformar datos, Cancelar]
descripcion: La vista previa de codes.csv. La detección del tipo de datos, resaltada, se basa en las primeras 200 filas. En la columna code se lee 123 y 45, sin los ceros.
```

4. No pulses Cargar. Pulsa Transformar datos.
5. En el editor, haz clic en el icono 123 que hay a la izquierda de code y elige Texto (Text):

```interfaz
app: excel-editor-de-power-query
resaltar: [vista-previa, menu]
valores:
  cinta: [Archivo, Inicio, Transformar, Agregar columna, Vista]
  boton: Cerrar y cargar
  menu: [1.2 Número decimal, 123 Número entero, Fecha, ABC Texto]
  pasos: [Origen, Encabezados promovidos, Tipo cambiado]
elegir: {cinta: Inicio, menu: ABC Texto}
vista:
  columnas: {code: entero, amount: entero}
  filas: [[123, 200], [45, 80]]
  elegir: code
descripcion: El Editor de Power Query, con la pestaña Inicio elegida y su botón Cerrar y cargar. Las dos columnas, code y amount, llevan el icono 123, de número entero. Está abierto el menú de tipos de code, resaltado, con ABC Texto elegido. A la derecha, la lista de pasos tiene Origen, Encabezados promovidos y Tipo cambiado.
```

A la derecha están los pasos que Excel ya había dado. Encabezados promovidos (Promoted Headers) tomó la primera línea como encabezados. Tipo cambiado (Changed Type) convirtió code en número.

6. Se abre un cuadro que pregunta si quieres reemplazar ese último paso. Pulsa el botón de reemplazar (Replace current). Vuelven a verse 00123 y 00045.
7. En la pestaña Inicio (Home) del editor, pulsa Cerrar y cargar (Close & Load).

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: importaciones.xlsx - Excel
  barra-de-formulas: '00123'
  pestanas: ['codes', 'Hoja1']
hoja:
  datos:
    - ['code', 'amount']
    - ['00123', '200']
    - ['00045', '80']
  pestana: codes
  mostrar: A1:B3
  seleccionar: A2
  tabla: A1:B3
descripcion: El libro importaciones.xlsx con la hoja codes. La tabla importada tiene los encabezados code y amount. Los códigos son 00123 y 00045, con sus ceros, y los importes 200 y 80.
```

Los códigos llegan como texto, con sus ceros. Los importes siguen siendo números y se pueden sumar.

## Comprueba

Imagina que en el editor eliges Texto también para amount. ¿Qué daría después `=SUM(B2:B3)` en la hoja codes?

### Respuesta

Daría 0. SUM pasa por alto los textos del rango, y ahora 200 y 80 lo serían. Texto es para lo que no vas a sumar.

## Error frecuente

Cargar con 123 y poner después el formato Texto a la columna en la hoja. Sigue diciendo 123: los ceros se perdieron antes de llegar. Hay que volver a importar y elegir el tipo en el editor.

## Nota

En la vista previa, la lista Detección del tipo de datos tiene otras dos opciones. Basado en todo el conjunto de datos (Based on entire dataset) mira todas las filas, y tarda más si son muchas. No detectar tipos de datos (Do not detect data types) lo deja todo como texto, también los importes, y los encabezados pueden llegar como una fila más.

## Para recordar

¿Vas a hacer cuentas con él? Número. ¿Solo lo identifica? Texto.

Un cero perdido no vuelve con un formato.

Excel propone el tipo; tú lo revisas antes de cargar.

## Ejercicio

Importas 500 pedidos sin cambiar nada. En la columna código, las 349 primeras filas llevan solo cifras, como 1200. La fila 350 lleva B-12.

1. ¿Qué tipo elige Excel para esa columna? ¿Por qué no se entera de B-12?
2. ¿Qué verás en la hoja en lugar de B-12?
3. ¿Cómo lo evitas?

### Solución

1. Número entero. Solo mira las 200 primeras filas, y B-12 está en la 350.
2. Una celda vacía. B-12 no se puede convertir en número, así que da error.
3. En la vista previa pulsas Transformar datos, cambias el tipo de código a Texto y reemplazas el paso que había. Es un código: no se suma, y como texto caben tanto 1200 como B-12.

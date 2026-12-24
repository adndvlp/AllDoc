---
titulo: Codificación UTF-8
orden: 22
busqueda: [UTF-8, encoding, codificación, tildes mal, caracteres raros, origen de archivo, Windows-1252]
ensena: codificacion-de-texto
terminos: [UTF-8, codificación, codificaciones]
requiere: [analisis-de-datos/excel/importacion-y-conexiones/csv-txt-y-delimitadores]
referencia: https://support.microsoft.com/es-es/office/elegir-la-codificaci%C3%B3n-de-texto-al-abrir-y-guardar-archivos-60d59c21-88b5-4006-831c-d536d42fd861
---

## Qué aprenderás

A arreglar las tildes y las eñes que llegan rotas al importar un archivo de texto.

## Para qué sirve

Importas una lista de compras y, en lugar de café, lees cafÃ©. El archivo está bien. Excel lo está leyendo con la tabla de letras equivocada.

## Idea intuitiva

Dos amigos se escriben con números en lugar de letras. Funciona mientras los dos usen la misma tabla. Si uno lee el mensaje 1 2 3 con otra, sale otra palabra.

```datos
tablas:
  - nombre: la tabla de quien escribe
    columnas: [número, letra]
    filas: [[1, s], [2, o], [3, l]]
  - nombre: otra tabla
    columnas: [número, letra]
    filas: [[1, p], [2, a], [3, n]]
descripcion: Dos tablas que cambian números por letras. En la de quien escribe, 1, 2 y 3 son s, o y l, así que el mensaje dice sol. En la otra son p, a y n, y el mismo mensaje dice pan.
```

Con la primera tabla, 1 2 3 dice «sol». Con la otra dice «pan». El mensaje no ha cambiado.

## Definición precisa

Un archivo de texto también guarda números. Su **codificación** (encoding) es la tabla que dice qué letra es cada número.

- **UTF-8** tiene letras de casi todos los idiomas, y también los emojis. Es la que elegiste al guardar products.csv.
- Muchos archivos antiguos de Windows usan otra. Excel la llama «1252: Europeo occidental (Windows)» (Western European).

Las cifras y las letras sin tilde, salvo la ñ, llevan un solo número, el mismo en las dos tablas. En UTF-8, las letras con tilde y la ñ llevan dos números. La tabla 1252 los lee como dos signos sueltos:

```datos
tablas:
  - nombre: una letra, dos lecturas
    columnas: [letra, en UTF-8, leída con 1252]
    filas: [[é, 195 169, Ã©], [ñ, 195 177, Ã±], [ó, 195 179, Ã³]]
descripcion: La é se guarda en UTF-8 como 195 y 169, que con la tabla 1252 se leen Ã y ©. La ñ, 195 y 177, se lee Ã±. La ó, 195 y 179, se lee Ã³.
```

## Ejemplo [1] · Leer un archivo con la tabla equivocada

1. Crea un libro en blanco y escribe esta lista desde A1:

```datos
tablas:
  - nombre: lista de compras
    columnas: [producto, cantidad]
    filas: [[café, 3], [piña, 2], [jamón, 1]]
descripcion: Una lista con los encabezados producto y cantidad y tres filas. Café 3, piña 2 y jamón 1.
```

2. Guárdalo en la misma carpeta que products.csv y con el mismo tipo, CSV UTF-8 (delimitado por comas). De nombre ponle compras. Después cierra ese libro.
3. En importaciones.xlsx, pulsa Datos > Desde texto/CSV, elige compras.csv y pulsa Importar. En Origen de archivo (File Origin) dice «65001: Unicode (UTF-8)» y la lista se lee bien. 65001 es el número que Windows da a UTF-8.
4. Ahora estropéala a propósito. Abre la lista de Origen de archivo y elige «1252: Europeo occidental (Windows)»:

```interfaz
app: excel-importar-texto
resaltar: [origen, vista-previa]
valores:
  barra-de-titulo: compras.csv
  origen: '1252: Europeo occidental (Windows)'
  delimitador: Coma
  deteccion: Basado en las primeras 200 filas
  vista-previa:
    - 'producto │ cantidad'
    - 'cafÃ© │ 3'
    - 'piÃ±a │ 2'
    - 'jamÃ³n │ 1'
  botones: [Cargar, Transformar datos, Cancelar]
descripcion: La vista previa de compras.csv con el origen de archivo 1252, Europeo occidental (Windows), resaltado. Los productos se leen cafÃ©, piÃ±a y jamÃ³n. Las cantidades 3, 2 y 1 están bien.
```

Delante de producto puede salir también ï»¿. Son tres números que Excel escribió al principio del archivo para avisar de que es UTF-8.

5. Vuelve a elegir «65001: Unicode (UTF-8)». Las palabras se arreglan solas. Pulsa Cargar.

### Resultado

```datos
tablas:
  - nombre: el mismo archivo
    columnas: [con UTF-8, con 1252]
    filas: [[café, cafÃ©], [piña, piÃ±a], [jamón, jamÃ³n]]
    resaltar: {columnas: [con UTF-8]}
descripcion: Con UTF-8, resaltado, se lee café, piña y jamón. Con 1252, el mismo archivo se lee cafÃ©, piÃ±a y jamÃ³n.
```

En la hoja nueva están café, piña y jamón, con sus letras correctas.

## Comprueba

En la vista previa de otro archivo lees «niÃ±o». ¿Qué palabra es? ¿Qué cambias antes de cargar?

### Respuesta

Es niño: Ã± son los dos números de la ñ leídos con la tabla 1252. En Origen de archivo eliges «65001: Unicode (UTF-8)».

## Error frecuente

Guardar con el tipo CSV (delimitado por comas), a secas, una lista con letras de otros idiomas, como 東. Ese tipo usa la tabla de Windows, y las letras que no están en ella se guardan como un signo de interrogación. Ya no hay forma de recuperarlas. Elige el tipo que dice UTF-8.

## Para recordar

Una Ã que nadie escribió delata un UTF-8 mal leído.

Se arregla en la vista previa, no letra por letra en la hoja.

El archivo guarda números; las letras las pone quien lo lee.

## Ejercicio

En una vista previa lees tres productos: «melÃ³n», «arroz» y «caÃ±a».

1. ¿Qué dicen de verdad?
2. ¿Por qué arroz se lee bien?
3. ¿Cuántos números usa UTF-8 para guardar la palabra caña?

### Solución

1. melón, arroz y caña. Ã³ es ó y Ã± es ñ.
2. Ninguna de sus letras lleva tilde ni es ñ, así que cada una lleva el mismo número en las dos tablas.
3. Cinco: uno para la c, uno para cada a y dos para la ñ. 1 + 1 + 2 + 1 = 5.

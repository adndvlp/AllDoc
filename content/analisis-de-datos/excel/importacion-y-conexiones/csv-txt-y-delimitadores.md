---
titulo: Archivos CSV y delimitadores
orden: 20
busqueda: [CSV, TSV, TXT, separador, encoding, delimitador, comma-separated values, punto y coma]
ensena: archivo-csv
terminos: [CSV, TSV]
requiere: [analisis-de-datos/excel/importacion-y-conexiones/definicion]
referencia: https://support.microsoft.com/es-es/office/importar-o-exportar-archivos-de-texto-txt-o-csv-5250ac4c-663c-47ce-937b-339e391393ba
---

## Qué aprenderás

A leer un archivo CSV por dentro y a decirle a Excel por dónde cortarlo en columnas.

## Para qué sirve

El banco, la tienda en línea y muchas aplicaciones te dejan descargar tus datos, y suelen darte un CSV. Si Excel lo corta por donde no es, todo cae en una sola columna y no puedes sumar nada.

## Idea intuitiva

Dictas una lista por teléfono y dices también los signos: «nombre coma edad, línea nueva, Ana coma treinta y cuatro». Quien escucha sabe que cada coma cambia de columna y cada línea nueva cambia de fila. Un CSV es ese dictado, escrito.

```datos
tablas:
  - nombre: el archivo por dentro
    columnas: [texto]
    filas: [['nombre,edad'], ['Ana,34'], ['Luis,27']]
  - nombre: la tabla
    columnas: [nombre, edad]
    filas: [[Ana, 34], [Luis, 27]]
operacion: cortar cada línea por la coma
descripcion: El archivo tiene tres líneas de texto. Al cortar cada línea por la coma sale una tabla con las columnas nombre y edad y dos filas, Ana 34 y Luis 27.
```

## Definición precisa

- Un **archivo CSV** (comma-separated values, valores separados por comas) es texto. Cada línea es una fila, y entre una columna y la siguiente hay un delimitador. La primera línea suele llevar los encabezados.
- El delimitador suele ser la coma. Donde la coma separa los decimales, como en 1,20, suele ser el punto y coma.
- Un **archivo TSV** (tab-separated values) usa como delimitador la tabulación, el hueco que deja la tecla de tabulación (Tab) al escribir un texto.
- La extensión puede ser .csv, .tsv o .txt. Ninguna asegura qué delimitador hay dentro.
- Si un dato lleva dentro el delimitador, va entre comillas dobles. En `"Lima, Centro",3` hay dos columnas, no tres.

## Ejemplo [1] · Elegir el delimitador

Usa importaciones.xlsx y products.csv, los dos archivos de la ficha anterior.

Si en el paso 2 Excel te propone Punto y coma, es que tu archivo lo usa. Entonces ve al revés: elige Coma en el paso 3 y Punto y coma en el paso 4. En la tabla del resultado, tus dos números salen cambiados.

1. En la pestaña Datos, pulsa Desde texto/CSV, elige products.csv y pulsa Importar. Hoy no vas a cargarlo, solo a mirar la vista previa.
2. Junto a Delimitador (Delimiter) dice Coma (Comma). Lo propuso Excel después de mirar el principio del archivo. Con él, cada línea se corta en cuatro columnas:

```interfaz
app: excel-importar-texto
resaltar: [delimitador, vista-previa]
valores:
  barra-de-titulo: products.csv
  delimitador: Coma
  deteccion: Basado en las primeras 200 filas
  vista-previa:
    - 'product_id │ product_name │ category │ price'
    - 'P1 │ Mouse │ Electronics │ 100'
    - 'P2 │ Monitor │ Electronics │ 300'
  botones: [Cargar, Transformar datos, Cancelar]
descripcion: La vista previa con el delimitador Coma, resaltado. Cada línea queda cortada en cuatro columnas. Se ven los encabezados y los productos P1 y P2.
```

3. Abre esa lista y elige Punto y coma (Semicolon). En products.csv no hay ninguno, así que Excel no encuentra por dónde cortar:

```interfaz
app: excel-importar-texto
resaltar: [delimitador, vista-previa]
valores:
  barra-de-titulo: products.csv
  delimitador: Punto y coma
  deteccion: Basado en las primeras 200 filas
  vista-previa:
    - 'product_id,product_name,category,price'
    - 'P1,Mouse,Electronics,100'
    - 'P2,Monitor,Electronics,300'
  botones: [Cargar, Transformar datos, Cancelar]
descripcion: La vista previa con el delimitador Punto y coma, resaltado. Cada línea del archivo queda entera, con sus comas, en una sola columna.
```

4. Vuelve a elegir Coma. Reaparecen las cuatro columnas. Pulsa Cancelar (Cancel), porque products ya está importado.

### Resultado

```datos
tablas:
  - nombre: products.csv
    columnas: [delimitador elegido, columnas]
    filas: [[Coma, 4], [Punto y coma, 1]]
    resaltar: {filas: [1]}
descripcion: Con la coma, resaltada, products.csv se corta en 4 columnas. Con el punto y coma queda en 1.
```

El archivo es el mismo las dos veces. Solo cambia por dónde lo corta Excel.

## Comprueba

Este archivo llega de un país donde los decimales llevan coma. ¿Qué delimitador eliges? ¿Qué pasaría con el precio del pan si eligieras la coma?

```datos
tablas:
  - nombre: precios.csv por dentro
    columnas: [texto]
    filas: [['producto;precio'], ['pan;1,20'], ['leche;0,95']]
descripcion: Un archivo de tres líneas. La primera es producto;precio, la segunda pan;1,20 y la tercera leche;0,95.
```

### Respuesta

El punto y coma: separa producto de precio en las tres líneas. Con la coma, la línea del pan se cortaría en `pan;1` y `20`, y el precio quedaría partido.

Mira también el precio en la vista previa. Si dice 120, no lo cargues todavía: tu Excel espera un punto en los decimales, no una coma.

## Error frecuente

Escribir a mano un dato con coma y olvidar las comillas. El producto es un cable de 2 metros y su precio, 50:

```datos
tablas:
  - nombre: la misma línea, dos formas
    columnas: [línea del archivo, trozos]
    filas: [['cable, 2 m,50', 3], ['"cable, 2 m",50', 2]]
    resaltar: {filas: [2]}
descripcion: Sin comillas, la línea cable, 2 m,50 se corta en tres trozos. Con comillas alrededor de cable, 2 m, resaltada, se corta en dos.
```

Sin comillas sobra un trozo y el 50 ya no cae en la columna del precio.

## Para recordar

¿Todo en una sola columna? Prueba otro delimitador.

Una coma entre comillas es una letra más.

Fíate de la vista previa, no de la extensión.

## Ejercicio

Un archivo separado por comas tiene estas dos líneas:

```datos
tablas:
  - nombre: visitas.csv por dentro
    columnas: [texto]
    filas: [['ciudad,barrio,"precio, en euros"'], ['Lima,Centro,"1,50"']]
descripcion: 'Un archivo de dos líneas. La primera dice ciudad, barrio y, entre comillas, precio, en euros. La segunda dice Lima, Centro y, entre comillas, 1,50.'
```

1. ¿Cuántas columnas tiene y cómo se llama la última?
2. Alguien borra todas las comillas. ¿Cuántas columnas salen ahora y qué ha pasado con 1,50?

### Solución

1. Tres: ciudad, barrio y «precio, en euros». La coma de dentro de las comillas no corta.
2. Cuatro. La primera línea se corta en ciudad, barrio, precio y «en euros». La segunda, en Lima, Centro, 1 y 50: el precio 1,50 ha quedado partido en dos columnas.

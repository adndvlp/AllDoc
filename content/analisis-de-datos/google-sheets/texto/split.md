---
titulo: SPLIT
orden: 100
ensena: funcion-split
terminos: [SPLIT]
requiere: [analisis-de-datos/google-sheets/texto/textjoin-y-join]
referencia: https://support.google.com/docs/answer/3094136?hl=es-419
busqueda: [SPLIT, separar ciudad y país, dividir el texto en columnas, separar nombre y apellido, partir un texto por la coma]
---

## Qué aprenderás

A repartir un texto en varias celdas.

## Para qué sirve

En una sola columna está la ciudad con el país: `CDMX-Mexico`. Quieres contar cuántos hay de cada país, y para eso cada dato necesita su propia columna.

## Idea intuitiva

Una tableta de chocolate se parte por las ranuras. Cada trozo queda aparte y la ranura desaparece. En `CDMX-Mexico`, la ranura es el guion:

```datos
tablas:
  - nombre: CDMX-Mexico
    columnas: ['trozo 1', 'trozo 2']
    filas:
      - ['CDMX', 'Mexico']
descripcion: El texto CDMX-Mexico queda partido en dos trozos, CDMX y Mexico, cada uno en su celda. El guion ya no está.
```

## Definición precisa

La función **SPLIT** recibe el texto y el separador, que es el carácter por el que se parte. El primer trozo queda en la celda de la fórmula y los demás, en las celdas de su derecha. El separador no sale en ninguna.

Si escribes un separador de varios caracteres, parte por cada uno de ellos. Para que lo tome entero, añade FALSE como tercer argumento.

## Ejemplo [1] · Separar ciudad y país

Esta función no funciona en el archivo de práctica del curso. Hazlo en Papelería, el archivo que creaste en «Autorrelleno». CDMX es la capital de México.

1. Agrega una hoja y llámala Ciudades.
2. Haz clic en A1, escribe esta fórmula y pulsa Entrar:

```excel
=SPLIT("CDMX-Mexico","-")
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
CDMX | Mexico
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: '=SPLIT("CDMX-Mexico","-")'
  pestanas: […, Ciudades]
hoja:
  datos:
    - ['CDMX', 'Mexico']
    - ['', '']
  pestana: Ciudades
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Ciudades después de pulsar Entrar y volver a A1. A1 muestra CDMX y B1, Mexico. La barra de fórmulas muestra la fórmula con SPLIT.
```

Arriba, la raya vertical separa las dos celdas. Escribiste una sola fórmula, en A1, y ella llenó también B1.

## Comprueba

Escribes `=SPLIT("rojo,verde,azul",",")` en A4. ¿En qué celda queda azul?

### Respuesta

En C4. Rojo se queda en A4, la celda de la fórmula. Verde va a B4 y azul, a C4.

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: '=SPLIT("rojo,verde,azul",",")'
  pestanas: […, Ciudades]
hoja:
  datos:
    - ['CDMX', 'Mexico', '']
    - ['', '', '']
    - ['', '', '']
    - ['rojo', 'verde', 'azul']
  pestana: Ciudades
  mostrar: A1:C4
  seleccionar: A4
descripcion: La hoja Ciudades con la fórmula en A4. A4 muestra rojo; B4, verde, y C4, azul.
```

## Error frecuente

Usar una palabra como separador. Quieres partir «mayo y junio» por la y que va entre los dos meses, con sus espacios:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Calendario
  barra-de-formulas: '=SPLIT("mayo y junio"," y ")'
  pestanas: [Meses]
hoja:
  datos:
    - ['ma', 'o', 'junio']
    - ['', '', '']
  pestana: Meses
  mostrar: A1:C2
  seleccionar: A1
descripcion: La hoja Meses del archivo Calendario. A1 muestra ma; B1, o, y C1, junio.
```

SPLIT partió por cada espacio y por cada y, también por la de mayo. Pide que tome el separador entero: `=SPLIT("mayo y junio"," y ",FALSE)` da mayo y junio, en dos celdas.

## Nota

También se puede sin fórmula. Selecciona la columna, abre el menú Datos y elige Dividir el texto en columnas (Split text to columns). Así los trozos reemplazan al texto original:

```interfaz
app: google-sheets-menu
resaltar: opcion
valores:
  menu: [Archivo, Editar, Ver, Insertar, Formato, Datos, …]
  opcion: […, Dividir el texto en columnas, …]
elegir:
  menu: Datos
  opcion: Dividir el texto en columnas
descripcion: El menú Datos de Google Sheets está abierto y tiene elegida la opción Dividir el texto en columnas.
```

## Para recordar

Deja libres las columnas de la derecha.

## Ejercicio

Otro programa entrega cada pasajero así: Gil;Eva;4B. Son el apellido, el nombre y el asiento. ¿Qué escribes en B2 para poder copiarlo hasta B3? ¿Qué celdas se llenan?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Tren
  pestanas: [Pasajeros]
hoja:
  datos:
    - ['recibido', 'apellido', 'nombre', 'asiento']
    - ['Gil;Eva;4B', '', '', '']
    - ['Paz;Leo;9C', '', '', '']
  pestana: Pasajeros
  mostrar: A1:D3
  seleccionar: B2
descripcion: La hoja Pasajeros del archivo Tren. En A2 dice Gil;Eva;4B y en A3, Paz;Leo;9C. Las columnas apellido, nombre y asiento están vacías. B2 está seleccionada.
```

### Solución

En B2, `=SPLIT(A2,";")`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tren
  barra-de-formulas: '=SPLIT(A2,";")'
  pestanas: [Pasajeros]
hoja:
  datos:
    - ['recibido', 'apellido', 'nombre', 'asiento']
    - ['Gil;Eva;4B', 'Gil', 'Eva', '4B']
    - ['Paz;Leo;9C', 'Paz', 'Leo', '9C']
  pestana: Pasajeros
  mostrar: A1:D3
  seleccionar: B2
descripcion: La hoja Pasajeros con la fórmula en B2 y en B3. La fila 2 muestra Gil, Eva y 4B; la 3, Paz, Leo y 9C.
```

El separador es el punto y coma. Dos fórmulas llenan seis celdas, de B2 a D3, y por eso C y D deben estar vacías antes.

---
titulo: FORMULATEXT, ISREF y CELL
orden: 90
ensena: funcion-cell
terminos: [CELL, CELDA]
requiere: [analisis-de-datos/google-sheets/vacios-errores-y-diagnostico/formulatext, analisis-de-datos/google-sheets/vacios-errores-y-diagnostico/isref, analisis-de-datos/google-sheets/referencias/definicion]
referencia: https://support.google.com/docs/answer/3267071?hl=es-419
busqueda: ['FORMULATEXT, ISREF y CELL', leer una fórmula de origen, CELDA, número de fila, número de columna, datos de una celda]
---

## Qué aprenderás

A preguntar por los datos de una celda: su fila, su columna o su contenido.

## Para qué sirve

FORMULATEXT dice cómo se calcula una celda, e ISREF, si de verdad la señalas. Falta la ficha completa: dónde está y qué clase de dato guarda.

## Idea intuitiva

En la recepción de un edificio tienen una ficha de cada departamento. Tú dices qué dato quieres y de cuál, y te contestan solo eso.

```datos
tablas:
  - nombre: la ficha del 402
    columnas: ['preguntas por', 'te dicen']
    filas:
      - ['el piso', '4']
      - ['la puerta', '2']
      - ['quién vive', 'Ana']
descripcion: La ficha del departamento 402. Si preguntas por el piso, te dicen 4. Si preguntas por la puerta, 2. Si preguntas quién vive, Ana.
```

## Definición precisa

La función **CELL** (CELDA en español) recibe dos argumentos: el dato que quieres, escrito entre comillas, y la celda. Estos son los más útiles:

```datos
tablas:
  - nombre: lo que puedes pedir
    columnas: ['pides', 'te dice']
    filas:
      - ['"row"', 'en qué fila está']
      - ['"col"', 'en qué columna está']
      - ['"contents"', 'qué valor tiene']
      - ['"type"', 'qué clase de dato es']
descripcion: Cuatro datos que se piden con una palabra inglesa. row dice en qué fila está la celda; col, en qué columna; contents, qué valor tiene, y type, qué clase de dato es.
```

La ayuda de Google en español traduce esas palabras («fila», «columna», «contenido» y «tipo»); en esta práctica, escríbelas en inglés.

La columna se cuenta con números: A es 1, B es 2, y así. La clase es una letra: b si está vacía (blank), l si es un texto (label) y v si es cualquier otro valor.

## Ejemplo [1] · Leer una fórmula de origen

Pide de J2 de Ventas su fórmula y su contenido, para ver la diferencia. En Practica, escribe la primera fórmula en A1 y la segunda en A2, y pulsa Entrar después de cada una. Luego vuelve a hacer clic en A2.

```excel probar
=FORMULATEXT(Ventas!J2)
=CELL("contents",Ventas!J2)
```

### Resultado

```text
=E2*F2
200
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=CELL("contents",Ventas!J2)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['=E2*F2', '']
    - ['200', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A2
descripcion: La hoja Practica después de pulsar Entrar en las dos celdas y volver a A2. A1 muestra =E2*F2 y A2, 200. La barra de fórmulas muestra la fórmula con CELL.
```

La primera devuelve la fórmula, y la segunda, lo que esa fórmula da. Para CELL, el contenido (contents) es el valor de la celda, no su fórmula.

## Comprueba

¿Qué darían `=CELL("row",Ventas!J2)` y `=CELL("col",Ventas!J2)`?

### Respuesta

Darían 2 y 10. Está en la fila 2, y la J es la décima letra.

## Error frecuente

Olvidar las comillas del dato que pides. `=CELL(row,Ventas!J2)` muestra `#NAME?`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=CELL(row,Ventas!J2)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['#NAME?', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: 'La hoja Practica con la palabra row sin comillas. A1 muestra #NAME?.'
```

Sin comillas, Google Sheets cree que row es el nombre de un rango y no lo encuentra. Con las comillas, `=CELL("row",Ventas!J2)`, muestra 2.

## Para recordar

Tres preguntas a una celda: cómo se calcula (FORMULATEXT), si la señalas bien (ISREF) y qué datos tiene (CELL).

## Ejercicio

C6 de Clientes es el país de Diego y está vacía. B6 es su nombre. ¿Qué darían estas cuatro fórmulas?

```datos
tablas:
  - nombre: cuatro preguntas
    columnas: ['caso', 'fórmula']
    filas:
      - ['1', '=CELL("type",Clientes!C6)']
      - ['2', '=CELL("type",Clientes!B6)']
      - ['3', '=CELL("col",Clientes!C6)']
      - ['4', '=CELL("row",Clientes!B6)']
descripcion: Cuatro fórmulas con CELL. La 1 pide el tipo de C6 de Clientes, el país de Diego. La 2, el tipo de B6, su nombre. La 3, la columna de C6. La 4, la fila de B6.
```

### Solución

La 1, b: está vacía. La 2, l: es un texto. La 3, 3: la C es la tercera columna. La 4, 6.

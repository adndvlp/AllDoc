---
titulo: TYPE e ISFORMULA
orden: 80
ensena: codigo-de-tipo
terminos: [función TYPE, código de tipo, códigos de tipo]
requiere: [analisis-de-datos/google-sheets/celdas-y-rangos/autorrelleno, analisis-de-datos/google-sheets/vacios-errores-y-diagnostico/isformula, analisis-de-datos/google-sheets/vacios-errores-y-diagnostico/isnumber-e-istext, analisis-de-datos/google-sheets/funciones-logicas/true-y-false]
referencia: https://support.google.com/docs/answer/3267375?hl=es-419
busqueda: [TYPE e ISFORMULA, inspeccionar el importe, TIPO, código del tipo de dato, qué tipo de dato es]
---

## Qué aprenderás

A clasificar una columna entera por tipo de dato con una sola fórmula.

## Para qué sirve

Con ISNUMBER, ISTEXT e ISERROR harías tres preguntas por cada celda. Quieres hacer una sola, que conteste de qué tipo es lo que hay.

## Idea intuitiva

En el centro de reciclaje, cada bote tiene un número. Quien clasifica no describe la bolsa; dice a qué bote va.

```datos
tablas:
  - nombre: los botes
    columnas: ['número', 'va aquí', 'ejemplo']
    filas:
      - ['1', 'un número', '200']
      - ['2', 'un texto', 'web']
      - ['4', 'un valor lógico', 'TRUE']
      - ['16', 'un error', '#N/A']
descripcion: 'Cuatro botes. En el 1 van los números, como 200. En el 2, los textos, como web. En el 4, los valores lógicos, como TRUE. En el 16, los errores, como #N/A.'
```

## Definición precisa

La **función TYPE** (TIPO en español) devuelve un **código de tipo**: el número que corresponde al tipo de dato, según la tabla. Los números no van seguidos, y no hace falta aprenderlos. Hay más códigos, pero estos cuatro son los que verás casi siempre.

TYPE mira el resultado de la celda, no si se calculó. Eso lo contesta ISFORMULA.

## Ejemplo [1] · Inspeccionar el importe

Haz las dos preguntas a J2 de Ventas, que muestra 200. En Practica, escribe la primera fórmula en A1 y la segunda en A2, y pulsa Entrar después de cada una. Luego vuelve a hacer clic en A2.

```excel probar
=TYPE(Ventas!J2)
=ISFORMULA(Ventas!J2)
```

### Resultado

```text
1
TRUE
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=ISFORMULA(Ventas!J2)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['1', '']
    - ['TRUE', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A2
descripcion: La hoja Practica después de pulsar Entrar en las dos celdas y volver a A2. A1 muestra 1 y A2, TRUE. La barra de fórmulas muestra =ISFORMULA(Ventas!J2).
```

El 1 dice que es un número. El TRUE dice que ese número sale de una fórmula. Son dos cosas distintas de la misma celda.

## Comprueba

¿Qué da TYPE con H2 de Ventas, que dice completed? ¿Y con B2, que guarda una fecha?

### Respuesta

Con H2, 2: es un texto. Con B2, 1: las fechas se guardan como números.

## Error frecuente

Poner la dirección de la celda entre comillas. J2 vale 200, y A1 muestra 2, el de los textos:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=TYPE("Ventas!J2")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['2', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con la dirección entre comillas. A1 muestra 2, aunque J2 de Ventas guarda un número.
```

Entre comillas ya no es una celda, sino un texto que dice Ventas!J2. TYPE contesta por ese texto. Quita las comillas y mostrará 1.

## Para recordar

TYPE dice qué hay en la celda; ISFORMULA, cómo llegó ahí.

## Ejercicio

Recibes las respuestas de una encuesta sobre la edad. ¿Qué muestra la columna C si en C2 escribes `=TYPE(B2)` y la copias hasta C5? ¿Qué escribes en C7 para contar las que no son un número, y cuántas son?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Censo
  pestanas: [Edades]
hoja:
  datos:
    - ['persona', 'edad', 'tipo']
    - ['Eva', 45, '']
    - ['Raúl', 'treinta', '']
    - ['Nora', 'TRUE', '']
    - ['Iván', '#VALUE!', '']
    - ['', '', '']
    - ['no sirven', '', '']
  pestana: Edades
  mostrar: A1:C7
  seleccionar: C2
descripcion: 'La hoja Edades del archivo Censo. Eva tiene 45. En la celda de Raúl dice treinta, con letras. En la de Nora hay TRUE, y en la de Iván, #VALUE!. La columna C, tipo, está vacía.'
```

### Solución

1, 2, 4 y 16. En C7, `=COUNTIF(C2:C5,"<>1")`, que da 3. Con ISNUMBER también las encontrarías, pero no sabrías que cada una tiene un problema distinto.

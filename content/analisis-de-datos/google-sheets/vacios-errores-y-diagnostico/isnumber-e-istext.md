---
titulo: ISNUMBER e ISTEXT
orden: 30
ensena: prueba-de-tipo
terminos: [ISNUMBER, ESNUMERO, ISTEXT, ESTEXTO]
requiere: [analisis-de-datos/google-sheets/celdas-y-rangos/autorrelleno, analisis-de-datos/google-sheets/tipos-y-formatos/numeros-y-texto]
referencia: https://support.google.com/docs/answer/3093296?hl=es-419
busqueda: [ISNUMBER e ISTEXT, diagnosticar un valor, ESNUMERO, ESTEXTO, número guardado como texto, por qué no suma]
---

## Qué aprenderás

A encontrar el número que no se suma porque está guardado como texto.

## Para qué sirve

La suma de una columna sale más baja de lo que debería, y no hay ningún error a la vista. SUM se salta los textos sin avisar. Falta saber cuál de los números no lo es.

## Idea intuitiva

En la cocina hay dos manzanas, una de verdad y otra de cera. Son iguales a la vista. Para salir de dudas, les haces una prueba.

```datos
tablas:
  - nombre: cuatro celdas a prueba
    columnas: ['escribiste', '¿número?', '¿texto?']
    filas:
      - ['200', 'TRUE', 'FALSE']
      - ['''200', 'FALSE', 'TRUE']
      - ['web', 'FALSE', 'TRUE']
      - ['(nada)', 'FALSE', 'FALSE']
descripcion: Cuatro celdas y dos pruebas. 200 es número. 200 con un apóstrofo delante es texto, y web también. Una celda sin nada no es ninguna de las dos cosas.
```

## Definición precisa

Son dos pruebas de tipo, y las dos contestan TRUE o FALSE:

- **ISNUMBER** (ESNUMERO en español) contesta si el valor es un número.
- **ISTEXT** (ESTEXTO en español) contesta si es un texto.

Miran lo que la celda guarda, no cómo se ve. La primera ya la usaste en «Tipos y formatos».

## Ejemplo [1] · Diagnosticar un valor

A2 de Ventas guarda el número del primer pedido, y B2 de Clientes, el nombre del primer cliente. En Practica, escribe la primera fórmula en A1 y la segunda en A2, y pulsa Entrar después de cada una. Luego vuelve a hacer clic en A2.

```excel probar
=ISNUMBER(Ventas!A2)
=ISTEXT(Clientes!B2)
```

### Resultado

```text
TRUE
TRUE
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=ISTEXT(Clientes!B2)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['TRUE', '']
    - ['TRUE', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A2
descripcion: La hoja Practica después de pulsar Entrar en las dos celdas y volver a A2. Las dos muestran TRUE. La barra de fórmulas muestra =ISTEXT(Clientes!B2), que pregunta por Ana.
```

El 101 es un número y Ana es un texto. Cada dato es del tipo que esperabas, y no hay nada que corregir.

## Comprueba

B2 de Ventas guarda la fecha 2026-08-01. ¿Qué contesta `=ISNUMBER(Ventas!B2)`?

### Respuesta

TRUE. Google Sheets guarda las fechas como números, y solo cambia la forma de mostrarlas.

## Error frecuente

Fiarte de la vista. En esta rifa se vendieron 30, 40 y 20 boletos, y el total dice 50. La columna C señala al culpable:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Rifa
  barra-de-formulas: "=ISNUMBER(B3)"
  pestanas: [Boletos]
hoja:
  datos:
    - ['persona', 'boletos', '¿número?']
    - ['Eva', 30, 'TRUE']
    - ['Raúl', '40', 'FALSE']
    - ['Nora', 20, 'TRUE']
    - ['total', 50, '']
  pestana: Boletos
  mostrar: A1:C5
  seleccionar: C3
descripcion: La hoja Boletos del archivo Rifa. Eva vendió 30; Raúl, 40, y Nora, 20, pero el total dice 50. La columna que pregunta si es número muestra TRUE, FALSE y TRUE. C3, la de Raúl, está seleccionada.
```

El 40 de Raúl se escribió con un apóstrofo delante, y SUM se lo saltó. Escríbelo otra vez sin el apóstrofo y el total cambia a 90.

## Para recordar

Si una suma sale corta y no hay errores, busca un texto disfrazado de número.

## Ejercicio

Alguien te pasa su lista de precios. Esto es lo que escribió:

```datos
tablas:
  - nombre: lo que escribió
    columnas: ['celda', 'producto', 'precio']
    filas:
      - ['B2', 'pan', '12']
      - ['B3', 'leche', '''45']
      - ['B4', 'miel', 'gratis']
      - ['B5', 'huevos', '(nada)']
descripcion: Cuatro precios. B2, el del pan, es 12. B3, el de la leche, es 45 con un apóstrofo delante. En B4, el de la miel, dice gratis. En B5, el de los huevos, no hay nada.
```

¿Qué contestan ISNUMBER e ISTEXT con cada celda, de B2 a B5? ¿Cuál corriges tú y por cuál tienes que preguntar?

### Solución

ISNUMBER da TRUE, FALSE, FALSE y FALSE. ISTEXT da FALSE, TRUE, TRUE y FALSE. Corriges B3: el dato está y solo sobra el apóstrofo. Preguntas por los huevos, porque su precio falta. «Gratis» es un texto, pero dice lo que quiere decir.

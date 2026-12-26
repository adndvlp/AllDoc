---
titulo: ISREF
orden: 86
ensena: funcion-isref
terminos: [ISREF, ESREF]
requiere: [analisis-de-datos/google-sheets/referencias/otra-hoja]
referencia: https://support.google.com/docs/answer/3093354?hl=es-419
busqueda: [ISREF, ESREF, referencia válida, dirección entre comillas, la celda muestra la dirección]
---

## Qué aprenderás

A comprobar si una fórmula señala de verdad una celda o solo tiene escrito su nombre.

## Para qué sirve

Una celda tendría que mostrar 200, el importe de otra hoja, y muestra las letras Ventas!J2. No hay ningún error. Quieres saber si ahí hay una referencia o un texto.

## Idea intuitiva

Preguntas dónde vive Ana. Una persona te señala la casa con el dedo; otra te lee la dirección de un papel. Con la primera ves la casa. Con la segunda solo tienes palabras.

```datos
tablas:
  - nombre: dos maneras de indicar
    columnas: ['te dan', '¿ves la casa?']
    filas:
      - ['un dedo que señala', 'sí']
      - ['unas palabras', 'no']
descripcion: Dos maneras de indicar la casa de Ana. Si alguien la señala con el dedo, la ves. Si te da unas palabras, no.
```

## Definición precisa

La función **ISREF** (ESREF en español) devuelve TRUE si lo que recibe es una referencia válida a una celda o a un rango, y FALSE si es otra cosa: un texto, un número o el resultado de una cuenta.

## Ejemplo [con-y-sin-comillas] · Comparar con comillas y sin ellas

En Practica, escribe la primera fórmula en A1 y la segunda en A2, y pulsa Entrar después de cada una. Luego vuelve a hacer clic en A2.

```excel probar
=ISREF(Ventas!J2)
=ISREF("Ventas!J2")
```

### Resultado

```text
TRUE
FALSE
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=ISREF("Ventas!J2")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['TRUE', '']
    - ['FALSE', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A2
descripcion: La hoja Practica después de pulsar Entrar en las dos celdas y volver a A2. A1 muestra TRUE y A2, FALSE. La barra de fórmulas muestra la segunda fórmula, con la dirección entre comillas.
```

Las dos se leen igual en voz alta. Sin comillas, Ventas!J2 señala la celda. Con comillas es un texto de nueve caracteres, y la hoja no va a buscar nada.

## Comprueba

¿Qué da `=ISREF(Ventas!J2:J9)`? ¿Y `=ISREF(200)`, que es justo lo que vale J2?

### Respuesta

TRUE y FALSE. Un rango también es una referencia. El 200 es un número, y no dice de qué celda salió.

## Error frecuente

Encerrar toda la dirección entre comillas al traer un dato de otra hoja. A1 muestra la dirección en lugar del importe:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '="Ventas!J2"'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['Ventas!J2', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con la fórmula ="Ventas!J2", con la dirección entre comillas. A1 muestra las letras Ventas!J2.
```

Quita las comillas dobles y mostrará 200. Las comillas simples son otra cosa: rodean solo el nombre de la hoja cuando lleva espacios (`='Precios 2026'!B2`).

## Para recordar

Dentro de unas comillas dobles, para la hoja todo son letras.

## Ejercicio

Tienes la hoja Taller, con 15 en B2 y 4 en B3. ¿Qué da ISREF con cada una de estas cuatro cosas, y por qué?

```datos
tablas:
  - nombre: lo que recibe ISREF
    columnas: ['caso', 'recibe']
    filas:
      - ['1', 'Taller!B2']
      - ['2', '"B3"']
      - ['3', 'B2*B3']
      - ['4', 'B2:B3']
descripcion: Cuatro casos. En el 1, ISREF recibe la celda B2 de Taller. En el 2, B3 entre comillas. En el 3, la cuenta de B2 por B3. En el 4, el rango de B2 a B3.
```

### Solución

TRUE, FALSE, FALSE y TRUE. El caso 1 señala una celda de otra hoja, y el 4, un rango. El 2 es un texto. En el 3, ISREF recibe el resultado de la cuenta, 60, y un número no señala ninguna celda.

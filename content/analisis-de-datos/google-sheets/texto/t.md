---
titulo: La función T
orden: 115
ensena: funcion-t
terminos: [función T]
requiere: [analisis-de-datos/google-sheets/texto/definicion, analisis-de-datos/google-sheets/vacios-errores-y-diagnostico/texto-vacio, analisis-de-datos/google-sheets/vacios-errores-y-diagnostico/isnumber-e-istext]
referencia: https://support.google.com/docs/answer/3094138?hl=es-419
busqueda: [función T, quedarse solo con el texto, separar comentarios de números, dejar vacío lo que no es texto]
---

## Qué aprenderás

A quedarte con un dato solo si es un texto.

## Para qué sirve

En una encuesta, la misma columna mezcla notas del 1 al 10 y comentarios. Quieres leer los comentarios sin que los números estorben.

## Idea intuitiva

Un colador deja pasar el agua y retiene la pasta. La función T deja pasar los textos y retiene los números. Donde había un número no queda nada a la vista:

```datos
tablas:
  - nombre: colador
    columnas: ['entra', 'sale']
    filas:
      - ['muy rico', 'muy rico']
      - ['8', '']
      - ['frío', 'frío']
descripcion: Entra muy rico y sale muy rico. Entra el número 8 y no sale nada. Entra frío y sale frío.
```

## Definición precisa

La **función T** recibe un dato. Si es un texto, devuelve ese mismo texto. Si es un número, una fecha o un valor lógico, devuelve un texto vacío. Si es un error, devuelve el mismo error.

## Ejemplo [texto-o-numero] · Pasar un texto y un número

En la primera fila de datos de Ventas, el canal es web (I2) y la cantidad es 2 (E2).

En Practica, escribe la primera fórmula en A1 y la segunda en A2, y pulsa Entrar después de cada una. Luego vuelve a hacer clic en A2.

```excel probar
=T(Ventas!I2)
=T(Ventas!E2)
```

### Resultado

```text
web
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=T(Ventas!E2)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['web', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A2
descripcion: La hoja Practica después de pulsar Entrar en las dos celdas y volver a A2. A1 muestra web. A2 se ve vacía, aunque la barra de fórmulas muestra =T(Ventas!E2).
```

El canal es un texto y pasa. La cantidad es un número: A2 tiene su fórmula, pero no enseña nada.

## Comprueba

A2 de Ventas guarda el número de pedido, 101. ¿Qué muestra `=LEN(T(Ventas!A2))`?

### Respuesta

Muestra 0. T retiene el 101 y devuelve un texto vacío, que no tiene caracteres.

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=LEN(T(Ventas!A2))'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - [0, '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con la fórmula escrita en A1. La celda muestra 0.
```

## Error frecuente

Creer que T convierte un número en texto. Esperabas ver 12:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=T(12)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con =T(12). A1 se ve vacía.
```

T no convierte: deja pasar o retiene. Para guardar el 12 como texto, únelo a un texto vacío: `=12&""`.

## Para recordar

Si la celda se ve vacía, mira el dato de origen: no era un texto.

## Ejercicio

Un restaurante preguntó a sus clientes qué les pareció la comida. ¿Qué escribes en B2 para ver solo los comentarios y copiarlo hasta B5? ¿Por qué B5 no se ve vacía, si 10 es un número?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Comedor
  pestanas: [Opiniones]
hoja:
  datos:
    - ['respuesta', 'comentario']
    - ['llegó tarde', '']
    - [9, '']
    - ['bueno', '']
    - ['un 10', '']
  pestana: Opiniones
  mostrar: A1:B5
  seleccionar: B2
descripcion: La hoja Opiniones del archivo Comedor. Las respuestas son llegó tarde, 9, bueno y un 10. La columna comentario está vacía y B2, seleccionada.
```

### Solución

En B2, `=T(A2)`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Comedor
  barra-de-formulas: '=T(A2)'
  pestanas: [Opiniones]
hoja:
  datos:
    - ['respuesta', 'comentario']
    - ['llegó tarde', 'llegó tarde']
    - [9, '']
    - ['bueno', 'bueno']
    - ['un 10', 'un 10']
  pestana: Opiniones
  mostrar: A1:B5
  seleccionar: B2
descripcion: La hoja Opiniones con la fórmula copiada hasta B5. La columna comentario muestra llegó tarde, una celda que se ve vacía, bueno y un 10.
```

En A5 no hay un número, sino la frase «un 10». Lleva una palabra, así que es un texto y pasa.

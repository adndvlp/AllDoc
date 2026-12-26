---
titulo: Conversiones
orden: 10
ensena: conversion-de-tipo
terminos: [conversión, conversiones]
anticipa: [funcion-value]
requiere: [analisis-de-datos/google-sheets/tipos-y-formatos/definicion]
referencia: https://support.google.com/docs/answer/3094220?hl=es-419
busqueda: [Conversiones, convertir monto textual, pasar de texto a número, pasar de número a texto, cambiar el tipo de un dato]
---

## Qué aprenderás

A pasar un dato de un tipo a otro cuando lo vas a usar de otra manera.

## Para qué sirve

Te mandan una lista de gastos. Los importes se ven bien, pero la suma da 0: llegaron guardados como texto. Otras veces pasa al revés. Quieres poner una fecha dentro de una frase y sale un número como 46235.

## Idea intuitiva

El cargador de tu celular no entra en los enchufes de otro país. Con un adaptador entra, y el cargador sigue siendo el mismo. Una conversión hace de adaptador entre un dato y el lugar donde lo quieres usar:

```datos
tablas:
  - nombre: dos adaptadores
    columnas: ['tienes', 'para', 'pasa a']
    filas:
      - ['texto 300', 'sumar', 'número']
      - ['una fecha', 'una frase', 'texto']
descripcion: Tienes el texto 300 y lo quieres sumar, así que pasa a número. Tienes una fecha y la quieres poner en una frase, así que pasa a texto.
```

## Definición precisa

Una **conversión** toma un dato de un tipo y da otro que significa lo mismo, pero de otro tipo. El dato de origen no cambia. Las dos más usadas van en sentidos contrarios:

- de texto a número, para calcular;
- de número o de fecha a texto, para leerlo dentro de una frase.

Elegir otro formato en el menú no convierte nada: la celda sigue guardando lo mismo.

## Ejemplo [1] · Convertir un importe que llegó como texto

El importe es "300". Va entre comillas, así que es un texto, aunque solo tenga cifras.

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=VALUE("300")
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
300
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=VALUE("300")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - [300, '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 300, un número, y la barra de fórmulas, =VALUE("300").
```

`VALUE` (valor) lee el texto y da el número que está escrito en él. La celda guarda ahora un 300 que se puede sumar.

## Comprueba

¿Qué muestra `=ISNUMBER("300")`? ¿Y `=ISNUMBER(VALUE("300"))`?

### Respuesta

La primera muestra FALSE y la segunda, TRUE. Se ven igual, pero solo el segundo 300 es un número.

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=ISNUMBER(VALUE("300"))'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['FALSE', '']
    - ['TRUE', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A2
descripcion: La hoja Practica con las dos fórmulas escritas en A1 y A2. A1 muestra FALSE y A2, que está seleccionada, TRUE.
```

## Error frecuente

Convertir un código porque parece un número. El código de un producto es 007:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=VALUE("007")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - [7, '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con =VALUE("007"). A1 muestra 7.
```

Para calcular, 007 y 7 son lo mismo. En la etiqueta del producto no lo son. Un código no se convierte: déjalo como texto.

## Para recordar

Pregúntate qué vas a hacer con el dato, no cómo se ve.

## Ejercicio

¿Cuál de estos datos pasas a número, cuál a texto y cuál dejas como está? ¿Por qué? El 45 y el 0075 están guardados como texto.

```datos
tablas:
  - nombre: tres datos
    columnas: ['tienes', 'quieres']
    filas:
      - ['el precio 45', 'sumarlo']
      - ['una fecha', 'leerla en un aviso']
      - ['el código 0075', 'imprimirlo']
descripcion: Tienes el precio 45 y quieres sumarlo. Tienes una fecha y quieres leerla en un aviso. Tienes el código 0075 y quieres imprimirlo.
```

### Solución

- El precio pasa a número, porque vas a sumarlo.
- La fecha pasa a texto. Si la unes al aviso sin convertirla, se lee su número de serie.
- El código se queda como está. Nadie va a sumarlo, y como número perdería sus dos ceros.

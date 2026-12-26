---
titulo: Números y texto
orden: 20
ensena: apostrofo-inicial
terminos: [apóstrofo, Texto sin formato]
referencia: https://developers.google.com/workspace/sheets/api/reference/rest/v4/spreadsheets/other?hl=es-419
busqueda: [Números y texto, conservar un código, ceros a la izquierda, apóstrofo, texto sin formato]
requiere: [analisis-de-datos/google-sheets/referencias/otra-hoja, analisis-de-datos/google-sheets/tipos-y-formatos/definicion]
anticipa: [comparacion, prueba-de-tipo]
---

## Qué aprenderás

A guardar un código como texto para que no pierda sus ceros.

## Para qué sirve

La papelería numera sus productos: 001, 002, 003. Escribes 001, pulsas Entrar y la celda muestra 1. Los ceros desaparecieron, y ese ya no es el código de la etiqueta.

## Idea intuitiva

Google Sheets mira lo que escribes y adivina su tipo. Si solo ve cifras, supone que es una cantidad, y como cantidad 001 y 1 son lo mismo. El apóstrofo es como una nota de «frágil» en una caja: pide que la dejen tal como está.

```datos
tablas:
  - nombre: dos formas de escribirlo
    columnas: [escribes, guarda, tipo]
    filas:
      - ['001', '1', número]
      - ["'001", '001', texto]
descripcion: Si escribes 001, la celda guarda el número 1. Si escribes un apóstrofo y 001, guarda el texto 001, con sus ceros.
```

## Definición precisa

Un **apóstrofo** (') al principio de una celda le dice a Google Sheets que guarde como texto todo lo que sigue. Se escribe con la misma tecla que la comilla simple de «Referencias a otra hoja». No forma parte del texto guardado y no se ve en la cuadrícula.

Un número sirve para hacer cuentas. Un texto conserva todo lo que escribes, también los ceros del principio.

## Ejemplo [1] · Conservar un código

1. En Papelería, agrega una hoja y llámala Códigos.
2. En A1 escribe código y en B1, ¿es número?
3. En A2 escribe `'001` y pulsa Entrar.
4. En B2 escribe `=ISNUMBER(A2)` y pulsa Entrar.

### Resultado

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: "=ISNUMBER(A2)"
  pestanas: […, Códigos]
hoja:
  datos:
    - ['código', '¿es número?']
    - ['001', 'FALSE']
    - ['', '']
  pestana: Códigos
  mostrar: A1:B3
  seleccionar: B2
descripcion: La hoja Códigos después de pulsar Entrar y volver a B2. A2 muestra 001, sin apóstrofo. B2 muestra FALSE y la barra de fórmulas, =ISNUMBER(A2).
```

A2 muestra 001, sin el apóstrofo. B2 responde FALSE (falso): lo guardado es un texto, no el número 1.

## Comprueba

En A3 escribes 007, sin apóstrofo, y en B3, `=ISNUMBER(A3)`. ¿Qué muestra cada celda?

### Respuesta

A3 muestra 7 y B3, verdadero (TRUE). Google Sheets lo tomó por una cantidad y los ceros no se guardaron.

## Error frecuente

Escribir 001 sin apóstrofo y después elegir Formato > Número > Texto sin formato (Plain text) para recuperar los ceros. La celda sigue mostrando 1: los ceros se perdieron al pulsar Entrar. Escribe el código otra vez, ahora con el apóstrofo.

## Nota

Para escribir muchos códigos seguidos, selecciona antes las celdas vacías y elige Formato > Número > Texto sin formato. Lo que escribas después en ellas se guarda tal cual, sin apóstrofo.

## Para recordar

Si nunca vas a sumarlo, no es una cantidad: es un código.

Los códigos postales también son textos, aunque solo tengan cifras.

## Ejercicio

Una escuela anota de cada alumno su matrícula, 0420; su teléfono, 0991234567, y su nota, 8. ¿Cuáles escribes con apóstrofo? ¿Qué mostrarían esas celdas si lo olvidas?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Escuela
  pestanas: [Alumnos]
hoja:
  datos:
    - ['nombre', 'matrícula', 'teléfono', 'nota']
    - ['Leo', '', '', '']
  pestana: Alumnos
  mostrar: A1:D2
  seleccionar: B2
descripcion: La hoja Alumnos del archivo Escuela. Los títulos son nombre, matrícula, teléfono y nota. En la fila de Leo, las otras tres celdas están vacías.
```

### Solución

La matrícula y el teléfono: `'0420` y `'0991234567`. Sin apóstrofo se verían 420 y 991234567, sin su primer cero. La nota va sin apóstrofo, porque con ella sí harás cuentas, como un promedio.

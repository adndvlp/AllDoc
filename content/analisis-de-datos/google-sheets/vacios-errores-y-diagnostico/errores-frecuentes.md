---
titulo: Errores frecuentes
orden: 70
ensena: mensaje-de-error
terminos: ['#REF!', '#NUM!']
requiere: [analisis-de-datos/google-sheets/vacios-errores-y-diagnostico/errores-de-formula, analisis-de-datos/google-sheets/vacios-errores-y-diagnostico/ifna-e-isna]
referencia: https://developers.google.com/workspace/sheets/api/reference/rest/v4/spreadsheets/other
busqueda: [Errores frecuentes, provocar un error identificable, '#DIV/0!', '#VALUE!', '#REF!', '#NAME?', '#ERROR!', qué significa el error]
---

## Qué aprenderás

A leer el nombre de un error y saber qué mirar primero.

## Para qué sirve

Ya sabes llegar a la celda donde nació el error. Falta saber qué está mal en ella, y su nombre es la primera pista.

## Idea intuitiva

El médico no te revisa entero. Le dices qué te duele, y eso le indica por dónde empezar.

```datos
tablas:
  - nombre: por dónde empezar
    columnas: ['te duele', 'mira']
    filas:
      - ['la garganta', 'la boca']
      - ['el pie', 'el zapato']
      - ['la cabeza', 'los lentes']
descripcion: Tres dolores y lo primero que se mira. Si duele la garganta, la boca. Si duele el pie, el zapato. Si duele la cabeza, los lentes.
```

## Definición precisa

Estos son los errores que más verás, y lo primero que conviene mirar en cada uno:

```datos
tablas:
  - nombre: nombre y pista
    columnas: ['error', 'mira si…']
    filas:
      - ['#DIV/0!', 'divides entre 0 o vacío']
      - ['#VALUE!', 'hay texto y no número']
      - ['#NAME?', 'un nombre está mal']
      - ['#REF!', 'ya no existe la celda']
      - ['#N/A', 'lo buscado no está']
      - ['#NUM!', 'el número no es válido']
      - ['#ERROR!', 'sobra o falta un signo']
descripcion: 'Siete errores y su pista. Con #DIV/0!, mira si divides entre 0 o entre una celda vacía. Con #VALUE!, si hay un texto donde iba un número. Con #NAME?, si un nombre está mal escrito. Con #REF!, si ya no existe la celda. Con #N/A, si lo buscado no está. Con #NUM!, si el número no es válido. Con #ERROR!, si sobra o falta un signo.'
```

Sus nombres vienen del inglés: división (div), valor (value), nombre (name), referencia (ref), no disponible (N/A) y número (num).

## Ejemplo [1] · Provocar un error identificable

Provoca uno a propósito y búscalo en la lista.

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=1/0
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
#DIV/0!
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=1/0'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['#DIV/0!', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: 'La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra #DIV/0! y la barra de fórmulas, =1/0.'
```

La lista dice que mires si divides entre 0. La fórmula es corta y se ve enseguida: sí, el segundo número es 0.

## Comprueba

Una hoja tiene estas dos fórmulas. ¿Qué error da cada una, y qué corriges?

```datos
tablas:
  - nombre: dos fórmulas
    columnas: ['caso', 'fórmula']
    filas:
      - ['1', '=SUMM(Ventas!J2:J9)']
      - ['2', '="casa"*2']
descripcion: Dos fórmulas. La 1 usa SUMM, con dos emes, para sumar los importes. La 2 multiplica la palabra casa por 2.
```

### Respuesta

La primera, `#NAME?`: SUM lleva una sola M. La segunda, `#VALUE!`: no se puede multiplicar una palabra, y ahí debe ir un número.

## Error frecuente

Eliminar una fila que otra fórmula usaba. D2 sumaba los tres pagos con `=B2+B3+B4`. Alguien eliminó la fila 3 entera, y ahora D2 muestra `#REF!`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Gimnasia
  barra-de-formulas: "=B2+#REF!+B3"
  pestanas: [Pagos]
hoja:
  datos:
    - ['persona', 'pagó', '', 'total']
    - ['Eva', 50, '', '#REF!']
    - ['Nora', 70, '', '']
  pestana: Pagos
  mostrar: A1:D3
  seleccionar: D2
descripcion: 'La hoja Pagos del archivo Gimnasia después de eliminar la fila de Raúl. Quedan Eva, con 50, y Nora, con 70. D2 está seleccionada y muestra #REF!. En la barra de fórmulas, la segunda referencia se convirtió en #REF!.'
```

Donde estaba la referencia a la fila eliminada, la fórmula dice ahora `#REF!`. Si fue sin querer, abre el menú Editar y elige la opción que anula el último cambio (Deshacer). Si la fila sobraba, quita esa parte de la fórmula. Con `=SUM(B2:B4)` no habría pasado: el rango se habría acortado solo.

## Para recordar

El nombre del error no da la solución, pero te ahorra buscar donde no es.

## Ejercicio

Una amiga te manda cuatro fórmulas que fallan. En su hoja, B2 vale 10, B3 está vacía y B4 dice tres, con letras. ¿Qué significa cada error, y qué le dices que corrija?

```datos
tablas:
  - nombre: lo que te manda
    columnas: ['fórmula', 'muestra']
    filas:
      - ['=B2/B3', '#DIV/0!']
      - ['=B2*B4', '#VALUE!']
      - ['=AVERAG(B2:B4)', '#NAME?']
      - ['=B2*', '#ERROR!']
descripcion: 'Cuatro fórmulas y su error. B2 entre B3 muestra #DIV/0!. B2 por B4 muestra #VALUE!. AVERAG, sin la e final, muestra #NAME?. B2 por nada muestra #ERROR!.'
```

### Solución

La primera divide entre una celda vacía: falta el número de B3. La segunda multiplica por una palabra: en B4 hay que escribir 3, con cifra. En la tercera, el nombre está mal: es AVERAGE, con E al final. La cuarta está a medias: falta por qué número se multiplica.

---
titulo: ISERROR y ERROR.TYPE
orden: 60
ensena: codigo-de-error
terminos: [ERROR.TYPE, TIPO.DE.ERROR]
anticipa: [mensaje-de-error]
requiere: [analisis-de-datos/google-sheets/celdas-y-rangos/autorrelleno, analisis-de-datos/google-sheets/funciones-logicas/switch, analisis-de-datos/google-sheets/vacios-errores-y-diagnostico/iserror]
referencia: https://support.google.com/docs/answer/3238305?hl=es-419
busqueda: [ISERROR y ERROR.TYPE, identificar una división inválida, TIPO.DE.ERROR, número de error, distinguir errores]
---

## Qué aprenderás

A saber con una fórmula qué error hay, no solo que hay uno.

## Para qué sirve

ISERROR marcó 40 filas. En unas falta un dato y en otras hay una palabra donde iba un número. Quieres repartirlas en dos montones sin abrir las 40.

## Idea intuitiva

La lavadora se detiene y muestra un 20 en su pantalla. El manual dice qué significa cada número. Con los errores de fórmula pasa lo mismo, y este es el manual:

```datos
tablas:
  - nombre: el número de cada error
    columnas: ['error', 'número']
    filas:
      - ['#DIV/0!', '2']
      - ['#VALUE!', '3']
      - ['#REF!', '4']
      - ['#NAME?', '5']
      - ['#NUM!', '6']
      - ['#N/A', '7']
descripcion: 'Una lista de seis errores con su número. #DIV/0! es el 2; #VALUE!, el 3; #REF!, el 4; #NAME?, el 5; #NUM!, el 6, y #N/A, el 7.'
```

## Definición precisa

La función **ERROR.TYPE** (TIPO.DE.ERROR en español) recibe un error y devuelve su número. Las dos funciones del título se reparten el trabajo: ISERROR contesta si hay un error, y ERROR.TYPE, cuál es.

## Ejemplo [1] · Identificar una división inválida

En Practica, escribe la primera fórmula en A1 y la segunda en A2, y pulsa Entrar después de cada una. Luego vuelve a hacer clic en A2.

```excel probar
=ISERROR(1/0)
=ERROR.TYPE(1/0)
```

### Resultado

```text
TRUE
2
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=ERROR.TYPE(1/0)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['TRUE', '']
    - ['2', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A2
descripcion: La hoja Practica después de pulsar Entrar en las dos celdas y volver a A2. A1 muestra TRUE y A2, 2. La barra de fórmulas muestra =ERROR.TYPE(1/0).
```

`1/0` da `#DIV/0!`. ISERROR dice que sí hay un error, y ERROR.TYPE, que es el número 2.

## Comprueba

H2 de Ventas dice completed. ¿Qué número da `=ERROR.TYPE(Ventas!H2*2)`?

### Respuesta

Da 3. Multiplicar una palabra produce `#VALUE!`, y en la lista ese es el 3.

## Error frecuente

Usarla en una celda que no tiene error. J2 de Ventas vale 200, está bien, y A1 muestra `#N/A`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=ERROR.TYPE(Ventas!J2)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['#N/A', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: 'La hoja Practica con ERROR.TYPE aplicada a J2 de Ventas, que vale 200. A1 muestra #N/A.'
```

ERROR.TYPE busca el número de un error y, si no hay ninguno, no encuentra nada que decir. Pregunta antes con ISERROR: `=IF(ISERROR(Ventas!J2),ERROR.TYPE(Ventas!J2),0)` muestra 0, que no es el número de ningún error.

## Para recordar

Primero averigua si hay un error; después, cuál.

## Ejercicio

En un taller de pintura calculas cuánto cuesta cada litro. ¿Qué escribes en E3 con SWITCH y ERROR.TYPE para que diga «falta» si el error de D3 es `#DIV/0!` y «texto» si es `#VALUE!`? ¿Qué muestra, y qué muestra E4 al copiarla?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Pinturas
  pestanas: [Latas]
hoja:
  datos:
    - ['lata', 'costo', 'litros', 'c/l']
    - ['roja', 80, 4, 20]
    - ['azul', 90, '', '#DIV/0!']
    - ['gris', 60, 'dos', '#VALUE!']
  pestana: Latas
  mostrar: A1:D4
  seleccionar: D3
descripcion: 'La hoja Latas del archivo Pinturas. La lata roja costó 80, tiene 4 litros y cada litro sale en 20. La azul costó 90 y no tiene los litros: muestra #DIV/0!. La gris costó 60 y en litros dice dos, con letras: muestra #VALUE!.'
```

### Solución

En E3, `=SWITCH(ERROR.TYPE(D3),2,"falta",3,"texto")`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Pinturas
  barra-de-formulas: "=SWITCH(ERROR.TYPE(D3),2,\"falta\",3,\"texto\")"
  pestanas: [Latas]
hoja:
  datos:
    - ['lata', 'costo', 'litros', 'c/l', 'motivo']
    - ['roja', 80, 4, 20, '']
    - ['azul', 90, '', '#DIV/0!', 'falta']
    - ['gris', 60, 'dos', '#VALUE!', 'texto']
  pestana: Latas
  mostrar: A1:E4
  seleccionar: E3
descripcion: La hoja Latas con la columna E, motivo. La lata azul dice falta y la gris, texto. E3 está seleccionada y la barra de fórmulas muestra su fórmula.
```

ERROR.TYPE da el número, 2 o 3, y SWITCH lo cambia por su mensaje.

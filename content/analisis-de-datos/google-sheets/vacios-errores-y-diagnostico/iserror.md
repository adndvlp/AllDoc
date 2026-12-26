---
titulo: ISERROR
orden: 45
ensena: funcion-iserror
terminos: [ISERROR, ESERROR]
requiere: [analisis-de-datos/google-sheets/celdas-y-rangos/autorrelleno, analisis-de-datos/google-sheets/funciones-logicas/if, analisis-de-datos/google-sheets/vacios-errores-y-diagnostico/errores-de-formula, analisis-de-datos/google-sheets/vacios-errores-y-diagnostico/iferror]
referencia: https://support.google.com/docs/answer/3093349?hl=es-419
busqueda: [ISERROR, ESERROR, señalar filas con error, contar errores, saber si hay un error]
---

## Qué aprenderás

A señalar las filas que tienen un error sin taparlo.

## Para qué sirve

En una lista de 300 filas hay errores repartidos. No quieres cambiarlos por un mensaje; quieres una columna que diga cuáles hay que revisar.

## Idea intuitiva

En el tablero del auto se enciende una luz cuando el motor falla. La luz no lo arregla ni lo esconde. Solo avisa.

```datos
tablas:
  - nombre: la luz del tablero
    columnas: ['el motor', 'la luz']
    filas:
      - ['falla', 'TRUE']
      - ['va bien', 'FALSE']
descripcion: Dos casos. Si el motor falla, la luz está en TRUE, encendida. Si va bien, está en FALSE, apagada.
```

## Definición precisa

La función **ISERROR** (ESERROR en español) devuelve TRUE si el valor es un error, sea cual sea, y FALSE si no lo es.

Es de las pocas que reciben un error sin contagiarse. Por eso puede ir dentro de IF, en el lugar de la pregunta.

## Ejemplo [marcar-filas] · Marcar las filas con error

Hazlo en la hoja Costos de Papelería, la que hiciste en «Errores de fórmula».

1. Haz clic en C3 y pulsa la tecla que borra hacia la izquierda (Retroceso), para volver a dejarla vacía. D3 y D5 muestran otra vez `#DIV/0!`.
2. Escribe «aviso» en E1.
3. En E2 escribe esta fórmula y pulsa Entrar:

```excel
=IF(ISERROR(D2),"revisar","bien")
```

4. Vuelve a hacer clic en E2 y arrastra la marca azul de su esquina hasta E4.

### Resultado

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: "=IF(ISERROR(D3),\"revisar\",\"bien\")"
  pestanas: [Costos]
hoja:
  datos:
    - ['caja', 'costo', 'trae', 'c/u', 'aviso']
    - ['clips', 60, 12, 5, 'bien']
    - ['sobres', 90, '', '#DIV/0!', 'revisar']
    - ['notas', 40, 8, 5, 'bien']
    - ['paquete', '', '', '#DIV/0!', '']
  pestana: Costos
  mostrar: A1:E5
  seleccionar: E3
descripcion: 'La hoja Costos después de escribir la columna E, aviso, y pulsar Entrar. Los clips y las notas dicen bien. Los sobres, cuya D3 muestra #DIV/0!, dicen revisar. E3 está seleccionada y la barra de fórmulas muestra su fórmula.'
```

En la fila 3, ISERROR recibe el error de D3 y da TRUE, e IF elige revisar. El error sigue a la vista en D3, por si alguien quiere saber cuál es.

## Comprueba

¿Qué daría `=ISERROR(C3)`? ¿Y `=ISERROR(D5)`?

### Respuesta

C3, FALSE: está vacía, y un hueco no es un error. D5, TRUE: su suma usa D3 y muestra el mismo error.

## Error frecuente

Comparar la celda con lo que se ve escrito en ella, como si fuera un texto. En lugar de revisar, E3 también muestra el error:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: "=IF(D3=\"#DIV/0!\",\"revisar\",\"bien\")"
  pestanas: [Costos]
hoja:
  datos:
    - ['caja', 'costo', 'trae', 'c/u', 'aviso']
    - ['clips', 60, 12, 5, 'bien']
    - ['sobres', 90, '', '#DIV/0!', '#DIV/0!']
    - ['notas', 40, 8, 5, 'bien']
    - ['paquete', '', '', '#DIV/0!', '']
  pestana: Costos
  mostrar: A1:E5
  seleccionar: E3
descripcion: 'La hoja Costos con una comparación en lugar de ISERROR. E3 está seleccionada y muestra #DIV/0!, igual que D3.'
```

Un error no es un texto. La comparación usa D3, se contagia, e IF ya no recibe una respuesta. Pregunta con ISERROR.

## Para recordar

Usa IFERROR para cambiar el error por otra cosa, e ISERROR para saber que está.

## Ejercicio

Cuatro termómetros mandan su lectura a una hoja. ¿Qué escribes en C2 para que diga TRUE si la lectura es un error, y copiarlo hasta C5? ¿Y en C7 para contar cuántos fallaron? ¿Qué muestran?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Termómetros
  pestanas: [Lecturas]
hoja:
  datos:
    - ['lugar', 'grados', '¿error?']
    - ['cocina', 21, '']
    - ['patio', '#N/A', '']
    - ['sala', 19, '']
    - ['sótano', '#VALUE!', '']
    - ['', '', '']
    - ['fallaron', '', '']
  pestana: Lecturas
  mostrar: A1:C7
  seleccionar: C2
descripcion: 'La hoja Lecturas del archivo Termómetros. La cocina marca 21 y la sala, 19. El patio muestra #N/A y el sótano, #VALUE!. La columna C está vacía.'
```

### Solución

En C2, `=ISERROR(B2)`: FALSE, TRUE, FALSE y TRUE. En C7, `=COUNTIF(C2:C5,TRUE)`, que da 2. ISERROR no distingue un error de otro: los dos cuentan.

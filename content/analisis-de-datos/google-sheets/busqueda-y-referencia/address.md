---
titulo: ADDRESS
orden: 120
ensena: funcion-address
terminos: [ADDRESS, DIRECCION]
requiere: [analisis-de-datos/google-sheets/busqueda-y-referencia/offset-e-indirect, analisis-de-datos/google-sheets/busqueda-y-referencia/match, analisis-de-datos/google-sheets/referencias/mixtas]
referencia: https://support.google.com/docs/answer/3093308?hl=es-419
busqueda: [ADDRESS, construir dirección, DIRECCION, escribir la dirección de una celda, convertir fila y columna en A1]
---

## Qué aprenderás

A escribir la dirección de una celda a partir de sus dos números.

## Para qué sirve

Una fórmula te dice que la venta más alta está en la fila 4, columna 10. Para avisar a otra persona es más claro decir J4.

## Idea intuitiva

Con la calle y el número escribes la etiqueta de un paquete. La etiqueta dice adónde ir, pero escribirla no te lleva hasta la casa.

```datos
tablas:
  - nombre: etiquetas
    columnas: ['fila', 'columna', 'dirección']
    filas:
      - ['2', '10', 'J2']
      - ['4', '10', 'J4']
      - ['5', '1', 'A5']
descripcion: Tres direcciones. La fila 2 y la columna 10 dan J2. La fila 4 y la columna 10, J4. La fila 5 y la columna 1, A5.
```

## Definición precisa

La función **ADDRESS** (DIRECCION en español) recibe el número de fila, el número de columna y un tercer número que dice dónde van los `$`. Devuelve un texto.

```datos
tablas:
  - nombre: dónde van los $
    columnas: ['tercero', 'escribe']
    filas:
      - ['1', '$J$2']
      - ['2', 'J$2']
      - ['3', '$J2']
      - ['4', 'J2']
descripcion: Los cuatro valores del tercer argumento, con la fila 2 y la columna 10. El 1 escribe $J$2; el 2, J$2; el 3, $J2, y el 4, J2, sin ningún signo.
```

Si omites el tercero, usa el 1.

## Ejemplo [1] · Construir dirección

Escribe la dirección de la fila 2, columna 10, sin ningún `$`.

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=ADDRESS(2,10,4)
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
J2
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=ADDRESS(2,10,4)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['J2', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra J2 y la barra de fórmulas, la fórmula con ADDRESS.
```

La décima letra es la J. El 4 deja la dirección sin `$`.

## Comprueba

¿Qué muestra `=ADDRESS(5,1)`?

### Respuesta

Muestra `$A$5`. La columna 1 es la A y, como falta el tercer argumento, lleva los dos `$`.

## Error frecuente

Esperar el contenido de la celda. J2 de Ventas vale 200, pero la fórmula del ejemplo muestra J2 y no 200.

```datos
tablas:
  - nombre: texto y contenido
    columnas: ['fórmula', 'muestra']
    filas:
      - ['ADDRESS sola', 'J2']
      - ['dentro de INDIRECT', '200']
descripcion: Dos resultados. ADDRESS sola muestra el texto J2. Dentro de INDIRECT, y con el nombre de la hoja Ventas delante, muestra 200.
```

ADDRESS solo escribe la etiqueta. Para ir a la celda, une el nombre de la hoja y dale ese texto a INDIRECT: `=INDIRECT("Ventas!"&ADDRESS(2,10,4))` muestra 200.

## Para recordar

Si puedes escribir la referencia tú, no la necesitas; úsala cuando la fila sale de una cuenta.

## Ejercicio

Un acuario mide la temperatura de cuatro tanques. ¿Qué escribes en D2 para que muestre la dirección de la más alta? Te ayudarán MAX, para saber cuál es, y MATCH, para saber en qué lugar está.

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Acuario
  pestanas: [Tanques]
hoja:
  datos:
    - ['tanque', 'grados', '', 'más alta']
    - ['norte', 22, '', '']
    - ['sur', 25, '', '']
    - ['este', 27, '', '']
    - ['oeste', 24, '', '']
  pestana: Tanques
  mostrar: A1:D5
  seleccionar: D2
descripcion: La hoja Tanques del archivo Acuario. El tanque norte está a 22 grados; el sur, a 25; el este, a 27, y el oeste, a 24. D2 está seleccionada y vacía.
```

### Solución

En D2, `=ADDRESS(MATCH(MAX(B2:B5),B2:B5,0)+1,2,4)` muestra B4.

MAX da 27 y MATCH, 3: es el tercer dato de la lista. La lista empieza en la fila 2, así que se suma 1 y sale la fila 4. El 2 es la columna B y el 4 deja la dirección sin `$`.

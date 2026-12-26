---
titulo: ROW y COLUMN
orden: 105
ensena: posicion-en-la-hoja
terminos: [ROW, COLUMN, FILA, COLUMNA]
referencia: https://support.google.com/docs/answer/3093316?hl=es-419
busqueda: [ROW y COLUMN, FILA, COLUMNA, número de fila, número de columna, numerar una lista]
---

## Qué aprenderás

A obtener como número la fila y la columna de una celda.

## Para qué sirve

Numeras una lista a mano: 1, 2, 3. Eliminas la segunda fila y queda 1, 3. Si el número sale de la fila en la que está, se corrige solo.

## Idea intuitiva

En el juego de batalla naval dices J5: la letra es la columna y el número, la fila. ROW y COLUMN te dan las dos cosas, y las dos en números.

```datos
tablas:
  - nombre: casillas
    columnas: ['casilla', 'fila', 'columna']
    filas:
      - ['A1', '1', '1']
      - ['C2', '2', '3']
      - ['J5', '5', '10']
descripcion: Tres casillas. A1 está en la fila 1 y la columna 1. C2, en la fila 2 y la columna 3. J5, en la fila 5 y la columna 10.
```

## Definición precisa

La función **ROW** (FILA en español) recibe una celda y devuelve el número de su fila. **COLUMN** (COLUMNA en español) devuelve el de su columna: A es 1, B es 2, y así.

Si no les das ninguna celda, contestan por la celda donde está la fórmula.

## Ejemplo [fila-y-columna] · Ubicar un importe

Pregunta por J5 de Ventas, el importe del pedido 104. En Practica, escribe la primera fórmula en A1 y la segunda en A2, y pulsa Entrar después de cada una. Luego vuelve a hacer clic en A2.

```excel probar
=ROW(Ventas!J5)
=COLUMN(Ventas!J5)
```

### Resultado

```text
5
10
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=COLUMN(Ventas!J5)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - [5, '']
    - [10, '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A2
descripcion: La hoja Practica después de pulsar Entrar en las dos celdas y volver a A2. A1 muestra 5 y A2, 10. La barra de fórmulas muestra la fórmula con COLUMN.
```

La fila es la 5. La J es la décima letra, y por eso su columna es la 10.

## Comprueba

Escribes `=ROW()` en C7 y `=COLUMN()` en D7. ¿Qué muestra cada una?

### Respuesta

C7 muestra 7, su propia fila. D7 muestra 4, porque la D es la cuarta columna.

## Error frecuente

Numerar una lista con `=ROW()` y olvidar que encima hay un título. La lista empieza en 2:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Barrio
  barra-de-formulas: "=ROW()"
  pestanas: [Vecinos]
hoja:
  datos:
    - ['n.º', 'vecino']
    - [2, 'Eva']
    - [3, 'Raúl']
    - [4, 'Nora']
  pestana: Vecinos
  mostrar: A1:B4
  seleccionar: A2
descripcion: La hoja Vecinos del archivo Barrio. En la columna A, la fórmula con ROW numera a Eva con el 2, a Raúl con el 3 y a Nora con el 4.
```

Eva está en la fila 2 de la hoja, y eso es lo que contesta ROW. Resta las filas que hay encima. Aquí es una, y `=ROW()-1` numera 1, 2 y 3.

## Para recordar

Hablan de dónde está la celda, no de lo que tiene dentro.

## Ejercicio

En esta hoja de firmas, los nombres empiezan en la fila 5. ¿Qué escribes en A5 para numerarlos desde 1 y poder copiarlo hasta A7? Si después eliminas la fila 6 entera, ¿qué números quedan?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Firmas
  pestanas: [Lista]
hoja:
  datos:
    - ['Firmas para el parque', '']
    - ['Calle Sur', '']
    - ['', '']
    - ['n.º', 'nombre']
    - ['', 'Eva']
    - ['', 'Raúl']
    - ['', 'Nora']
  pestana: Lista
  mostrar: A1:B7
  seleccionar: A5
descripcion: La hoja Lista del archivo Firmas. Las filas 1 y 2 tienen un título y la 3 está vacía. La fila 4 dice n.º y nombre. En B5, B6 y B7 están Eva, Raúl y Nora. A5 está seleccionada y vacía.
```

### Solución

En A5, `=ROW()-4`, porque hay cuatro filas encima. Muestran 1, 2 y 3.

Al eliminar la fila de Raúl, Nora sube a la fila 6 y su número pasa a ser 2. Quedan 1 y 2, sin hueco.

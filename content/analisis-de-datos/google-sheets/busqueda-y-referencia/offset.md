---
titulo: OFFSET
orden: 95
ensena: funcion-offset
terminos: [OFFSET, DESREF]
requiere: [analisis-de-datos/google-sheets/vacios-errores-y-diagnostico/errores-frecuentes]
referencia: https://support.google.com/docs/answer/3093379?hl=es-419
busqueda: [OFFSET, DESREF, contar pasos desde una celda, moverse filas y columnas, rango que cambia de tamaño]
---

## Qué aprenderás

A llegar a una celda contando pasos desde otra.

## Para qué sirve

Quieres escribir un 3 en una celda y ver los datos del día 3; mañana, un 4 y ver los del 4. Con una referencia normal tendrías que cambiar la fórmula cada vez.

## Idea intuitiva

El mapa de un tesoro no te da una dirección. Te dice de dónde salir y cuántos pasos dar:

```datos
tablas:
  - nombre: el mapa
    columnas: ['el mapa dice', 'en OFFSET']
    filas:
      - ['sal del árbol', 'sal de J2']
      - ['2 pasos al sur', '2 filas abajo']
      - ['0 al este', '0 columnas']
descripcion: Tres indicaciones del mapa y lo que son en OFFSET. Salir del árbol es salir de J2. Dar 2 pasos al sur es bajar 2 filas. Dar 0 al este es moverse 0 columnas.
```

## Definición precisa

La función **OFFSET** (DESREF en español) recibe tres argumentos:

1. la celda de la que sales;
2. cuántas filas te mueves: un número positivo baja y uno negativo sube;
3. cuántas columnas te mueves: un número positivo va a la derecha y uno negativo, a la izquierda.

Devuelve lo que hay en la celda a la que llegas.

## Ejemplo [dos-filas-abajo] · Bajar dos pedidos

La columna J de Ventas guarda los importes. J2 es el del pedido 101:

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Tienda
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos: google-ventas@1
  pestana: Ventas
  mostrar: I1:K5
  seleccionar: J2
descripcion: La hoja Ventas del archivo Tienda. En la columna J, importe, J2 muestra 200; J3, 300; J4, 600, y J5, 100. J2 está seleccionada.
```

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=OFFSET(Ventas!J2,2,0)
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
600
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=OFFSET(Ventas!J2,2,0)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - [600, '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 600 y la barra de fórmulas, la fórmula con OFFSET.
```

Sale de J2, baja dos filas y no cambia de columna. Llega a J4, donde está el importe del pedido 103.

## Comprueba

¿A qué celda llega `=OFFSET(Ventas!J2,0,-5)`? Pista: cuenta cinco letras hacia atrás desde la J.

### Respuesta

Llega a E2, la cantidad del pedido 101, y muestra 2. Con 0 filas se queda en la misma y con -5 va a la izquierda.

## Error frecuente

Dar más pasos de los que caben. Encima de J2 solo hay una fila, la de los títulos. Si subes dos, A1 muestra `#REF!`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=OFFSET(Ventas!J2,-2,0)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['#REF!', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: 'La hoja Practica con una fórmula que sube dos filas desde J2. A1 muestra #REF!.'
```

La fórmula se sale de la hoja y ya no hay celda que leer. Da menos pasos o sal de otra celda.

## Nota

Con dos números más, OFFSET devuelve un rango en lugar de una celda: cuántas filas y cuántas columnas ocupa. `=SUM(OFFSET(Ventas!J2,0,0,3,1))` suma tres filas y una columna desde J2, y muestra 1100.

## Para recordar

OFFSET cuenta movimientos: con 0 y 0 te quedas donde estabas.

## Ejercicio

Una piscina apunta las visitas de cada día. En D2 escribes el número del día. ¿Qué pones en E2 para ver sus visitas? ¿Por qué conviene salir de B1 y no de B2? ¿Qué muestra con 3, y con 4?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Piscina
  pestanas: [Visitas]
hoja:
  datos:
    - ['día', 'visitas', '', 'busco', 'visitas']
    - [1, 40, '', 3, '']
    - [2, 55, '', '', '']
    - [3, 30, '', '', '']
    - [4, 60, '', '', '']
  pestana: Visitas
  mostrar: A1:E5
  seleccionar: E2
descripcion: La hoja Visitas del archivo Piscina. El día 1 hubo 40 visitas; el 2, 55; el 3, 30, y el 4, 60. D2 dice 3 y E2 está vacía.
```

### Solución

En E2, `=OFFSET(B1,D2,0)`. Con 3 muestra 30 y con 4, 60.

Desde B1, el título, un paso lleva al día 1 y tres pasos, al día 3. El número del día es el número de pasos. Desde B2 habría que restar 1.

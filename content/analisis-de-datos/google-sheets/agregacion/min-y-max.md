---
titulo: MIN y MAX
orden: 80
ensena: valor-extremo
terminos: [valor extremo, valores extremos, MIN, MAX]
referencia: https://support.google.com/docs/answer/3094013?hl=es-419
busqueda: [MIN y MAX, encontrar extremos de importe, mínimo, máximo, el más barato, el más caro]
---

## Qué aprenderás

A encontrar el número más pequeño y el más grande de un rango.

## Para qué sirve

¿Cuánto costó el pedido más pequeño? ¿Y el más grande? Con ocho pedidos se ve de un vistazo; con ochocientos, no.

## Idea intuitiva

Pon a los números en fila, del más bajo al más alto, como en una foto escolar. Los que quedan en las puntas son los valores extremos.

```grafica
tipo: barras
titulo: Los ocho importes, ordenados
valores:
  - [Pedido 104, 100]
  - [Pedido 101, 200]
  - [Pedido 107, 200]
  - [Pedido 102, 300]
  - [Pedido 105, 300]
  - [Pedido 108, 300]
  - [Pedido 106, 400]
  - [Pedido 103, 600]
```

El más bajo es 100, el del pedido 104. El más alto es 600, el del 103.

## Definición precisa

Los **valores extremos** de una lista son el menor y el mayor. La función **MIN** devuelve el menor y la función **MAX**, el mayor. Se llaman igual en español. En un rango se saltan las celdas vacías y los textos.

Las dos devuelven el número, no la fila donde está.

## Ejemplo [1] · Encontrar extremos de importe

Los importes van de J2 a J9 en Ventas. No hace falta ordenarlos. En Practica, escribe la primera fórmula en A1 y la segunda en A2:

```excel probar
=MIN(Ventas!J2:J9)
=MAX(Ventas!J2:J9)
```

### Resultado

```text
100
600
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=MAX(Ventas!J2:J9)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['100', '']
    - ['600', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A2
descripcion: La hoja Practica con las dos fórmulas. A1 muestra 100. A2, seleccionada, muestra 600, y la barra de fórmulas, =MAX(Ventas!J2:J9).
```

El pedido más pequeño fue de 100 y el más grande, de 600. Para saber cuál fue cada uno, busca ese número en la columna J y mira el id de su fila.

## Comprueba

La columna E de Ventas guarda cuántas unidades lleva cada pedido: 2, 1, 2, 1, 3, 2, 1 y 1. ¿Qué da `=MAX(Ventas!E2:E9)` y qué significa?

### Respuesta

Da 3. Ningún pedido lleva más de tres unidades.

## Error frecuente

Meter el total en el rango. Quieres saber cuánto vendió el quiosco en su mejor día, y MAX contesta 280:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Quiosco
  barra-de-formulas: "=MAX(B2:B5)"
  pestanas: [Semana]
hoja:
  datos:
    - ['día', 'ventas']
    - ['lunes', 90]
    - ['martes', 120]
    - ['miércoles', 70]
    - ['total', 280]
    - ['mejor día', 280]
  pestana: Semana
  mostrar: A1:B6
  seleccionar: B6
descripcion: La hoja Semana del archivo Quiosco. El lunes vendió 90; el martes, 120, y el miércoles, 70. El total, en B5, es 280. B6 contiene =MAX(B2:B5) y muestra también 280.
```

280 es el total, que siempre gana a los días que suma. Termina el rango en B4, y B6 mostrará 120.

## Para recordar

Los extremos dicen cuánto, no quién.

Si MAX coincide con el total, revisa hasta dónde llega el rango.

## Ejercicio

Comparas el precio del mismo vuelo en cuatro fechas. ¿Qué fórmula, en B6, dice cuánto ahorras si eliges la más barata en vez de la más cara? ¿Cuánto es?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Vuelos
  pestanas: [Precios]
hoja:
  datos:
    - ['día', 'precio']
    - [5, 320]
    - [6, 280]
    - [7, 410]
    - [8, 295]
    - ['ahorro', '']
  pestana: Precios
  mostrar: A1:B6
  seleccionar: B6
descripcion: La hoja Precios del archivo Vuelos. El día 5 el vuelo cuesta 320; el 6, 280; el 7, 410, y el 8, 295. B6, la del ahorro, está vacía.
```

### Solución

`=MAX(B2:B5)-MIN(B2:B5)`, que da 130: 410 − 280.

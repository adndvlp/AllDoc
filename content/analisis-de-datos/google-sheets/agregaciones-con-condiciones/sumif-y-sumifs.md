---
titulo: SUMIF y SUMIFS
orden: 20
ensena: funcion-sumifs
terminos: [SUMIFS, SUMAR.SI.CONJUNTO]
referencia: https://support.google.com/docs/answer/3238496?hl=es-419
busqueda: [SUMIF y SUMIFS, sumar ventas web completadas, SUMAR.SI.CONJUNTO, sumar con varias condiciones, sumar con dos criterios]
---

## Qué aprenderás

A sumar solo las filas que cumplen varias condiciones a la vez.

## Para qué sirve

La tienda vende por internet y en el local. Quieres saber cuánto entró por internet, sin contar lo cancelado. Son dos condiciones, y SUMIF solo admite una.

## Idea intuitiva

En la puerta de un concierto te piden la entrada y un documento. Con una sola cosa no pasas.

A estos cuatro pedidos de Ventas se les piden también dos: que el estado sea completed y que el canal sea web, o sea, internet. El otro canal, store, es el local.

```datos
tablas:
  - nombre: cuatro pedidos en la puerta
    columnas: [estado, canal, ¿pasa?]
    filas:
      - [completed, store, no]
      - [completed, web, sí]
      - [cancelled, web, no]
      - [completed, store, no]
    resaltar: {filas: [2]}
descripcion: Cuatro pedidos. Solo pasa el segundo, resaltado, que dice completed y web. Dos dicen completed, pero son de store. Uno es de web, pero dice cancelled.
```

## Definición precisa

La función **SUMIFS** (SUMAR.SI.CONJUNTO en español) suma los números de las filas que cumplen todos los criterios. Primero va el rango que se suma. Después van las parejas: un rango donde mirar y su criterio, otro rango y el suyo.

Todos los rangos empiezan y terminan en las mismas filas.

## Ejemplo [1] · Sumar ventas web completadas

El estado está en la columna H; el canal, en la I, y el importe, en la J:

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Tienda
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos: google-ventas@1
  pestana: Ventas
  mostrar: H1:J9
  seleccionar: J2:J9
descripcion: La hoja Ventas con los ocho importes seleccionados, de J2 a J9. Las filas 2, 4, 7 y 8 dicen completed y web. La fila 5 dice cancelled y web. Las filas 3 y 6 dicen completed y store, y la 9, cancelled y store.
```

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=SUMIFS(Ventas!J2:J9,Ventas!H2:H9,"completed",Ventas!I2:I9,"web")
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
1400
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=SUMIFS(Ventas!J2:J9,Ventas!H2:H9,"completed",Ventas!I2:I9,"web")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['1400', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 1400 y la barra de fórmulas, la fórmula con SUMIFS.
```

Pasan las filas 2, 4, 7 y 8: 200 + 600 + 400 + 200. La fila 5 también es de internet, pero está cancelada.

Fíjate en el orden. En SUMIF, lo que se suma va al final. En SUMIFS va al principio, y así puedes agregar detrás todas las parejas que necesites.

## Comprueba

¿Qué cambias en la fórmula para saber cuánto se vendió en el local, sin lo cancelado? ¿Cuánto es?

### Respuesta

`"web"` por `"store"`. Da 600: las filas 3 y 6, de 300 cada una.

## Error frecuente

Pedir dos valores en la misma columna. Quieres sumar lo que dejaron el café y la torta, y B7 muestra 0:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Cafetería
  barra-de-formulas: "=SUMIFS(B2:B6,A2:A6,\"café\",A2:A6,\"torta\")"
  pestanas: [Martes]
hoja:
  datos:
    - ['producto', 'venta']
    - ['café', 90]
    - ['torta', 120]
    - ['jugo', 60]
    - ['café', 40]
    - ['torta', 80]
    - ['café y torta', 0]
  pestana: Martes
  mostrar: A1:B7
  seleccionar: B7
descripcion: La hoja Martes del archivo Cafetería. Las ventas son café, 90; torta, 120; jugo, 60; café, 40, y torta, 80. B7 contiene una fórmula con SUMIFS que pide café y también torta en la columna A, y muestra 0.
```

SUMIFS busca filas que digan café y torta a la vez, y ninguna celda dice las dos cosas. Suma un SUMIF por cada producto:

```excel
=SUMIF(A2:A6,"café",B2:B6)+SUMIF(A2:A6,"torta",B2:B6)
```

B7 mostrará 330: 130 del café y 200 de la torta.

## Para recordar

La S del final es de plural: varios criterios.

Cada criterio que agregas deja pasar las mismas filas o menos, nunca más.

## Ejercicio

Un gimnasio anota cada pago. ¿Qué escribes en C8 para sumar los planes anuales de la sede norte? ¿Y en C9 para sumar todo lo de esa sede, sea del plan que sea?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Gimnasio
  pestanas: [Pagos]
hoja:
  datos:
    - ['plan', 'sede', 'monto']
    - ['mensual', 'norte', 40]
    - ['anual', 'norte', 300]
    - ['anual', 'sur', 290]
    - ['mensual', 'sur', 45]
    - ['anual', 'norte', 280]
    - ['mensual', 'norte', 45]
    - ['anual, norte', '', '']
    - ['norte', '', '']
  pestana: Pagos
  mostrar: A1:C9
  seleccionar: C8
descripcion: La hoja Pagos del archivo Gimnasio. Los pagos son mensual, norte, 40; anual, norte, 300; anual, sur, 290; mensual, sur, 45; anual, norte, 280, y mensual, norte, 45. C8, la de los anuales del norte, y C9, la de todo el norte, están vacías.
```

### Solución

En C8, `=SUMIFS(C2:C7,A2:A7,"anual",B2:B7,"norte")`, que da 580: 300 + 280. En C9 queda una sola condición y basta con SUMIF: `=SUMIF(B2:B7,"norte",C2:C7)`, que da 665.

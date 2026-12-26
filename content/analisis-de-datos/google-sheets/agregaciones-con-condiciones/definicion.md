---
titulo: Agregaciones con condiciones
orden: 10
ensena: agregacion-con-condicion
terminos: [agregación con condición, agregaciones con condiciones, criterio, criterios]
anticipa: [funcion-sumif]
referencia: https://support.google.com/docs/answer/3093583?hl=es-419
busqueda: [Agregaciones con condiciones, sumar pedidos completados, criterio, sumar solo algunas filas, resumir con una condición]
---

## Qué aprenderás

A resumir solo las filas que cumplen una condición, sin borrar las demás.

## Para qué sirve

El total de Ventas es 2400. Pero dos pedidos se cancelaron, y ese dinero nunca llegó a la tienda. ¿Cuánto se vendió de verdad?

## Idea intuitiva

Repasas la lista con un marcador en la mano. Pintas solo las filas que valen y sumas esas. Las otras siguen ahí, sin pintar.

En Ventas, un pedido completado dice completed, y uno cancelado, cancelled. Con cuatro de ellos queda así:

```datos
tablas:
  - nombre: cuatro pedidos de Ventas
    columnas: [estado, importe, ¿se suma?]
    filas:
      - [completed, 300, sí]
      - [completed, 600, sí]
      - [cancelled, 100, no]
      - [completed, 300, sí]
    resaltar: {filas: [1, 2, 4]}
descripcion: Cuatro pedidos. Los tres que dicen completed están resaltados y valen 300, 600 y 300, así que suman 1200. El que dice cancelled vale 100 y no se suma.
```

## Definición precisa

Una **agregación con condición** resume solo las filas que cumplen una condición. Esa condición se llama **criterio**: por ejemplo, que el estado sea completed.

Las funciones que ya conoces tienen una versión con criterio. La de SUM es SUMIF, que quiere decir «suma si». Su ficha es la siguiente; aquí basta con ver qué hace.

## Ejemplo [1] · Sumar pedidos completados

En Ventas, el estado de cada pedido está en la columna H, y su importe, en la J:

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
  seleccionar: H2:H9
descripcion: La hoja Ventas del archivo Tienda, con los ocho estados seleccionados, de H2 a H9. Las filas 5 y 9 dicen cancelled, y las otras seis, completed. La columna J tiene los importes.
```

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=SUMIF(Ventas!H2:H9,"completed",Ventas!J2:J9)
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
2000
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=SUMIF(Ventas!H2:H9,"completed",Ventas!J2:J9)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['2000', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 2000 y la barra de fórmulas, la fórmula con SUMIF.
```

La fórmula dice, en este orden: mira los estados, de H2 a H9; busca completed; suma los importes, de J2 a J9. El criterio va entre comillas porque es un texto.

Son 400 menos que el total: los dos pedidos cancelados valían 100 y 300. En Ventas no se ha borrado nada.

## Comprueba

¿Qué da la misma fórmula si cambias `"completed"` por `"cancelled"`?

### Respuesta

Da 400: el pedido de la fila 5, de 100, más el de la fila 9, de 300.

## Error frecuente

Empezar los dos rangos en filas distintas. Con J1:J8 en lugar de J2:J9, la fórmula muestra 1300 y nada te avisa:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=SUMIF(Ventas!H2:H9,"completed",Ventas!J1:J8)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['1300', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con la fórmula =SUMIF(Ventas!H2:H9,"completed",Ventas!J1:J8). A1 muestra 1300.
```

Las celdas se emparejan por su puesto en el rango: H2 con J1, H3 con J2… Cada estado toma el importe de la fila de arriba. Escribe J2:J9 y cada pedido volverá a ir con su importe: 2000.

## Para recordar

Una condición no quita filas de la hoja; solo elige cuáles entran en la cuenta.

Los dos rangos empiezan y terminan en las mismas filas.

## Ejercicio

Anotas lo que gastas en tu perro. Quieres saber cuánto se fue en su salud. ¿Dónde miras, qué buscas y qué sumas? ¿Qué escribes en C7, y qué muestra?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Mascota
  pestanas: [Gastos]
hoja:
  datos:
    - ['gasto', 'tipo', 'precio']
    - ['alimento', 'comida', 300]
    - ['vacuna', 'salud', 250]
    - ['premios', 'comida', 40]
    - ['correa', 'paseo', 120]
    - ['pastillas', 'salud', 180]
    - ['en salud', '', '']
  pestana: Gastos
  mostrar: A1:C7
  seleccionar: C7
descripcion: La hoja Gastos del archivo Mascota. El alimento es de tipo comida y cuesta 300; la vacuna, salud, 250; los premios, comida, 40; la correa, paseo, 120, y las pastillas, salud, 180. C7, la del total en salud, está vacía.
```

### Solución

Miras los tipos, de B2 a B6; buscas salud; sumas los precios, de C2 a C6. En C7, `=SUMIF(B2:B6,"salud",C2:C6)`, que da 430: 250 de la vacuna y 180 de las pastillas.

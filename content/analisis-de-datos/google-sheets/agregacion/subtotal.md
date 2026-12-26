---
titulo: SUBTOTAL
orden: 120
ensena: funcion-subtotal
terminos: [SUBTOTAL, SUBTOTALES]
requiere: [analisis-de-datos/google-sheets/celdas-y-rangos/autorrelleno]
referencia: https://support.google.com/docs/answer/3093649?hl=es-419
busqueda: [SUBTOTAL, sumar solo filas visibles, SUBTOTALES, ocultar filas, sumar sin las ocultas]
---

## Qué aprenderás

A ocultar una fila y a obtener el total de las que quedan a la vista.

## Para qué sirve

Un pedido se canceló. Lo escondes para enseñar la lista limpia, pero SUM lo sigue sumando, y el total no cuadra con lo que se ve.

## Idea intuitiva

SUBTOTAL es una cámara: solo entra en la foto lo que está a la vista. SUM, en cambio, trabaja con la lista completa. Con cuatro pedidos de 700, 500, 400 y 800, y el de 400 oculto:

```datos
tablas:
  - nombre: con una fila oculta
    columnas: [función, muestra]
    filas:
      - [SUM, '2400']
      - [SUBTOTAL, '2000']
    resaltar: {filas: [2]}
descripcion: Con el pedido de 400 oculto, SUM muestra 2400, los cuatro pedidos. SUBTOTAL, resaltada, muestra 2000, solo los tres que se ven.
```

## Definición precisa

La función **SUBTOTAL** (SUBTOTALES en español) resume un rango de una columna. Su primer argumento es un código que elige el cálculo:

- 9 suma, como SUM;
- 1 promedia, como AVERAGE;
- 2 cuenta números, como COUNT;
- 4 da el mayor y 5, el menor, como MAX y MIN.

Con esos códigos entran también las filas que ocultaste a mano. Para dejarlas fuera, súmale 100 al código: 109, 101, 102, 104 o 105.

## Ejemplo [1] · Sumar solo filas visibles

En el archivo de práctica no se pueden ocultar filas. Hazlo en Papelería, el archivo que creaste en «Autorrelleno».

1. Agrega una hoja y llámala Facturas. Escribe la tabla del dibujo, empezando en A1.
2. En C7 escribe `=SUBTOTAL(109,C2:C5)` y pulsa Entrar. En C8 escribe `=SUM(C2:C5)` y pulsa Entrar. Las dos muestran 2400:

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Papelería
  pestanas: [Facturas]
hoja:
  datos:
    - ['pedido', 'estado', 'importe']
    - [1, 'pagado', 700]
    - [2, 'pagado', 500]
    - [3, 'cancelado', 400]
    - [4, 'pagado', 800]
    - ['', '', '']
    - ['a la vista', '', 2400]
    - ['todo', '', 2400]
  pestana: Facturas
  mostrar: A1:C8
  seleccionar: A5
descripcion: La hoja Facturas del archivo Papelería después de pulsar Entrar en las dos fórmulas. Los pedidos 1, 2 y 4 están pagados y suman 700, 500 y 800. El 3 está cancelado y es de 400. C7, a la vista, y C8, todo, muestran 2400.
```

3. En el borde izquierdo, busca el número 4, el de la fila del pedido cancelado, y haz clic en él con el botón derecho del mouse. En la lista que se abre, elige la opción que oculta la fila (Ocultar fila, Hide row).
4. Haz clic en C7.

### Resultado

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: "=SUBTOTAL(109,C2:C5)"
  pestanas: [Facturas]
hoja:
  datos:
    - ['pedido', 'estado', 'importe']
    - [1, 'pagado', 700]
    - [2, 'pagado', 500]
    - [3, 'cancelado', 400]
    - [4, 'pagado', 800]
    - ['', '', '']
    - ['a la vista', '', 2000]
    - ['todo', '', 2400]
  pestana: Facturas
  mostrar: A1:C8
  seleccionar: C7
  ocultas: [4]
descripcion: La hoja Facturas con la fila 4 oculta. La numeración salta del 3 al 5. C7, seleccionada, muestra 2000, y la barra de fórmulas, =SUBTOTAL(109,C2:C5). C8 sigue en 2400.
```

C7 bajó a 2000: 700 + 500 + 800. C8 no cambió. La numeración salta del 3 al 5, y en ese lugar hay una flecha: haz clic en ella para volver a ver la fila 4. C7 mostrará otra vez 2400.

## Comprueba

Si en C7 hubieras escrito `=SUBTOTAL(9,C2:C5)`, ¿qué mostraría con la fila 4 oculta?

### Respuesta

Mostraría 2400. El 9, sin el 100, sigue tomando las filas que ocultaste a mano.

## Error frecuente

Creer que SUBTOTAL sabe qué pedidos están cancelados. Si ocultas la fila 3 en vez de la 4, C7 muestra 1900:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: "=SUBTOTAL(109,C2:C5)"
  pestanas: [Facturas]
hoja:
  datos:
    - ['pedido', 'estado', 'importe']
    - [1, 'pagado', 700]
    - [2, 'pagado', 500]
    - [3, 'cancelado', 400]
    - [4, 'pagado', 800]
    - ['', '', '']
    - ['a la vista', '', 1900]
    - ['todo', '', 2400]
  pestana: Facturas
  mostrar: A1:C8
  seleccionar: C7
  ocultas: [3]
descripcion: La hoja Facturas con la fila 3 oculta en lugar de la 4. Se ven los pedidos 1, 3 y 4. C7 muestra 1900 y C8, 2400.
```

Quitó los 500 de un pedido pagado y dejó los 400 del cancelado. La función no lee la palabra: solo mira si la fila se ve. Muestra la fila 3 y oculta la 4.

## Para recordar

Para sumar solo lo que se ve, 109.

El total cambia cada vez que ocultas o muestras una fila.

## Ejercicio

Anotas los kilómetros de cada día. El miércoles hiciste una mudanza y ocultaste su fila, la 4. ¿Qué escribes en B7 para el promedio de los días que se ven, y cuánto es? ¿Cuánto da `=AVERAGE(B2:B5)`?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Camioneta
  pestanas: [Semana]
hoja:
  datos:
    - ['día', 'km']
    - ['lunes', 30]
    - ['martes', 50]
    - ['miércoles', 90]
    - ['jueves', 40]
    - ['', '']
    - ['promedio', '']
  pestana: Semana
  mostrar: A1:B7
  seleccionar: B7
  ocultas: [4]
descripcion: La hoja Semana del archivo Camioneta con la fila 4 oculta. El lunes son 30 kilómetros; el martes, 50, y el jueves, 40. El miércoles, que no se ve, fueron 90. B7, la del promedio, está vacía.
```

### Solución

`=SUBTOTAL(101,B2:B5)`, que da 40: 120 ÷ 3. AVERAGE toma también los 90 del miércoles y da 52.5: 210 ÷ 4.

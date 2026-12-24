---
titulo: Mostrar valores como
orden: 50
busqueda: [show values as, porcentaje total, acumulado, diferencia]
ensena: mostrar-valores-como
terminos: ['% del total general', Mostrar valores como, Sin cálculo]
anticipa: [actualizar-tabla-dinamica]
requiere: [analisis-de-datos/excel/tablas-dinamicas/definicion, analisis-de-datos/excel/tablas-dinamicas/filas-columnas-y-filtros]
referencia: https://support.microsoft.com/es-es/Excel/show-different-calculations-in-pivottable-value-fields
---

## Qué aprenderás

A ver los números de una tabla dinámica como parte del total, en porcentaje.

## Para qué sirve

De las ventas completadas, 800 son por internet y 400 en la tienda. Quieres decir en una reunión qué parte del total es cada una. Con un porcentaje se entiende enseguida, y no quieres calcularlo a mano cada vez.

## Idea intuitiva

Una pizza tiene 8 porciones. Ana come 6 y Luis, 2. Puedes decir «6 porciones» o «el 75 % de la pizza». Es la misma cantidad contada de otra forma.

Un porcentaje dice cuánto sería si el total fuera 100. Para calcularlo, divide la parte entre el total y multiplica por 100: 6 ÷ 8 × 100 = 75.

```datos
tablas:
  - nombre: pizza de 8 porciones
    columnas: [persona, porciones, parte]
    filas: [[Ana, 6, 75 %], [Luis, 2, 25 %], [total, 8, 100 %]]
descripcion: Ana come 6 de las 8 porciones, el 75 %. Luis come 2, el 25 %. El total son 8 porciones, el 100 %.
```

## Definición precisa

Mostrar valores como (Show Values As) cambia la forma de enseñar los números de una tabla dinámica después de sumarlos, contarlos o promediarlos. La opción % del total general (% of Grand Total) divide cada número entre el total general y lo muestra en porcentaje.

La misma lista tiene otras formas de comparar. Por ejemplo, Total en (Running Total In) suma cada fila a las anteriores: 10, 20 y 5 se ven como 10, 30 y 35.

## Ejemplo [1] · Participación por canal

1. Haz clic en la pestaña Resumen, la hoja de la ficha «Tablas dinámicas», y luego en A4. Debe tener status (estado) en Filas, Suma de amount (importe) en Valores y ningún filtro. Si no la tienes, créala como en esa ficha.
2. En las áreas del panel, arrastra status desde Filas hasta Filtros (Filters). En B1, pulsa el botón ▾, elige completed (completados) y pulsa el botón de aceptar (OK).
3. En la lista de campos, marca channel (canal). Salen Online (por internet) con 800 y Store (en tienda) con 400.
4. Haz clic con el botón derecho en B4, donde está el 800. Elige Mostrar valores como y después % del total general:

```interfaz
app: excel-menu-contextual
resaltar: submenu
valores:
  celda: B4
  menu: [Copiar, Actualizar, Resumir valores por ▸, Mostrar valores como ▸]
  submenu: [Sin cálculo, '% del total general', '% del total de columnas', '% del total de filas', Total en…, Más opciones…]
elegir: {menu: Mostrar valores como ▸, submenu: '% del total general'}
descripcion: El menú que sale al hacer clic derecho en B4, con algunas de sus opciones. Está elegida Mostrar valores como. Su segundo menú, resaltado, empieza por Sin cálculo y tiene elegida la opción % del total general.
```

La figura muestra solo algunas opciones; en tu menú hay más.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  pestanas: [Resumen, Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - [status, completed]
    - ['', '']
    - [Etiquetas de fila, Suma de amount]
    - [Online, 66.67%]
    - [Store, 33.33%]
    - [Total general, 100.00%]
  pestana: Resumen
  mostrar: A1:B6
  seleccionar: B4
  lista: B1
  dinamica: A3:B6
descripcion: La tabla dinámica con el filtro completed. Online tiene 66.67%, Store 33.33% y el total general 100.00%. El encabezado sigue diciendo Suma de amount.
```

Las ventas completadas suman 1200. Online es 800 ÷ 1200 × 100 = 66.67 y Store, 400 ÷ 1200 × 100 = 33.33. Las dos partes juntas dan 100.

El encabezado no cambia: por debajo sigue estando la misma suma, solo que ahora ves su parte del total.

## Comprueba

En B1 cambias el filtro a pending (pendientes). Solo hay un pedido pendiente, de Store y con importe 300. ¿Qué filas y qué porcentajes verás?

### Respuesta

Una fila, Store, con 100.00%, y el total general, también con 100.00%. Ese pedido es todo lo pendiente. El porcentaje se calcula sobre lo que deja pasar el filtro, no sobre todos los pedidos.

## Error frecuente

Comparar porcentajes de dos totales distintos. Store es el 100 % de lo pendiente y solo el 33.33 % de lo completado. Pero lo primero son 300 y lo segundo, 400. Un porcentaje más grande no significa más dinero. Antes de comparar, mira de qué total sale cada uno.

## Para recordar

Al contar un porcentaje, di siempre de qué: «el 67 % de las ventas completadas».

Para ver a la vez el dinero y el porcentaje, arrastra amount otra vez a Valores y cambia solo una de las dos columnas.

## Ejercicio

Quieres saber qué parte del importe de todos los pedidos es cada estado: cancelled (cancelados) 600, completed 1200 y pending 300.

1. Quita el filtro: abre la lista de B1, elige la primera opción, (Todas) (All), y pulsa el botón de aceptar (OK).
2. Quita la marca de channel.
3. Coloca el campo que hace falta en Filas.

¿Qué campo es? ¿Qué porcentajes saldrán?

Al acabar, vuelve a ver las sumas: haz clic derecho en B4 y elige Mostrar valores como y Sin cálculo (No Calculation).

### Solución

Es status: arrástralo desde Filtros hasta Filas. El total general es 600 + 1200 + 300 = 2100.

- cancelled: 600 ÷ 2100 × 100 = 28.57 %.
- completed: 1200 ÷ 2100 × 100 = 57.14 %.
- pending: 300 ÷ 2100 × 100 = 14.29 %.

Las tres partes juntas dan 100 %.

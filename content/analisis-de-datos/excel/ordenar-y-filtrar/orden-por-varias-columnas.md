---
titulo: Orden por varias columnas
orden: 30
ensena: orden-por-varias-columnas
terminos: [Agregar nivel, Luego por]
requiere: [analisis-de-datos/excel/libro-hojas-y-celdas/gestion-de-hojas, analisis-de-datos/excel/ordenar-y-filtrar/orden-ascendente-y-descendente]
referencia: https://support.microsoft.com/es-es/office/ordenar-datos-en-un-rango-o-tabla-62d0b95d-2a90-4610-a6ae-2e545c4a4654
busqueda: [custom sort, múltiples columnas]
---

## Qué aprenderás

A ordenar por una columna y a decidir, con otra, qué fila va antes cuando hay un empate.

## Para qué sirve

Quieres los pedidos más recientes arriba. El 5 de febrero, que en la hoja se ve como 2026-02-05, hay dos: el 105 y el 106. Para esos dos, prefieres que vaya antes el número más bajo.

## Idea intuitiva

Una lista de clase va por apellido. Cuando dos personas comparten apellido, decide el nombre.

```datos
tablas:
  - nombre: sin ordenar
    columnas: [apellido, nombre]
    filas: [[Ruiz, Eva], [Díaz, Luis], [Díaz, Ana]]
  - nombre: por apellido y luego por nombre
    columnas: [apellido, nombre]
    filas: [[Díaz, Ana], [Díaz, Luis], [Ruiz, Eva]]
    resaltar: {filas: [1, 2]}
descripcion: Tres personas. Al ordenar por apellido y luego por nombre, las dos de apellido Díaz van antes que Ruiz. Entre ellas, resaltadas, Ana va antes que Luis.
```

## Definición precisa

En el cuadro **Ordenar** (Sort), cada columna por la que ordenas es un nivel y ocupa una línea. Agregar nivel (Add Level) añade otra. Según la ayuda de Excel, los niveles de arriba se aplican antes que los de abajo: el segundo solo decide entre filas que empatan en el primero.

## Ejemplo [1] · Ordenar por fecha y número de pedido

1. En SalesCopy, haz clic en una celda de los datos, como A2.
2. En la pestaña Datos (Data), pulsa Ordenar (Sort), el botón que solo dice eso. Se abre un cuadro con el mismo nombre.
3. Comprueba que la casilla Mis datos tienen encabezados (My data has headers) está marcada. Así la fila 1 no se mueve y podrás elegir las columnas por su nombre.
4. La primera línea empieza por Ordenar por (Sort by) y tiene tres listas. En la primera elige la columna, order_date. En la segunda deja Valores de celda (Cell Values), para que Excel compare lo que guardan las celdas. En la tercera elige De más recientes a más antiguos (Newest to Oldest).
5. Pulsa Agregar nivel. Aparece otra línea, Luego por (Then by), con las mismas tres listas. Elige order_id y De menor a mayor (Smallest to Largest).

```interfaz
app: excel-ordenar
resaltar: [primer-nivel, segundo-nivel]
valores:
  primer-nivel: [order_date, Valores de celda, De más recientes a más antiguos]
  segundo-nivel: [order_id, Valores de celda, De menor a mayor]
  botones: [Aceptar, Cancelar]
elegir: {botones: Aceptar}
descripcion: El cuadro Ordenar con dos niveles resaltados. En el primero, Ordenar por order_date, de más recientes a más antiguos. En el segundo, Luego por order_id, de menor a mayor. La casilla Mis datos tienen encabezados está marcada y el botón Aceptar, elegido.
```

6. Pulsa Aceptar (OK).

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '108'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - [order_id, order_date]
    - ['108', '2026-02-15']
    - ['107', '2026-02-10']
    - ['105', '2026-02-05']
    - ['106', '2026-02-05']
    - ['104', '2026-02-02']
    - ['103', '2026-01-20']
    - ['102', '2026-01-10']
    - ['101', '2026-01-05']
  pestana: SalesCopy
  mostrar: A1:B9
  seleccionar: A2
descripcion: Excel en la hoja SalesCopy después de ordenar. De arriba abajo están los pedidos 108, 107, 105, 106, 104, 103, 102 y 101. Los de las filas 4 y 5, 105 y 106, tienen la misma fecha, 2026-02-05.
```

El pedido más reciente, el 108, queda primero. El 105 y el 106 empatan en la fecha y ahí actúa el segundo nivel: el 105 va antes. Las demás fechas no se repiten, así que order_id no cambia nada en ellas.

**Deja SalesCopy como estaba.** Haz clic en A2 y pulsa Ordenar de menor a mayor.

## Comprueba

Repites los pasos, pero en el segundo nivel eliges De mayor a menor. Compara con el resultado de arriba: ¿cambia de fila el pedido 108? ¿Y el 105?

### Respuesta

El 108 sigue en la fila 2: ningún otro pedido tiene su fecha. El 105 baja una fila y queda debajo del 106.

## Error frecuente

Poner primero order_id y después order_date. Como ningún número de pedido se repite, nunca hay empate y la fecha no llega a decidir: los pedidos quedan del 101 al 108. Haz clic en la línea de order_date y pulsa la flecha que apunta hacia arriba, en la misma barra que Agregar nivel.

## Para recordar

Piensa primero qué columna manda y después cuál resuelve los empates.

Arriba conviene una columna con valores repetidos: son los que dejan trabajo a la siguiente.

## Ejercicio

En SalesCopy quieres juntos los pedidos de cada cliente, C2 antes que C3, y dentro de cada cliente el importe más alto primero. ¿Qué dos niveles eliges y en qué orden quedan estos cuatro pedidos?

```datos
tablas:
  - nombre: cuatro pedidos
    fuente: excel-ventas@1/Sales
    columnas: [order_id, customer_id, amount]
    filas: [['102', C2, '300'], ['104', C3, '300'], ['105', C2, '100'], ['108', C3, '100']]
descripcion: Cuatro pedidos. El 102 es del cliente C2, de 300; el 104, de C3, de 300; el 105, de C2, de 100; y el 108, de C3, de 100.
```

### Solución

Primer nivel, customer_id de A a Z: la letra es la misma, así que decide la cifra. Segundo nivel, amount de mayor a menor. Quedan 102, 105, 104 y 108: primero los dos de C2, con el de 300 delante, y después los dos de C3, también con el de 300 delante.

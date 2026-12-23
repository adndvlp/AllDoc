---
titulo: Top N y filtro avanzado
orden: 50
ensena: top-n-y-filtro-avanzado
terminos: [Diez mejores, Filtro avanzado, rango de criterios, registros únicos]
referencia: https://support.microsoft.com/es-es/office/filtrar-con-criterios-avanzados-4c9222fe-8529-4cd7-a898-3f16abdff32b
busqueda: [top 10, advanced filter]
---

## Qué aprenderás

A ver los importes más altos sin saber su cifra y a copiar una lista sin repetidos.

## Para qué sirve

A veces no buscas «200 o más», sino los importes más altos, sean los que sean. Otras veces quieres copiar los países de una lista, cada uno una sola vez. Con las casillas del menú tendrías que mirar antes todos los importes, y los países solo los verías dentro del menú.

## Idea intuitiva

Piensa en un concurso con dos premios. La segunda persona y las dos siguientes tienen los mismos puntos. Dejar fuera a dos sería injusto, así que se premia a las cuatro. Si pides los dos importes más altos, pasa igual:

```datos
tablas:
  - nombre: los importes más altos de Sales
    columnas: [puesto, order_id, amount]
    filas: [['1', '103', '600'], ['2', '102', '300'], ['3', '104', '300'], ['4', '107', '300'], ['5', '101', '200']]
    resaltar: {filas: [1, 2, 3, 4]}
descripcion: Cinco pedidos numerados de mayor a menor importe. En el puesto 1, el 103, de 600; en los puestos 2, 3 y 4, el 102, el 104 y el 107, de 300; en el 5, el 101, de 200. Los cuatro primeros, resaltados, entran al pedir dos, porque el tercero y el cuarto empatan con el segundo.
```

## Definición precisa

**Top N** significa «los N primeros», y N es la cantidad que pides. En Excel es el filtro **Diez mejores** (Top 10), que muestra los valores más altos o los más bajos de una columna. El 10 se puede cambiar. Excel cuenta las filas de una en una, también las que empatan, hasta llegar a la cantidad pedida. Muestra esas filas y todas las que tengan el mismo valor que la última.

El **Filtro avanzado** (Advanced Filter) lee las condiciones en celdas de la hoja, llamadas rango de criterios. Arriba va el encabezado de la columna y debajo, lo que buscas; `>=300` pide 300 o más. Según la ayuda de Excel, si los criterios van en la misma fila se exigen todos; en filas distintas, basta uno.

```datos
tablas:
  - nombre: misma fila · se exigen los dos
    columnas: [channel, amount]
    filas: [[Store, '>=300']]
  - nombre: filas distintas · basta uno
    columnas: [channel, amount]
    filas: [[Store, ''], ['', '>=300']]
descripcion: Dos rangos de criterios con los encabezados channel y amount. En el primero, Store y >=300 comparten fila, así que se exigen los dos. En el segundo, Store está en una fila y >=300 en la siguiente, así que basta uno.
```

En Sales, el primero deja ver los pedidos 102 y 107, de tienda (Store) y de 300. El segundo añade el 105, también de tienda, y el 103 y el 104, que llegan a 300.

También puede copiar el resultado a otro lugar y dejar solo registros únicos (Unique records only). Un registro es una fila de la lista, así que cada fila repetida se copia una vez.

## Ejemplo [1] · Ver los importes más altos

1. En Sales, pulsa el botón ▾ de I1, amount. Elige Filtros de número y luego Diez mejores (Top 10).
2. En el cuadro que se abre, deja superiores (Top) y elementos (Items). Borra el 10 y escribe 2.

```interfaz
app: excel-diez-mejores
resaltar: mostrar
valores:
  mostrar: [superiores, '2', elementos]
  botones: [Aceptar, Cancelar]
elegir: {botones: Aceptar}
descripcion: El cuadro Autofiltro de las diez mejores. La línea Mostrar, resaltada, dice superiores, 2 y elementos. El botón Aceptar está elegido.
```

3. Pulsa Aceptar (OK).

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: amount
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - [channel, amount]
    - [Online, '$200.00']
    - [Store, '300']
    - [Online, '600']
    - [Online, '300']
    - [Store, '100']
    - [Online, '200']
    - [Store, '300']
    - [Online, '100']
  desde: H1
  pestana: Sales
  mostrar: H1:I9
  seleccionar: I1
  tabla: A1:I9
  ocultas: [2, 6, 7, 9]
  filtro: I1
descripcion: Excel en la hoja Sales con un embudo en amount. Solo se ven las filas 3, 4, 5 y 8, con importes de 300, 600, 300 y 300.
```

Se ven las filas 3, 4, 5 y 8: los pedidos 102, 103, 104 y 107. Son cuatro y no dos, porque el segundo importe es 300 y lo tienen tres pedidos. Además, el filtro no ordena: el 103, de 600, sigue en su fila.

**Quita ahora el filtro.** En la pestaña Datos (Data) de la cinta, pulsa Borrar (Clear).

## Ejemplo [2] · Copiar una lista sin repetidos

1. Ve a Scratch, la hoja de práctica. En el cuadro de nombres, a la izquierda de la barra de fórmulas, escribe A1431 y pulsa Entrar: llegas a una zona libre. Escribe ahí country (país) y, en las cuatro celdas de debajo, Mexico, Mexico, Spain y Mexico.
2. Haz clic en A1431 y, en la pestaña Datos, pulsa Avanzadas (Advanced), junto al botón Filtrar.

```interfaz
app: excel-menu
resaltar: boton
valores:
  cinta: [Archivo, Inicio, Insertar, Fórmulas, Datos]
  boton: Avanzadas
elegir: {cinta: Datos}
descripcion: La pestaña Datos está elegida en la cinta. Debajo está el botón Avanzadas, resaltado.
```

3. Se abre el cuadro Filtro avanzado con el rango de la lista ya puesto. Elige Copiar a otro lugar (Copy to another location). Deja vacío Rango de criterios: ahí se indican las celdas con las condiciones, y esta vez no pones ninguna.
4. En Copiar a (Copy to) escribe C1431 y marca Solo registros únicos. Pulsa Aceptar.

```interfaz
app: excel-filtro-avanzado
resaltar: [accion, copiar-a, registros-unicos]
valores:
  accion: [○ Filtrar la lista sin moverla a otro lugar, ◉ Copiar a otro lugar]
  rango-de-la-lista: $A$1431:$A$1435
  copiar-a: C1431
  registros-unicos: ☑ Solo registros únicos
  botones: [Aceptar, Cancelar]
elegir: {botones: Aceptar}
descripcion: El cuadro Filtro avanzado. Está marcada la acción Copiar a otro lugar. El rango de la lista es $A$1431:$A$1435, el rango de criterios está vacío y Copiar a dice C1431. La casilla Solo registros únicos está marcada y el botón Aceptar, elegido.
```

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: country
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - [country, '', country]
    - [Mexico, '', Mexico]
    - [Mexico, '', Spain]
    - [Spain, '', '']
    - [Mexico, '', '']
  desde: A1431
  pestana: Scratch
  mostrar: A1431:C1435
  seleccionar: A1431
descripcion: Excel en la hoja Scratch. En la columna A sigue la lista original, country, Mexico, Mexico, Spain y Mexico. En la columna C, desde C1431, está la copia, country, Mexico y Spain.
```

En C1431 aparece el encabezado y, debajo, Mexico y Spain, una vez cada uno. La lista de la columna A no cambia.

## Comprueba

En amount pides los 5 elementos superiores. Los importes, de mayor a menor, son 600, 300, 300, 300, 200, 200, 100 y 100. ¿Cuántos pedidos se ven?

### Respuesta

Se ven seis. El quinto importe es 200 y hay dos pedidos con esa cifra, así que entran los dos.

## Error frecuente

Seleccionar solo los países, A1432:A1435, antes de pulsar Avanzadas. Excel toma la primera celda, Mexico, como encabezado. La copia empieza con ese Mexico y debajo vuelve a salir Mexico, seguido de Spain. Incluye siempre la celda del encabezado.

## Nota

El cuadro Filtro avanzado cambia según la versión de Excel, y algunas no lo tienen. Si la tuya avisa de que no sabe qué fila tiene los encabezados, pulsa Aceptar: usará la primera.

Si tienes UNIQUE (UNICOS), esa función da los mismos países, sin el encabezado, con una fórmula que se actualiza sola.

## Para recordar

Pedir dos no garantiza ver dos: quien empata con el último también entra.

La copia sin repetidos es una foto: si la lista cambia, hay que repetir los pasos.

## Ejercicio

Quieres ver los pedidos cancelados (cancelled) o pendientes (pending) de Sales con el filtro avanzado. ¿Qué escribes en el rango de criterios y qué pedidos quedan?

```datos
tablas:
  - nombre: estados de Sales
    fuente: excel-ventas@1/Sales
    columnas: [order_id, status]
    filas: [['101', completed], ['102', completed], ['103', cancelled], ['104', completed], ['105', completed], ['106', completed], ['107', pending], ['108', completed]]
descripcion: El estado de los ocho pedidos. El 103 está cancelled, el 107 está pending y los otros seis están completed.
```

### Solución

Arriba escribes status, el encabezado de la columna. Debajo, cancelled y pending, cada uno en su fila, porque basta con que el pedido cumpla uno:

```datos
tablas:
  - nombre: rango de criterios
    columnas: [status]
    filas: [[cancelled], [pending]]
descripcion: Un rango de criterios con el encabezado status y, debajo, cancelled y pending en dos filas distintas.
```

Quedan el 103, cancelado, y el 107, pendiente. En la misma fila no podrían ir: un pedido no tiene dos estados a la vez.

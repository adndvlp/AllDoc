---
titulo: DIVIDE
orden: 70
busqueda: [divide, ratio, cero, dividir entre cero en DAX, ticket promedio en DAX]
ensena: divide
terminos: [DIVIDE]
requiere: [analisis-de-datos/excel/dax-en-excel/calculate, analisis-de-datos/excel/dax-en-excel/countrows, analisis-de-datos/excel/metricas-de-negocio/volumen-y-ticket-promedio]
referencia: https://learn.microsoft.com/es-es/dax/divide-function-dax
---

## Qué aprenderás

A dividir dos medidas sin que aparezca un error cuando no hay entre qué dividir.

## Para qué sirve

Quieres el ticket promedio de los pedidos completados, y también cuántos pedidos recibes por cada uno que se completa. Son dos divisiones entre los pedidos completados. Con la barra `/` van bien mientras todos los grupos tengan alguno. El día que un grupo tenga pedidos y ninguno completado, habrá que dividir un número entre nada, y el resumen mostrará un error.

## Idea intuitiva

DIVIDE divide, y si no se puede, deja la casilla vacía.

Repartes galletas entre niños. Si no hay ningún niño, «¿cuántas tocan a cada uno?» no tiene respuesta. Lo razonable es no escribir nada.

```datos
tablas:
  - nombre: 'reparto'
    columnas: ['galletas', 'niños', 'cada uno']
    filas: [[12, 4, 3], [12, 6, 2], [12, 0, null]]
    resaltar: {filas: [3]}
descripcion: 12 galletas entre 4 niños, 3. Entre 6, 2. Entre 0, la casilla queda vacía. La última fila está resaltada.
```

## Definición precisa

**DIVIDE** divide el primer argumento entre el segundo:

```dax
DIVIDE(arriba, abajo)
DIVIDE(arriba, abajo, otro valor)
```

- Si lo de abajo es 0 o está vacío, el resultado queda vacío.
- El tercer argumento es opcional. Es el número que quieres ver en ese caso, en lugar del vacío.

Con la barra `/`, dividir un número entre cero o entre un vacío da un error en la tabla dinámica.

## Ejemplo [1] · Ticket completado

1. En modelo.xlsx, crea estas dos medidas en la tabla tSales (ventas), como en la ficha «Medida de DAX». En la segunda, elige la categoría Número con 2 decimales:

```dax
Pedidos completos := CALCULATE([Pedidos], tSales[status] = "completed")
Ticket := DIVIDE([Ventas], [Pedidos completos])
```

- La primera medida cuenta los pedidos cuyo estado (status) es completado (completed).
- La segunda, Ticket, divide lo vendido entre esos pedidos. Las dos partes cuentan los mismos pedidos: por eso no vale dividir entre la medida Pedidos, que incluye también los cancelados y los pendientes.

2. Crea otra tabla dinámica del modelo en una hoja nueva, como en la ficha «Contexto de filtro», y llama Tickets a la hoja.
3. En el panel, marca product_name (nombre del producto), de tProducts. En tSales, marca las medidas Ventas, Pedidos completos y Ticket.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: modelo.xlsx - Excel
  barra-de-formulas: '133.333333333333'
  pestanas: ['Tickets', 'Canales', 'Países', 'Sales', 'Calendar', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['Etiquetas de fila', 'Ventas', 'Pedidos completos', 'Ticket']
    - ['Cable', '400', '3', '133.33']
    - ['Monitor', '300', '1', '300.00']
    - ['Mouse', '500', '2', '250.00']
    - ['Total general', '1200', '6', '200.00']
  desde: A3
  pestana: Tickets
  mostrar: A3:D7
  seleccionar: D4
  dinamica: A3:D7
descripcion: La hoja Tickets. Cable, 400, 3 pedidos completados y ticket 133.33. Monitor, 300, 1 y 300.00. Mouse, 500, 2 y 250.00. Total general, 1200, 6 y 200.00.
```

- Cable vende 400 en 3 pedidos: 133.33 por pedido.
- Monitor solo tiene un pedido completado, de 300. Ese es su ticket.
- El total divide 1200 entre 6. No es el promedio de los tres tickets de encima.

Aquí la barra `/` habría dado lo mismo, porque los tres productos tienen pedidos completados. La diferencia se ve cuando un grupo no tiene ninguno.

Guarda el libro.

## Comprueba

¿Cuántos pedidos hacen falta para completar uno? Es [Pedidos] entre [Pedidos completos]. Escríbelo con DIVIDE y di qué da en cada país:

```datos
tablas:
  - nombre: 'por país'
    columnas: ['país', 'Pedidos', 'completos']
    filas: [['Mexico', 5, 4], ['Spain', 2, 2], ['(en blanco)', 1, null]]
descripcion: Mexico, 5 pedidos y 4 completados. Spain, 2 y 2. En blanco, 1 pedido y ninguno completado.
```

### Respuesta

```dax
Pedidos por completado := DIVIDE([Pedidos], [Pedidos completos])
```

Mexico, 1.25: 5 entre 4. Spain, 1. En (en blanco) la celda queda vacía, porque no hay ningún pedido completado entre el que dividir.

## Error frecuente

Escribir esa cuenta con la barra. Así sale con el nombre de los clientes (name, de tCustomers) en Filas:

```dax
Pedidos por completado := [Pedidos] / [Pedidos completos]
```

```datos
tablas:
  - nombre: 'la misma cuenta'
    columnas: ['cliente', 'con /', 'con DIVIDE']
    filas: [['Ana', '1.50', '1.50'], ['Leo', '#NUM!', null], ['Luis', '1.00', '1.00'], ['Marta', '1.00', '1.00']]
    resaltar: {columnas: ['con /']}
descripcion: 'Con la barra, Ana da 1.50, Leo el error #NUM!, Luis 1.00 y Marta 1.00. Con DIVIDE, los mismos números y, en Leo, una celda vacía. La columna con barra está resaltada.'
```

`#NUM!` (`#¡NUM!` en español) es el aviso de un número que no se puede calcular. Leo tiene un pedido y ninguno completado. El error aparece solo en grupos así, y puedes entregar el resumen sin haberlo visto. Cambia la barra por DIVIDE.

## Nota

El tercer argumento tienta a escribir 0. Piénsalo antes: un ticket de 0 dice que se vendió gratis, y una celda vacía dice que no se vendió.

## Para recordar

Antes de dividir dos medidas, imagina un grupo que tenga lo de arriba y nada abajo.

## Ejercicio

Un servicio de reparto tiene estas dos medidas por ciudad:

```datos
tablas:
  - nombre: 'por ciudad'
    columnas: ['ciudad', 'Kilos', 'Viajes']
    filas: [['Lima', 90, 6], ['Quito', 40, 5], ['Bogotá', 12, null]]
descripcion: Lima, 90 kilos y 6 viajes. Quito, 40 kilos y 5 viajes. Bogotá, 12 kilos y ningún viaje todavía.
```

```datos
tablas:
  - nombre: 'la medida que quieres'
    columnas: ['nombre', 'qué da']
    filas: [['Kilos por viaje', 'la carga media']]
descripcion: La medida se llama Kilos por viaje y da la carga media.
```

1. Escribe la medida de manera que nunca dé un error.
2. ¿Qué da en cada ciudad?
3. ¿Qué da en el total? Los kilos de Bogotá también cuentan.
4. ¿Qué cambia si añades 0 como tercer argumento?

### Solución

1. `Kilos por viaje := DIVIDE([Kilos], [Viajes])`
2. Lima, 15. Quito, 8. Bogotá queda vacía.
3. 12.91: 142 kilos entre 11 viajes.
4. Solo cambia Bogotá, que pasa a mostrar 0. Parecería que sus viajes van sin carga, y lo que pasa es que aún no hay viajes.

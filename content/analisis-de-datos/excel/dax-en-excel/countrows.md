---
titulo: COUNTROWS
orden: 45
busqueda: [count rows, contar filas, contar pedidos en DAX, número de filas]
ensena: countrows
terminos: [COUNTROWS]
requiere: [analisis-de-datos/excel/dax-en-excel/medidas-y-contexto-de-filtro]
referencia: https://learn.microsoft.com/es-es/dax/countrows-function-dax
---

## Qué aprenderás

A contar cuántas filas de una tabla corresponden a cada grupo del resumen.

## Para qué sirve

Online vende el doble que la tienda. ¿Porque recibe más pedidos o porque son más grandes? Te falta saber cuántos pedidos tiene cada canal. Más adelante querrás usar ese número en otras cuentas, así que lo necesitas como medida.

## Idea intuitiva

COUNTROWS cuenta filas, sin mirar lo que hay escrito en ellas.

Para saber cuánta gente hay en una cola, cuentas cabezas. No necesitas los nombres.

```datos
tablas:
  - nombre: 'la cola'
    columnas: ['puesto', 'quién']
    filas: [[1, 'Rosa'], [2, '?'], [3, 'Iván'], [4, '?']]
  - nombre: '¿cuántos son?'
    columnas: ['respuesta']
    filas: [[4]]
descripcion: Una cola con cuatro puestos. Rosa, alguien sin nombre, Iván y otra persona sin nombre. Son 4.
```

## Definición precisa

**COUNTROWS** da el número de filas de una tabla. Su argumento es la tabla, no una columna:

```dax
COUNTROWS(tabla)
```

- Cuenta solo las filas que deja el contexto de filtro.
- Le da igual si hay celdas vacías en esas filas.
- Si no queda ninguna fila, no da 0: la celda del resumen se queda vacía.

En tSales hay una fila por pedido. Por eso contar filas es contar pedidos.

## Ejemplo [1] · Contar los pedidos de cada canal

1. En modelo.xlsx, crea esta medida en la tabla tSales (ventas), como en la ficha «Medida de DAX»:

```dax
Pedidos := COUNTROWS(tSales)
```

2. En la hoja Canales, haz clic en la tabla dinámica. En el panel deja marcadas channel (canal), Importe total y Pedidos:

```interfaz
app: excel-campos-de-tabla-dinamica
resaltar: [filas, valores]
valores:
  pestanas-del-panel: ['Activo', 'Todos']
  campos: ['▸ tCalendar', '▸ tCustomers', '▸ tProducts', '▾ tSales', '☑ channel', '☑ fx Importe total', '☐ fx Importe calculado', '☑ fx Pedidos']
  filas: 'channel'
  valores: ['Importe total', 'Pedidos']
elegir: {pestanas-del-panel: 'Todos'}
descripcion: El panel Campos de tabla dinámica. En tSales están marcados channel, Importe total y Pedidos. Importe calculado no está marcada. Abajo, Filas tiene channel y Valores, Importe total y Pedidos.
```

La figura muestra solo una parte de tSales.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: modelo.xlsx - Excel
  barra-de-formulas: '5'
  pestanas: ['Canales', 'Países', 'Sales', 'Calendar', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['Etiquetas de fila', 'Importe total', 'Pedidos']
    - ['Online', '1400', '5']
    - ['Store', '700', '3']
    - ['Total general', '2100', '8']
  desde: A3
  pestana: Canales
  mostrar: A3:C6
  seleccionar: C4
  dinamica: A3:C6
descripcion: La hoja Canales. Online, 1400 y 5 pedidos. Store, 700 y 3. Total general, 2100 y 8.
```

Online recibe más pedidos, 5 contra 3. También son algo más grandes: 1400 entre 5 son 280 por pedido, y 700 entre 3 son 233.33.

Cuentan todos los pedidos, con cualquier estado: completados, cancelados y pendientes.

Guarda el libro.

## Comprueba

Imagina, sin tocar la hoja, que en Filas cambias channel por status (estado). ¿Qué da Pedidos en cada estado y en el total?

```datos
tablas:
  - nombre: 'estado de cada pedido'
    columnas: ['order_id', 'status']
    filas: [[101, 'completed'], [102, 'completed'], [103, 'cancelled'], [104, 'completed'], [105, 'completed'], [106, 'completed'], [107, 'pending'], [108, 'completed']]
descripcion: El estado de los ocho pedidos. 101, completed. 102, completed. 103, cancelled. 104, completed. 105, completed. 106, completed. 107, pending. 108, completed.
```

### Respuesta

cancelled, 1. completed, 6. pending, 1. El total sigue siendo 8: son las mismas filas, repartidas de otra manera.

## Error frecuente

Contar las filas de una tabla a la que el filtro no llega. Quieres los clientes de cada canal y escribes:

```dax
Número de clientes := COUNTROWS(tCustomers)
```

```datos
tablas:
  - nombre: 'por canal'
    columnas: ['canal', 'Número de clientes']
    filas: [['Online', 5], ['Store', 5], ['total', 5]]
    resaltar: {columnas: [Número de clientes]}
descripcion: La medida da 5 en Online, 5 en Store y 5 en el total. La columna está resaltada.
```

Sale 5 en todas las filas. El canal está en tSales, el lado «varios». Los filtros van del lado «uno» al lado «varios», no al revés, así que ninguno llega a tCustomers y cuenta siempre a los cinco clientes. Lo que quieres contar está en tSales; la ficha siguiente te enseña cómo.

## Para recordar

Pregúntate qué es una fila de esa tabla. Eso es lo que vas a contar.

## Ejercicio

Un hotel tiene en su modelo la tabla tReservas:

```datos
tablas:
  - nombre: 'tReservas'
    columnas: ['reserva', 'planta', 'desayuno']
    filas: [[1, 'baja', 'sí'], [2, 'alta', null], [3, 'alta', 'no'], [4, 'baja', 'sí'], [5, 'alta', 'sí']]
descripcion: Cinco reservas. La 1, planta baja, con desayuno. La 2, planta alta, sin dato de desayuno. La 3, alta, sin desayuno. La 4, baja, con desayuno. La 5, alta, con desayuno.
```

```datos
tablas:
  - nombre: 'la medida que quieres'
    columnas: ['nombre', 'qué da']
    filas: [['Reservas', 'cuántas reservas hay']]
descripcion: La medida se llama Reservas y da cuántas reservas hay.
```

1. Escribe la medida.
2. Pones planta en Filas. ¿Qué sale en cada una y en el total?
3. A la reserva 2 le falta un dato. ¿Cuenta?
4. El hotel abre una planta más, la media, y todavía no tiene reservas. ¿Sale en el resumen?

### Solución

1. `Reservas := COUNTROWS(tReservas)`
2. alta, 3. baja, 2. Total, 5.
3. Sí. COUNTROWS cuenta la fila aunque tenga celdas vacías.
4. No. Ninguna reserva de tReservas nombra la planta media, así que no hay fila para ella. Tampoco verás un 0.

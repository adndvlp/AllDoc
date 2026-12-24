---
titulo: Contexto de filtro
orden: 30
busqueda: [measure, filter context, medidas y contexto de filtro, por qué cambia una medida]
ensena: contexto-de-filtro
terminos: [contexto de filtro, contextos de filtro]
requiere: [analisis-de-datos/excel/dax-en-excel/medida, analisis-de-datos/excel/tablas-dinamicas/filas-columnas-y-filtros, analisis-de-datos/excel/modelo-de-datos-y-power-pivot/claves-relaciones-y-cardinalidad]
referencia: https://support.microsoft.com/es-es/office/contexto-de-las-f%C3%B3rmulas-dax-2728fae0-8309-45b6-9d32-1d600440a7ad
---

## Qué aprenderás

A explicar por qué una medida con una sola fórmula da un número distinto en cada celda de la tabla dinámica.

## Para qué sirve

La fórmula de la medida Importe total no dice nada de países: suma una columna y ya está. Sin embargo, dio 1400 en un país, 400 en otro y 2100 en el total.

Si sabes qué filas cuenta cada celda, puedes comprobar cualquier número del resumen.

## Idea intuitiva

El contexto de filtro son las condiciones que deciden qué filas cuenta una medida en cada celda del resumen.

En una fiesta preguntas «¿cuántos son?». En la cocina contestan 3 y en el jardín, 8. La pregunta es siempre la misma. Lo que cambia es dónde la haces, y ese sitio decide a quién se cuenta.

```datos
tablas:
  - nombre: '¿cuántos son?'
    columnas: ['dónde', 'respuesta']
    filas: [['cocina', 3], ['jardín', 8], ['toda la casa', 11]]
descripcion: La misma pregunta en tres sitios. En la cocina, 3. En el jardín, 8. En toda la casa, 11.
```

## Definición precisa

El **contexto de filtro** (filter context) es el conjunto de filtros que decide qué filas del modelo entran en una cuenta. Primero se apartan las filas que no cumplen. Después se calcula la medida con las que quedan. Si no queda ninguna, la celda sale vacía.

En una tabla dinámica, los filtros salen de:

- el rótulo de la fila en la que está la celda;
- el rótulo de su columna, si hay algún campo en Columnas;
- los campos del área Filtros y las segmentaciones de datos.

La última fila, la del total general, no tiene el filtro de ningún rótulo de fila, así que cuenta los pedidos de todos. Los demás filtros, si los hay, siguen puestos.

Los filtros siguen las relaciones del lado «uno» al lado «varios». Por eso el país, que está en tCustomers, aparta pedidos de tSales.

## Ejemplo [1] · Mostrar el importe total por canal

El canal es por dónde se hizo el pedido: Online, por internet, o Store, en la tienda.

1. Ve a la hoja Países de modelo.xlsx y haz clic en una celda vacía, fuera de la tabla dinámica. En la pestaña Insertar (Insert), pulsa la flecha de Tabla dinámica y elige Del modelo de datos (From Data Model). Elige que vaya a una hoja nueva y confirma (Aceptar, OK).
2. Haz doble clic en la pestaña de la hoja nueva, escribe Canales y pulsa Entrar.
3. En el panel, abre tSales, la tabla de ventas. Marca channel (canal) y la medida Importe total:

```interfaz
app: excel-campos-de-tabla-dinamica
resaltar: [filas, valores]
valores:
  pestanas-del-panel: ['Activo', 'Todos']
  campos: ['▸ tCalendar', '▸ tCustomers', '▸ tProducts', '▾ tSales', '☐ status', '☑ channel', '☑ fx Importe total']
  filas: 'channel'
  valores: 'Importe total'
elegir: {pestanas-del-panel: 'Todos'}
descripcion: El panel Campos de tabla dinámica. En tSales están marcados channel y la medida Importe total. Abajo, Filas tiene channel y Valores tiene Importe total.
```

La figura muestra solo una parte de tSales.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: modelo.xlsx - Excel
  barra-de-formulas: '1400'
  pestanas: ['Canales', 'Países', 'Sales', 'Calendar', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['Etiquetas de fila', 'Importe total']
    - ['Online', '1400']
    - ['Store', '700']
    - ['Total general', '2100']
  desde: A3
  pestana: Canales
  mostrar: A3:B6
  seleccionar: B4
  dinamica: A3:B6
descripcion: La hoja Canales. Online suma 1400 y Store, 700. El total general es 2100.
```

Estas son las filas que cuenta cada celda:

```datos
tablas:
  - nombre: 'celda Online'
    columnas: ['order_id', 'amount']
    filas: [[101, 200], [103, 600], [104, 300], [106, 200], [108, 100]]
  - nombre: 'celda Store'
    columnas: ['order_id', 'amount']
    filas: [[102, 300], [105, 100], [107, 300]]
descripcion: En la celda Online entran los pedidos 101 con 200, 103 con 600, 104 con 300, 106 con 200 y 108 con 100. En la celda Store entran 102 con 300, 105 con 100 y 107 con 300.
```

- En la celda de Online, el rótulo aparta los pedidos de la tienda. Quedan cinco, y SUM suma esos cinco: 1400.
- En la de Store quedan los otros tres: 700.
- En el total general no se aparta ninguno. SUM suma los ocho: 2100.

La medida no ha cambiado. Cambian las filas que le llegan.

Guarda el libro: las fichas siguientes usan la hoja Canales.

## Comprueba

Imagina, sin tocar la hoja, que arrastras status (estado) al área Columnas. Cada celda tendrá entonces dos filtros. ¿Qué sale en el cruce de Online con completed (completado)? ¿Y en el de Store con cancelled (cancelado)?

```datos
tablas:
  - nombre: 'los ocho pedidos'
    columnas: ['channel', 'status', 'amount']
    filas: [['Online', 'completed', 200], ['Store', 'completed', 300], ['Online', 'cancelled', 600], ['Online', 'completed', 300], ['Store', 'completed', 100], ['Online', 'completed', 200], ['Store', 'pending', 300], ['Online', 'completed', 100]]
descripcion: Los ocho pedidos en orden. Online completed 200. Store completed 300. Online cancelled 600. Online completed 300. Store completed 100. Online completed 200. Store pending 300. Online completed 100.
```

### Respuesta

En Online con completed, 800: 200 + 300 + 200 + 100. Solo entran los pedidos que cumplen las dos cosas.

En Store con cancelled no hay ningún pedido, y la celda queda vacía.

## Error frecuente

Filtrar la hoja de ventas (Sales) y esperar que cambie el resumen. El filtro de la hoja solo esconde filas ahí. El modelo conserva los ocho pedidos, y la medida Importe total sigue en 2100, aunque actualices.

Para dejar fuera unos pedidos, pon el filtro en la tabla dinámica: en el área Filtros o con una segmentación de datos.

## Para recordar

Ante un número raro, haz dos preguntas: ¿qué filtros tiene su celda? ¿Qué filas quedan?

## Ejercicio

Un gimnasio tiene en su modelo la tabla tClases y esta medida:

```dax
Asistentes := SUM(tClases[personas])
```

```datos
tablas:
  - nombre: 'tClases'
    columnas: ['clase', 'turno', 'personas']
    filas: [['yoga', 'mañana', 12], ['yoga', 'tarde', 8], ['baile', 'tarde', 20], ['baile', 'tarde', 15]]
descripcion: Cuatro clases. Yoga por la mañana, 12 personas. Yoga por la tarde, 8. Baile por la tarde, 20. Baile por la tarde, 15.
```

Pones clase en Filas y turno en Columnas.

1. ¿Qué filtros tiene la celda de yoga y tarde? ¿Qué número sale?
2. ¿Qué sale en la celda de baile y mañana?
3. ¿Qué filtros tiene la última celda de la fila de baile, la de la columna Total general? ¿Qué número sale?

### Solución

1. Dos: clase igual a yoga y turno igual a tarde. Queda una fila y sale 8.
2. Queda vacía, porque no hay baile por la mañana.
3. Uno solo: clase igual a baile. El turno ya no filtra. Sale 35, que es 20 + 15.

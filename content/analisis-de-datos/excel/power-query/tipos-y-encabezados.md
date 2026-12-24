---
titulo: Tipo de una columna
orden: 20
busqueda: [changed type, promote headers, data type, tipo cambiado, cambiar el tipo, número entero, fecha y hora]
ensena: tipo-de-una-columna
terminos: [tipo de una columna]
requiere: [analisis-de-datos/excel/power-query/pasos-aplicados, analisis-de-datos/excel/importacion-y-conexiones/deteccion-de-tipos]
referencia: https://support.microsoft.com/es-es/Excel/add-or-change-data-types-power-query
---

## Qué aprenderás

A elegir el tipo de cada columna y a ver qué le hace a los datos.

## Para qué sirve

En la hoja pedidos, las fechas salen con una hora que nadie apuntó: 05/01/2026 0:00. Podrías taparla con un formato en la hoja. En una consulta se arregla en su sitio, y queda arreglado para los pedidos que vengan.

## Idea intuitiva

En un formulario de papel, la casilla Fecha tiene hueco para el día, el mes y el año. No hay hueco para la hora, así que nadie la escribe. La casilla decide qué cabe en ella.

```datos
tablas:
  - nombre: 'el mismo dato en tres casillas'
    columnas: ['casilla', 'escribes', 'queda']
    filas: [['con decimales', '12.75', '12.75'], ['sin decimales', '12.75', '13'], ['fecha', '5 ene 14:30', '5 ene']]
    resaltar: {columnas: [queda]}
descripcion: En una casilla con decimales, 12.75 queda igual. En una sin decimales queda 13. En una casilla de fecha, el 5 de enero a las 14:30 queda como 5 de enero.
```

## Definición precisa

El **tipo de una columna** (data type) dice qué clase de dato guarda y qué se puede hacer con él: sumar un número, ordenar por día una fecha. Se ve en el icono del encabezado y se cambia haciendo clic en él.

```datos
tablas:
  - nombre: 'tipos más usados'
    columnas: ['icono', 'tipo']
    filas: [['123', 'Número entero'], ['1.2', 'Número decimal'], ['ABC', 'Texto'], ['calendario', 'Fecha'], ['calendario y reloj', 'Fecha/Hora'], ['ABC 123', 'Cualquiera']]
descripcion: 123 es Número entero. 1.2 es Número decimal. ABC es Texto. Un calendario es Fecha. Un calendario con reloj es Fecha/Hora. ABC 123 es Cualquiera.
```

Número entero sirve para contar cosas y Número decimal para precios y medidas. Texto es para nombres y códigos. Cualquiera quiere decir que nadie ha elegido el tipo todavía.

No es lo mismo que el formato de una celda. El formato cambia cómo se ve el dato. El tipo cambia el dato: 12.75 convertido en Número entero (Whole Number) se guarda como 13, y ningún formato de la hoja devuelve los decimales. Para recuperarlos hay que corregir el tipo en la consulta.

Si un valor no se puede convertir, su celda dice Error.

## Ejemplo [1] · Asignar tipos

1. En consultas.xlsx, haz doble clic en pedidos, en el panel de consultas. Se abre el editor.
2. Mira el icono de order_date (fecha del pedido): un calendario con un reloj. Es Fecha/Hora (Date/Time), lo que Excel elige para las fechas de una hoja:

```interfaz
app: excel-editor-de-power-query
resaltar: [vista-previa, menu]
valores:
  cinta: ['Archivo', 'Inicio', 'Transformar', 'Agregar columna', 'Vista']
  boton: 'Cerrar y cargar'
  menu: ['1.2 Número decimal', '123 Número entero', 'Fecha/Hora', 'Fecha', 'ABC Texto']
  nombre: 'pedidos'
  pasos: ['Origen', 'Tipo cambiado']
elegir: {cinta: 'Inicio', menu: 'Fecha'}
vista:
  columnas: {order_id: entero, order_date: fecha-hora}
  filas:
    - [101, '05/01/2026 0:00:00']
    - [102, '10/01/2026 0:00:00']
    - [103, '20/01/2026 0:00:00']
  elegir: 'order_date'
descripcion: El editor con la consulta pedidos. order_date, elegida, lleva el icono de fecha y hora y muestra 05/01/2026 0:00:00, 10/01/2026 0:00:00 y 20/01/2026 0:00:00. Está abierto el menú de tipos, resaltado, con Fecha elegido.
```

La figura muestra los tres primeros pedidos. Los ejemplos escriben primero el día, después el mes. Si tu computadora pone primero el mes, verás 1/5/2026.

3. Haz clic en ese icono y elige Fecha (Date).
4. Excel pregunta qué hacer con el paso Tipo cambiado, que ya existía. Pulsa el botón de reemplazar (Replace current), como hiciste con los códigos.
5. Revisa los demás. quantity (unidades) y amount (importe) llevan 123, Número entero. En quantity está bien, porque se cuentan unidades. amount es dinero: hoy ningún importe tiene decimales y 123 no cambia nada. Si algún pedido pudiera traerlos, elegirías 1.2.
6. En Inicio, pulsa Cerrar y cargar.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: consultas.xlsx - Excel
  barra-de-formulas: '05/01/2026'
  pestanas: ['pedidos', 'Sales', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['order_id', 'order_date', 'customer_id', 'product_id', 'quantity', 'unit_price', 'status', 'channel', 'amount']
    - ['101', '05/01/2026', 'C1', 'P1', '2', '100', 'completed', 'Online', '200']
    - ['102', '10/01/2026', 'C2', 'P2', '1', '300', 'completed', 'Store', '300']
    - ['103', '20/01/2026', 'C1', 'P2', '2', '300', 'cancelled', 'Online', '600']
    - ['104', '02/02/2026', 'C3', 'P1', '3', '100', 'completed', 'Online', '300']
    - ['105', '05/02/2026', 'C2', 'P3', '2', '50', 'completed', 'Store', '100']
    - ['106', '05/02/2026', 'C1', 'P3', '4', '50', 'completed', 'Online', '200']
    - ['107', '10/02/2026', 'C4', 'P2', '1', '300', 'pending', 'Store', '300']
    - ['108', '15/02/2026', 'C3', 'P3', '2', '50', 'completed', 'Online', '100']
  pestana: pedidos
  mostrar: A1:B9
  seleccionar: B2
  tabla: A1:I9
descripcion: La hoja pedidos. En la columna B, las fechas de los ocho pedidos se ven sin hora, de 05/01/2026 a 15/02/2026.
```

Las fechas ya no llevan hora. La consulta sigue con 9 columnas, 8 filas y dos pasos: el cambio está dentro de Tipo cambiado.

## Comprueba

Una lista de entregas tiene estas columnas. ¿Qué tipo eliges para cada una?

```datos
tablas:
  - nombre: 'entregas'
    columnas: ['código', 'peso', 'cajas', 'salida']
    filas: [['00451', '3.2', 4, '05/01/2026'], ['01200', '10.75', 12, '06/01/2026']]
descripcion: Una lista con código 00451 y 01200, peso 3.2 y 10.75, cajas 4 y 12, y salida 05/01/2026 y 06/01/2026.
```

### Respuesta

- código: Texto, para que no pierda los ceros.
- peso: Número decimal (Decimal Number), porque tiene decimales.
- cajas: Número entero.
- salida: Fecha.

## Error frecuente

Elegir Número entero para un importe con decimales. Dos recibos de 12.75 suman 25.50. Como números enteros quedan en 13 y 13, y suman 26. No sale ningún aviso. Antes de elegir 123, baja por la columna y mira si hay algún decimal.

## Para recordar

Primero los tipos; las cuentas, después.

El tipo se elige por lo que el dato es, no por cómo quieres verlo.

ABC 123 quiere decir «te toca elegir».

## Ejercicio

En una columna gasto están 4.60, 7.80 y 2.60.

1. ¿Cuánto suman con el tipo Número decimal?
2. ¿Cómo quedan los tres con el tipo Número entero, y cuánto suman?
3. Cargaste la columna como Número entero. ¿La arreglas en la hoja con un formato de dos decimales?

### Solución

1. 4.60 + 7.80 + 2.60 = 15.
2. Quedan 5, 8 y 3, que suman 16.
3. No. El formato mostraría 5.00, 8.00 y 3.00, porque los decimales no llegaron a la hoja. Vuelve al editor, cambia el tipo a Número decimal, reemplaza el paso y carga otra vez.

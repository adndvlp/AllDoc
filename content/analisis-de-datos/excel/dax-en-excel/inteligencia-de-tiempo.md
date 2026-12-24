---
titulo: Inteligencia de tiempo
orden: 120
busqueda: [time intelligence, DATEADD, YTD, TOTALYTD, acumulado del año, marcar como tabla de fechas]
ensena: inteligencia-de-tiempo
terminos: [inteligencia de tiempo, TOTALYTD]
requiere: [analisis-de-datos/excel/dax-en-excel/calculate, analisis-de-datos/excel/modelo-de-datos-y-power-pivot/tabla-calendario, analisis-de-datos/excel/metricas-de-negocio/acumulado-y-comparacion-con-anterior]
referencia: https://learn.microsoft.com/es-es/dax/totalytd-function-dax
---

## Qué aprenderás

A mostrar en cada mes cuánto se ha vendido desde que empezó el año.

## Para qué sirve

En un resumen por meses, la medida Ventas da 700 en febrero: lo vendido ese mes. Te preguntan cuánto se lleva vendido en el año. Son los 500 de enero más esos 700, pero la celda de febrero solo ve los pedidos de febrero.

## Idea intuitiva

La inteligencia de tiempo cambia las fechas que mira una celda. En lugar de «este mes», mira «desde el 1 de enero hasta el final de este mes».

Es lo que hace el marcador de un libro. No dice cuántas páginas leíste hoy: dice por dónde vas.

```datos
tablas:
  - nombre: 'un libro'
    columnas: ['día', 'leídas', 'marcador']
    filas: [['lunes', 30, 30], ['martes', 50, 80], ['miércoles', 20, 100]]
    resaltar: {columnas: [marcador]}
descripcion: El lunes se leen 30 páginas y el marcador queda en la 30. El martes, 50 y queda en la 80. El miércoles, 20 y queda en la 100. La columna marcador está resaltada.
```

## Definición precisa

La **inteligencia de tiempo** (time intelligence) es un grupo de funciones de DAX que cambian el filtro de fechas de una medida para calcular o comparar periodos. Al cambiar las fechas del calendario se quitan también los demás filtros de esa tabla, como el del mes. Por eso la celda de febrero puede contar enero.

**TOTALYTD** es una de ellas. Calcula una medida desde el 1 de enero hasta la última fecha de la celda. YTD viene de «year to date», el año hasta la fecha. Cada 1 de enero empieza otra vez.

```dax
TOTALYTD([medida], calendario[fecha])
```

Necesitas una tabla de calendario con todos los días de cada año, sin saltos, unida a los hechos por la fecha. Conviene además marcarla como tabla de fechas, para que Power Pivot sepa qué columna es la fecha.

## Ejemplo [1] · Ventas acumuladas del año

Los dos primeros pasos preparan el calendario. Solo se hacen una vez en cada libro.

1. En modelo.xlsx, pulsa Power Pivot > Administrar (Manage) y haz clic abajo en la pestaña tCalendar, el calendario.
2. En la pestaña Diseñar (Design) de esa ventana, pulsa Marcar como tabla de fechas (Mark as Date Table):

```interfaz
app: excel-power-pivot
resaltar: boton
valores:
  cinta: ['Archivo', 'Inicio', 'Diseñar', 'Avanzadas']
  boton: 'Marcar como tabla de fechas'
  tablas: ['tSales', 'tCustomers', 'tProducts', 'tCalendar']
elegir: {cinta: 'Diseñar', tablas: 'tCalendar'}
vista:
  columnas: {date: fecha, year: entero, month: entero}
  filas:
    - ['01/01/2026', 2026, 1]
    - ['02/01/2026', 2026, 1]
    - ['03/01/2026', 2026, 1]
descripcion: La ventana de Power Pivot con la pestaña Diseñar elegida y, resaltado, el botón Marcar como tabla de fechas. Debajo se ven los tres primeros días de tCalendar, con date, year y month. Abajo está elegida la pestaña tCalendar.
```

La figura muestra solo los tres primeros días. Si el botón abre una lista, elige ahí la misma opción. En el cuadro que sale, elige la columna date (fecha) y confirma (Aceptar, OK). Después cierra la ventana de Power Pivot.

3. Crea esta medida en la tabla tSales (ventas), como en la ficha «Medida de DAX»:

```dax
Ventas YTD := TOTALYTD([Ventas], tCalendar[date])
```

- [Ventas] es lo que se acumula.
- `tCalendar[date]` es la columna de fechas del calendario, no la de los pedidos.

4. Crea otra tabla dinámica del modelo en una hoja nueva, como en la ficha «Contexto de filtro», y llama Meses a la hoja.
5. En el panel, marca month (mes), de tCalendar. Si aparece en Valores, porque son números, quítale la marca y arrástralo desde la lista de campos hasta Filas (Rows). En tSales, marca Ventas y Ventas YTD.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: modelo.xlsx - Excel
  barra-de-formulas: '1200'
  pestanas: ['Meses', 'Tickets', 'Canales', 'Países', 'Sales', 'Calendar', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['Etiquetas de fila', 'Ventas', 'Ventas YTD']
    - ['1', '500', '500']
    - ['2', '700', '1200']
    - ['3', '', '1200']
    - ['4', '', '1200']
  desde: A3
  pestana: Meses
  mostrar: A3:C7
  seleccionar: C5
  dinamica: A3:C7
descripcion: Las primeras filas de la hoja Meses. Mes 1, 500 y 500. Mes 2, 700 y 1200. Mes 3, sin ventas y 1200. Mes 4, sin ventas y 1200.
```

La figura llega hasta abril. El resumen sigue hasta el mes 12, y el total general es 1200 en las dos columnas.

```datos
tablas:
  - nombre: 'qué fechas mira'
    columnas: ['mes', 'desde', 'hasta', 'Ventas YTD']
    filas: [[1, '01/01', '31/01', 500], [2, '01/01', '28/02', 1200]]
    resaltar: {columnas: [desde]}
descripcion: En el mes 1, Ventas YTD mira del 1 al 31 de enero y da 500. En el mes 2, del 1 de enero al 28 de febrero y da 1200. La columna desde está resaltada.
```

- En enero las dos columnas coinciden: solo hay un mes.
- En febrero, la columna Ventas mira solo ese mes. La columna Ventas YTD mira los dos: 500 + 700.
- Desde marzo no hay pedidos, y Ventas queda vacía. Ventas YTD sigue en 1200, porque eso es lo que se lleva vendido.

Guarda el libro: la ficha siguiente usa la hoja Meses.

## Comprueba

Imagina que filtras el resumen para ver solo Online. ¿Qué da Ventas YTD en febrero?

```datos
tablas:
  - nombre: 'Ventas de Online'
    columnas: ['mes', 'Ventas']
    filas: [[1, 200], [2, 600]]
descripcion: En Online, las ventas son 200 en el mes 1 y 600 en el mes 2.
```

### Respuesta

800: 200 + 600. TOTALYTD solo cambia el filtro de las fechas. El del canal sigue puesto.

## Error frecuente

Usar la fecha de los pedidos en lugar de la del calendario:

```dax
Ventas YTD := TOTALYTD([Ventas], tSales[order_date])
```

```datos
tablas:
  - nombre: 'el mismo resumen'
    columnas: ['mes', 'order_date', 'date']
    filas: [[1, 500, 500], [2, 700, 1200], [3, null, 1200]]
    resaltar: {columnas: [order_date]}
descripcion: Con order_date, el mes 1 da 500, el 2 da 700 y el 3 queda vacío. Con date, da 500, 1200 y 1200. La columna order_date está resaltada.
```

No acumula. La medida ha cambiado las fechas de tSales, pero el mes de la fila viene de tCalendar, y ese filtro sigue puesto. Escribe `tCalendar[date]`: al cambiar las fechas del calendario sí se quita el filtro del mes.

## Nota

Hay funciones iguales para el mes (TOTALMTD) y para el trimestre (TOTALQTD).

## Para recordar

Si te preguntan «¿cuánto llevamos?», acumula. Si te preguntan «¿cuánto fue este mes?», no.

## Ejercicio

Una biblioteca tiene la medida Préstamos y una tabla de calendario con todos los días de 2026 y 2027:

```datos
tablas:
  - nombre: 'préstamos de 2026'
    columnas: ['mes', 'Préstamos']
    filas: [['enero', 40], ['febrero', 25], ['marzo', 35]]
  - nombre: 'el calendario'
    columnas: ['tabla', 'columna de fechas']
    filas: [['tDias', 'fecha']]
  - nombre: 'la medida que quieres'
    columnas: ['nombre', 'qué da']
    filas: [['Préstamos YTD', 'desde enero']]
descripcion: Los préstamos de 2026. Enero, 40. Febrero, 25. Marzo, 35. La tabla de calendario se llama tDias y su columna de fechas, fecha. La medida que quieres se llama Préstamos YTD y da los préstamos desde enero.
```

1. Escribe la medida.
2. ¿Qué da en cada uno de los tres meses?
3. En abril de 2026 aún no hay ninguno. ¿Qué da?
4. En enero de 2027 hay 30. ¿Qué da ese mes?

### Solución

1. `Préstamos YTD := TOTALYTD([Préstamos], tDias[fecha])`
2. enero, 40. febrero, 65. marzo, 100.
3. 100: es lo que se lleva en el año.
4. 30, porque el 1 de enero vuelve a empezar.

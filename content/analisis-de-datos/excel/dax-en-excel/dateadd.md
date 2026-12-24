---
titulo: DATEADD
orden: 125
busqueda: [mes anterior, comparar con el mes pasado, previous month, año anterior, desplazar fechas]
ensena: dateadd
terminos: [DATEADD]
requiere: [analisis-de-datos/excel/dax-en-excel/inteligencia-de-tiempo]
referencia: https://learn.microsoft.com/es-es/dax/dateadd-function-dax
---

## Qué aprenderás

A poner al lado de cada mes lo que se vendió el mes anterior.

## Para qué sirve

En febrero se vendieron 700. ¿Es mucho o poco? Depende de enero. En una hoja mirarías la celda de encima, pero una medida no sabe qué celda tiene encima. Solo conoce las fechas de la suya.

## Idea intuitiva

DATEADD toma las fechas de una celda y las mueve en el calendario.

En un calendario de pared, estás en la hoja de febrero. Pasas una hoja hacia atrás y lees lo que apuntaste en enero.

```datos
tablas:
  - nombre: 'una hoja hacia atrás'
    columnas: ['estás en', 'lees']
    filas: [['febrero', 'enero'], ['marzo', 'febrero'], ['abril', 'marzo']]
descripcion: Estás en febrero y lees enero. Estás en marzo y lees febrero. Estás en abril y lees marzo.
```

## Definición precisa

**DATEADD** da las fechas de la celda, movidas hacia atrás o hacia delante. Se usa como filtro de CALCULATE, y lleva tres argumentos:

```dax
DATEADD(calendario[fecha], cuántos, unidad)
```

- La columna de fechas de una tabla de calendario marcada como tabla de fechas.
- Cuántos pasos se mueve. Un número negativo va hacia atrás.
- La unidad en que se cuentan los pasos. Va sin comillas:

```datos
tablas:
  - nombre: 'unidades'
    columnas: ['escribes', 'se mueve por']
    filas: [['DAY', 'días'], ['MONTH', 'meses'], ['QUARTER', 'trimestres'], ['YEAR', 'años']]
descripcion: DAY se mueve por días, MONTH por meses, QUARTER por trimestres y YEAR por años.
```

Solo da fechas que estén en el calendario. Si el mes anterior no está, el resultado queda vacío.

## Ejemplo [1] · Ventas del mes anterior

Necesitas la hoja Meses y tCalendar marcada como tabla de fechas, de la ficha «Inteligencia de tiempo».

1. En modelo.xlsx, crea esta medida en la tabla tSales (ventas), como en la ficha «Medida de DAX»:

```dax
Ventas mes anterior := CALCULATE([Ventas], DATEADD(tCalendar[date], -1, MONTH))
```

- DATEADD toma los días del mes de la fila y los mueve un mes hacia atrás.
- CALCULATE calcula [Ventas] con esas otras fechas. Como en TOTALYTD, al cambiar las fechas del calendario se quita el filtro del mes.

2. En la hoja Meses, haz clic en la tabla dinámica. En el panel, deja marcadas month (mes), Ventas y Ventas mes anterior. Quita la marca de Ventas YTD:

```interfaz
app: excel-campos-de-tabla-dinamica
resaltar: [filas, valores]
valores:
  pestanas-del-panel: ['Activo', 'Todos']
  campos: ['▾ tCalendar', '☑ month', '▸ tCustomers', '▸ tProducts', '▾ tSales', '☑ fx Ventas', '☐ fx Ventas YTD', '☑ fx Ventas mes anterior']
  filas: 'month'
  valores: ['Ventas', 'Ventas mes anterior']
elegir: {pestanas-del-panel: 'Todos'}
descripcion: El panel Campos de tabla dinámica. En tCalendar está marcado month. En tSales están marcadas Ventas y Ventas mes anterior; Ventas YTD, no. Abajo, Filas tiene month y Valores, Ventas y Ventas mes anterior.
```

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: modelo.xlsx - Excel
  barra-de-formulas: '500'
  pestanas: ['Meses', 'Tickets', 'Canales', 'Países', 'Sales', 'Calendar', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['Etiquetas de fila', 'Ventas', 'Ventas mes anterior']
    - ['1', '500', '']
    - ['2', '700', '500']
    - ['3', '', '700']
    - ['Total general', '1200', '1200']
  desde: A3
  pestana: Meses
  mostrar: A3:C7
  seleccionar: C5
  dinamica: A3:C7
descripcion: La hoja Meses. Mes 1, 500 y vacío. Mes 2, 700 y 500. Mes 3, vacío y 700. Total general, 1200 y 1200.
```

- Mes 2: a la izquierda, los 700 de febrero. A la derecha, los 500 de enero.
- Mes 1: vacío. Antes de enero de 2026 el calendario no tiene días.
- Mes 3: en marzo todavía no hay pedidos apuntados, pero su mes anterior es febrero, con 700.
- Los demás meses no salen, porque las dos medidas están vacías.

El total mueve el año entero un mes hacia atrás. No compara nada útil, así que no lo leas.

Guarda el libro.

## Comprueba

Imagina, sin tocar el libro, que escribes esta medida. Al restar, una celda vacía cuenta como 0:

```dax
Cambio := [Ventas] - [Ventas mes anterior]
```

¿Qué da en los meses 1, 2 y 3? ¿Cuál de los tres números es una comparación de verdad?

### Respuesta

Mes 1, 500. Mes 2, 200. Mes 3, -700.

Solo la del mes 2: febrero vendió 200 más que enero. En el mes 1 no hay un mes anterior con el que comparar. En el 3 no hay ventas apuntadas todavía, y -700 parecería una caída.

## Error frecuente

Olvidar el signo menos:

```dax
Ventas mes anterior := CALCULATE([Ventas], DATEADD(tCalendar[date], 1, MONTH))
```

```datos
tablas:
  - nombre: 'con 1 y con -1'
    columnas: ['mes', 'Ventas', 'con 1', 'con -1']
    filas: [[1, 500, 700, null], [2, 700, null, 500]]
    resaltar: {columnas: ['con 1']}
descripcion: Con 1, el mes 1 da 700 y el mes 2 queda vacío. Con -1, el mes 1 queda vacío y el mes 2 da 500. Las ventas son 500 y 700. La columna con 1 está resaltada.
```

No sale ningún aviso, pero enero muestra las ventas de febrero. Comprueba siempre una fila: al lado de febrero tiene que estar el número de enero.

## Para recordar

Antes de creer una comparación, mira si el periodo anterior está completo y si el actual ya ha terminado.

## Ejercicio

Un teatro tiene la medida Entradas y una tabla de calendario con todos los días de 2025 y 2026. Pones el año en Filas:

```datos
tablas:
  - nombre: 'por año'
    columnas: ['año', 'Entradas']
    filas: [[2025, 1200], [2026, 1500]]
  - nombre: 'el calendario'
    columnas: ['tabla', 'columna de fechas']
    filas: [['tDias', 'fecha']]
  - nombre: 'la medida que quieres'
    columnas: ['nombre', 'qué da']
    filas: [['Año anterior', 'las del año anterior']]
descripcion: En 2025, 1200 entradas. En 2026, 1500. La tabla de calendario se llama tDias y su columna de fechas, fecha. La medida que quieres se llama Año anterior y da las entradas del año anterior.
```

1. Escribe la medida.
2. ¿Qué da en 2025 y en 2026?
3. ¿Cuánto creció 2026, en entradas?
4. Alguien borra 2025 del calendario. ¿Qué da la medida Año anterior en 2026?

### Solución

1. La medida:

```dax
Año anterior := CALCULATE([Entradas], DATEADD(tDias[fecha], -1, YEAR))
```

2. 2025 queda vacío, porque 2024 no está en el calendario. En 2026 da 1200.
3. 300: 1500 menos 1200.
4. Queda vacío. DATEADD solo da fechas que estén en el calendario, y ya no están las de 2025.

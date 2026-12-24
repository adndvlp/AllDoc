---
titulo: CALCULATE
orden: 60
busqueda: [calculate, filter context, cambiar el filtro de una medida, medida con condición, sumar solo completados]
ensena: calculate
terminos: [CALCULATE]
requiere: [analisis-de-datos/excel/dax-en-excel/medidas-y-contexto-de-filtro]
referencia: https://learn.microsoft.com/es-es/dax/calculate-function-dax
---

## Qué aprenderás

A escribir una medida que solo tiene en cuenta las filas que cumplen una condición, sin filtrar toda la tabla dinámica.

## Para qué sirve

La medida Importe total suma también los pedidos cancelados y los pendientes. Quieres ver al lado, en el mismo resumen, solo lo completado. Si filtras la tabla dinámica por estado, cambian las dos columnas y ya no puedes comparar.

La condición tiene que ir dentro de una sola medida.

## Idea intuitiva

CALCULATE repite una cuenta con un filtro cambiado.

Estás en una fiesta. En cada sitio preguntas primero «¿cuántos son?» y después «¿cuántos son, contando solo a los niños?». La segunda pregunta lleva su propia condición, y además sigue valiendo el sitio donde estás.

```datos
tablas:
  - nombre: 'dos preguntas'
    columnas: ['dónde', 'todos', 'solo niños']
    filas: [['cocina', 3, 1], ['jardín', 8, 6], ['toda la casa', 11, 7]]
    resaltar: {columnas: ['solo niños']}
descripcion: En la cocina, 3 personas y 1 niño. En el jardín, 8 y 6. En toda la casa, 11 y 7. La columna solo niños está resaltada.
```

## Definición precisa

**CALCULATE** calcula una medida después de cambiar el contexto de filtro. El primer argumento es lo que se calcula. Los demás son los filtros:

```dax
CALCULATE([medida], filtro)
```

- Si la celda no filtra esa columna, el filtro nuevo se añade a los que ya había.
- Si la celda ya filtra esa columna, el filtro nuevo ocupa el lugar del anterior.
- Puedes poner varios filtros separados por comas. Se tienen que cumplir todos.
- Un texto va entre comillas, como en las fórmulas de la hoja.

## Ejemplo [1] · Ventas completadas

1. En modelo.xlsx, crea esta medida en la tabla tSales (ventas), como en la ficha «Medida de DAX»:

```dax
Ventas := CALCULATE([Importe total], tSales[status] = "completed")
```

- El primer argumento, [Importe total], es la medida que se calcula.
- El segundo es el filtro. Pide que status (estado) sea completed (completado).

2. En la hoja Canales, haz clic en la tabla dinámica. En el panel, deja marcada channel (canal) y quita la marca de todas las medidas. Después marca Importe total y Ventas, en ese orden:

```interfaz
app: excel-campos-de-tabla-dinamica
resaltar: [filas, valores]
valores:
  pestanas-del-panel: ['Activo', 'Todos']
  campos: ['▸ tCalendar', '▸ tCustomers', '▸ tProducts', '▾ tSales', '☑ channel', '☑ fx Importe total', '☐ fx Pedidos', '☐ fx Compradores', '☑ fx Ventas']
  filas: 'channel'
  valores: ['Importe total', 'Ventas']
elegir: {pestanas-del-panel: 'Todos'}
descripcion: El panel Campos de tabla dinámica. En tSales están marcados channel, Importe total y Ventas. Pedidos y Compradores no están marcadas. Abajo, Filas tiene channel y Valores, Importe total y Ventas.
```

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: modelo.xlsx - Excel
  barra-de-formulas: '800'
  pestanas: ['Canales', 'Países', 'Sales', 'Calendar', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['Etiquetas de fila', 'Importe total', 'Ventas']
    - ['Online', '1400', '800']
    - ['Store', '700', '400']
    - ['Total general', '2100', '1200']
  desde: A3
  pestana: Canales
  mostrar: A3:C6
  seleccionar: C4
  dinamica: A3:C6
descripcion: La hoja Canales. Online, 1400 y 800. Store, 700 y 400. Total general, 2100 y 1200.
```

La celda de Ventas en Online tiene ahora dos filtros: el canal, que viene de la fila, y el estado, que viene de la medida. Quedan cuatro de sus cinco pedidos:

```datos
tablas:
  - nombre: 'pedidos Online'
    columnas: ['order_id', 'status', 'amount']
    filas: [[101, 'completed', 200], [103, 'cancelled', 600], [104, 'completed', 300], [106, 'completed', 200], [108, 'completed', 100]]
    resaltar: {filas: [1, 3, 4, 5]}
descripcion: Los pedidos de Online. 101, completado, 200. 103, cancelado, 600. 104, completado, 300. 106, completado, 200. 108, completado, 100. Están resaltados los cuatro completados.
```

- Online: 200 + 300 + 200 + 100 = 800. Queda fuera el 103, que está cancelado.
- Store: 300 + 100 = 400. Queda fuera el 107, que está pendiente.
- Total: 1200. La columna Importe total no ha cambiado.

Guarda el libro.

## Comprueba

Imagina que pones las medidas Importe total y Ventas en un resumen por country (país). ¿Qué da Ventas en cada fila?

```datos
tablas:
  - nombre: 'importes por país y estado'
    columnas: ['país', 'estado', 'amount']
    filas: [['Mexico', 'completed', 800], ['Mexico', 'cancelled', 600], ['Spain', 'completed', 400], ['(en blanco)', 'pending', 300]]
descripcion: Mexico tiene 800 completados y 600 cancelados. Spain, 400 completados. En blanco, 300 pendientes.
```

### Respuesta

Mexico, 800. Spain, 400. En (en blanco) la celda queda vacía: su único pedido está pendiente, y con el filtro no queda ninguna fila que sumar. El total es 1200.

## Error frecuente

Poner en Filas la misma columna que filtra la medida. Con status en Filas sale esto:

```datos
tablas:
  - nombre: 'por estado'
    columnas: ['estado', 'Importe total', 'Ventas']
    filas: [['cancelled', 600, 1200], ['completed', 1200, 1200], ['pending', 300, 1200], ['total', 2100, 1200]]
    resaltar: {columnas: [Ventas]}
descripcion: En cancelled, Importe total da 600 y Ventas 1200. En completed, 1200 y 1200. En pending, 300 y 1200. En el total, 2100 y 1200. La columna Ventas está resaltada.
```

Parece que hay 1200 cancelados. No es así: la fila pide cancelled, pero el filtro de la medida ocupa su lugar y pide completed. Todas las celdas cuentan lo mismo. Para repartir por estado, usa la medida Importe total, que no lleva ese filtro.

## Para recordar

La celda dice dónde estás. CALCULATE dice qué condición quieres cambiar.

## Ejercicio

Una escuela de idiomas tiene en su modelo la tabla tCursos:

```datos
tablas:
  - nombre: 'tCursos'
    columnas: ['idioma', 'turno', 'alumnos']
    filas: [['inglés', 'mañana', 10], ['inglés', 'tarde', 14], ['francés', 'mañana', 6], ['francés', 'tarde', 4]]
descripcion: Cuatro cursos. Inglés por la mañana, 10 alumnos. Inglés por la tarde, 14. Francés por la mañana, 6. Francés por la tarde, 4.
```

```datos
tablas:
  - nombre: 'dos medidas'
    columnas: ['nombre', 'qué da']
    filas: [['Total alumnos', 'la suma de alumnos'], ['Tarde', 'los de la tarde']]
descripcion: Total alumnos da la suma de la columna alumnos y ya está hecha. Tarde da los del turno de tarde.
```

1. La medida Total alumnos ya está hecha. Escribe Tarde a partir de ella.
2. Pones idioma en Filas. ¿Qué dan las dos medidas en cada fila y en el total?
3. Ahora pones turno en Filas. ¿Qué da Tarde en la fila mañana?

### Solución

1. `Tarde := CALCULATE([Total alumnos], tCursos[turno] = "tarde")`
2. francés, 10 en total y 4 por la tarde. inglés, 24 y 14. En la última fila, 34 y 18.
3. Sale 18. El filtro de la medida, tarde, ocupa el lugar del filtro de la fila, mañana. Salen los alumnos de la tarde de todos los idiomas.

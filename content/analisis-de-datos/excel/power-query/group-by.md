---
titulo: Agrupar por
orden: 60
busqueda: [agrupar, group by, total por estado, resumir filas, sumar por grupo]
ensena: agrupar-por
terminos: [Agrupar por]
requiere: [analisis-de-datos/excel/power-query/pasos-aplicados, analisis-de-datos/excel/agregaciones-condicionales/sumif]
referencia: https://support.microsoft.com/es-es/excel/group-rows-of-data-power-query
---

## Qué aprenderás

A pasar de muchas filas a una por grupo, con su total.

## Para qué sirve

Tienes ocho pedidos y te preguntan cuánto dinero hay en cada estado. Con SUMIF tendrías que escribir tú la lista de estados. Si mañana aparece uno nuevo, faltaría en tu resumen.

## Idea intuitiva

Vacías una alcancía, o hucha, en la mesa. Haces un montón con las monedas de 5, otro con las de 2 y otro con las de 1. Después cuentas cada montón. No decidiste antes cuántos montones habría: salieron de las monedas.

```datos
tablas:
  - nombre: 'en la mesa'
    columnas: ['valor']
    filas: [[5], [1], [5], [2], [1], [1]]
  - nombre: 'por montones'
    columnas: ['montón', 'cuántas', 'dinero']
    filas: [['de 5', 2, 10], ['de 2', 1, 2], ['de 1', 3, 3]]
    resaltar: {columnas: [dinero]}
descripcion: En la mesa hay seis monedas, 5, 1, 5, 2, 1 y 1. Por montones son dos de 5, que hacen 10, una de 2, que hace 2, y tres de 1, que hacen 3.
```

## Definición precisa

**Agrupar por** (Group By) junta las filas que tienen el mismo valor en una columna y deja una fila por cada valor. Tú decides cuatro cosas:

- La columna que forma los grupos.
- La operación con cada grupo.
- Qué columna se usa para calcular.
- El nombre de la columna nueva, donde va el resultado.

Estas son las operaciones más usadas:

```datos
tablas:
  - nombre: 'operaciones'
    columnas: ['nombre', 'da']
    filas: [['Suma', 'el total'], ['Promedio', 'el promedio'], ['Mín.', 'el menor'], ['Máx.', 'el mayor'], ['Recuento de filas', 'cuántas filas']]
descripcion: Cinco operaciones. Suma da el total, Promedio el promedio, Mín. el menor, Máx. el mayor y Recuento de filas cuántas filas hay en el grupo.
```

Los nombres en inglés van en el mismo orden (Sum, Average, Min, Max y Count Rows).

Solo quedan la columna de los grupos y la del resultado. Las demás desaparecen.

Una tabla dinámica también resume por grupos. Aquí el resumen es un paso más, y después puedes seguir añadiendo otros.

## Ejemplo [1] · Ventas por estado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: consultas.xlsx - Excel
  barra-de-formulas: 'completed'
  pestanas: ['pedidos', 'completados', 'clientes', 'Sales', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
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
  pestana: Sales
  mostrar: G1:I9
  seleccionar: G2
  tabla: A1:I9
descripcion: La hoja Sales. Se ven status, channel y amount de los ocho pedidos. Seis son completed, uno cancelled, de 600, y uno pending, de 300.
```

De las nueve columnas se ven tres. Interesan status (estado) y amount (importe). Si en tu hoja I2 dice $200.00, vale lo mismo: solo cambia el formato.

1. En consultas.xlsx, en la hoja Sales, haz clic en A2 y pulsa Datos > De una tabla o rango.
2. Haz clic en el encabezado status. En Inicio, pulsa Agrupar por.
3. Rellena el cuadro y pulsa Aceptar:

```interfaz
app: excel-agrupar-por
resaltar: [agrupacion, nombre, operacion, columna]
valores:
  modo: ['◉ Básico', '○ Uso avanzado']
  agrupacion: 'status'
  nombre: 'total'
  operacion: 'Suma'
  columna: 'amount'
  botones: ['Aceptar', 'Cancelar']
descripcion: El cuadro Agrupar por en modo Básico. Se agrupa por status. La columna nueva se llama total, la operación es Suma y la columna es amount.
```

- En Agrupar por ya está status, porque era la columna elegida.
- En Nuevo nombre de columna escribe total.
- En Operación elige Suma, y en Columna, amount.

### Resultado

```interfaz
app: excel-editor-de-power-query
resaltar: [vista-previa, pasos]
valores:
  cinta: ['Archivo', 'Inicio', 'Transformar', 'Agregar columna', 'Vista']
  boton: 'Agrupar por'
  nombre: 'tSales'
  pasos: ['Origen', 'Tipo cambiado', 'Filas agrupadas']
  estado: '2 columnas, 3 filas'
elegir: {cinta: 'Inicio', pasos: 'Filas agrupadas'}
vista:
  columnas: {status: texto, total: decimal}
  filas:
    - ['completed', 1200]
    - ['cancelled', 600]
    - ['pending', 300]
descripcion: El editor con dos columnas, status y total, y tres filas. completed 1200, cancelled 600 y pending 300. El último paso es Filas agrupadas.
```

Tres estados, tres filas. 1200 + 600 + 300 = 2100, lo mismo que suman los ocho pedidos. En tu editor las filas pueden salir en otro orden. La columna total lleva 1.2, de Número decimal. Es normal y no cambia la suma.

Cierra el editor con la X y descarta los cambios.

## Comprueba

Imagina que en ese cuadro eliges Recuento de filas en lugar de Suma. ¿Qué número sale en cada estado? ¿Cuánto deben sumar los tres?

### Respuesta

completed 6, cancelled 1 y pending 1. Suman 8, los pedidos que había.

## Error frecuente

Agrupar por una columna que no se repite. Con order_id (número de pedido) saldrían ocho grupos de una fila cada uno, y parecería que la orden no ha hecho nada. Si el resultado tiene tantas filas como antes, revisa la columna de los grupos.

## Nota

El modo Uso avanzado (Advanced) deja agrupar por varias columnas y pedir varios resultados a la vez, como el total y el número de pedidos.

## Para recordar

Si pediste Suma, los grupos juntos deben dar el total de antes. Con Máx. o Promedio, esa prueba no sirve.

Para dejar fuera algunos pedidos, filtra antes de agrupar: después ya no tienes sus columnas.

## Ejercicio

Estos son tus gastos de la semana:

```datos
tablas:
  - nombre: 'gastos'
    columnas: ['tipo', 'importe']
    filas: [['comida', 20], ['taxi', 8], ['comida', 12], ['libros', 15], ['taxi', 5]]
descripcion: Cinco gastos. Comida 20, taxi 8, comida 12, libros 15 y taxi 5.
```

1. Agrupas por tipo y pides la Suma de importe. ¿Cuántas filas salen y con qué totales?
2. ¿Cómo compruebas que no falta ningún gasto?
3. ¿Qué saldría con Máx. en lugar de Suma?

### Solución

1. Tres filas: comida 32, taxi 13 y libros 15.
2. 32 + 13 + 15 = 60, y los cinco gastos también suman 20 + 8 + 12 + 15 + 5 = 60.
3. El gasto más grande de cada tipo: comida 20, taxi 8 y libros 15.

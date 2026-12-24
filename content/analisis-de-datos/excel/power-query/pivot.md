---
titulo: Columna dinámica
orden: 95
busqueda: [pivot column, dinamizar columna, de largo a ancho, columna de valores, valores como encabezados]
ensena: columna-dinamica
terminos: [Columna dinámica]
requiere: [analisis-de-datos/excel/power-query/pivot-y-unpivot, analisis-de-datos/excel/power-query/group-by, analisis-de-datos/excel/power-query/valor-null]
referencia: https://support.microsoft.com/es-es/excel/pivot-columns-power-query
---

## Qué aprenderás

A convertir los valores de una columna en encabezados, con un total en cada cruce.

## Para qué sirve

Te piden cuánto se vendió por internet y cuánto en la tienda, en cada estado, con los dos números uno al lado del otro. Con una fila por pedido no se pueden comparar de un vistazo.

## Idea intuitiva

Es el camino contrario al del boletín de la ficha anterior. Tienes un montón de tarjetas con alumno, materia y nota, y quieres el boletín: un alumno por fila y una materia por columna. Si un alumno no tiene tarjeta de una materia, ese hueco queda vacío.

```datos
tablas:
  - nombre: 'tarjetas'
    columnas: ['alumno', 'materia', 'nota']
    filas: [['Ana', 'matemáticas', 8], ['Ana', 'lengua', 9], ['Luis', 'matemáticas', 6]]
    resaltar: {columnas: [materia]}
  - nombre: 'boletín'
    columnas: ['alumno', 'matemáticas', 'lengua']
    filas: [['Ana', '8', '9'], ['Luis', '6', '']]
    resaltar: {columnas: [matemáticas, lengua]}
descripcion: Hay tres tarjetas. Ana matemáticas 8, Ana lengua 9 y Luis matemáticas 6. En el boletín, Ana tiene 8 y 9, y Luis 6 y un hueco en lengua.
```

## Definición precisa

**Columna dinámica** (Pivot Column) convierte cada valor distinto de una columna en una columna nueva. Necesita dos columnas:

- La que da los encabezados, que eliges antes de pulsar el botón.
- La columna de valores (Values Column), con los números que llenan los huecos.

Las columnas que no son ninguna de esas dos forman las filas. Si a un hueco le tocan varios números, los junta con la operación que elijas, como Suma. Si no le toca ninguno, sale null.

## Ejemplo [1] · Estados por canal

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
descripcion: La hoja Sales. Se ven status, channel y amount de los ocho pedidos. En channel hay dos valores, Online y Store.
```

Los encabezados saldrán de channel, que está en la columna H.

1. En consultas.xlsx, en la hoja Sales, haz clic en A2 y pulsa Datos > De una tabla o rango.
2. Elige con Ctrl (Comando en Mac) las columnas status (estado), channel (por dónde llegó) y amount (importe). Haz clic derecho en una de ellas y pulsa Quitar otras columnas.
3. Haz clic en el encabezado channel. En la pestaña Transformar, pulsa Columna dinámica:

```interfaz
app: excel-editor-de-power-query
resaltar: boton
valores:
  cinta: ['Archivo', 'Inicio', 'Transformar', 'Agregar columna', 'Vista']
  boton: 'Columna dinámica'
  nombre: 'tSales'
  pasos: ['Origen', 'Tipo cambiado', 'Otras columnas quitadas']
elegir: {cinta: 'Transformar'}
vista:
  columnas: {status: texto, channel: texto, amount: entero}
  filas:
    - ['completed', 'Online', 200]
    - ['completed', 'Store', 300]
    - ['cancelled', 'Online', 600]
    - ['completed', 'Online', 300]
    - ['completed', 'Store', 100]
    - ['completed', 'Online', 200]
    - ['pending', 'Store', 300]
    - ['completed', 'Online', 100]
  elegir: 'channel'
descripcion: El editor con las columnas status, channel y amount y los ocho pedidos. channel está elegida. En la pestaña Transformar se ve el botón Columna dinámica, resaltado.
```

4. En Columna de valores elige amount. Abre Opciones avanzadas (Advanced options) y comprueba que la función es Suma (Sum). Pulsa Aceptar:

```interfaz
app: excel-columna-dinamica
resaltar: [columna-de-valores, funcion]
valores:
  columna-de-valores: 'amount'
  opciones-avanzadas: '▾ Opciones avanzadas'
  funcion: 'Suma'
  botones: ['Aceptar', 'Cancelar']
descripcion: El cuadro Columna dinámica. La columna de valores es amount y la función de valor agregado es Suma.
```

### Resultado

```interfaz
app: excel-editor-de-power-query
resaltar: [vista-previa, pasos]
valores:
  cinta: ['Archivo', 'Inicio', 'Transformar', 'Agregar columna', 'Vista']
  nombre: 'tSales'
  pasos: ['Origen', 'Tipo cambiado', 'Otras columnas quitadas', 'Columna dinamizada']
  estado: '3 columnas, 3 filas'
elegir: {cinta: 'Transformar', pasos: 'Columna dinamizada'}
vista:
  columnas: {status: texto, Online: decimal, Store: decimal}
  filas:
    - ['completed', 800, 400]
    - ['cancelled', 600, null]
    - ['pending', null, 300]
descripcion: El editor con las columnas status, Online y Store. completed tiene 800 y 400, cancelled 600 y null, y pending null y 300.
```

Online y Store (tienda) eran datos de channel y ahora son encabezados. De los pedidos completados, 800 llegaron por internet y 400 en la tienda. No hay ninguno cancelado en la tienda, y por eso sale null. Las filas pueden salir en otro orden.

Cierra el editor con la X y descarta los cambios.

## Comprueba

Suma los cuatro números del resultado. ¿Qué total debería salir? ¿Qué significa el null de pending en Online?

### Respuesta

800 + 400 + 600 + 300 = 2100, lo mismo que los ocho pedidos. El null dice que no hay ningún pedido pendiente que llegara por internet.

## Error frecuente

Dejar una columna de más, como order_id (número de pedido). También cuenta para formar las filas:

```datos
tablas:
  - nombre: 'con order_id'
    columnas: ['order_id', 'Online', 'Store']
    filas: [['101', '200', 'null'], ['102', 'null', '300'], ['103', '600', 'null']]
    resaltar: {columnas: [order_id]}
descripcion: Las tres primeras filas del resultado con order_id. El pedido 101 tiene 200 en Online y null en Store. El 102, null y 300. El 103, 600 y null.
```

La figura deja fuera status. Saldrían ocho filas, una por pedido, y no se suma nada. Quita antes las columnas que no necesites.

## Para recordar

Tres columnas bastan: la de las filas, la de los encabezados y la de los números.

Muchos null suelen avisar de que sobra una columna.

## Ejercicio

Un gimnasio apunta cada clase:

```datos
tablas:
  - nombre: 'clases'
    columnas: ['día', 'clase', 'personas']
    filas: [['lunes', 'yoga', 12], ['lunes', 'baile', 20], ['martes', 'yoga', 8], ['lunes', 'yoga', 10]]
descripcion: Cuatro clases. Lunes yoga 12, lunes baile 20, martes yoga 8 y lunes yoga 10.
```

Quieres una fila por día y una columna por clase.

1. ¿Qué columna eliges antes de pulsar Columna dinámica y cuál es la columna de valores?
2. ¿Qué sale en cada fila con Suma?
3. ¿Qué saldría en lunes y yoga si la función fuera el máximo (Max) en lugar de Suma?

### Solución

1. Eliges clase. La columna de valores es personas.
2. lunes: yoga 22 y baile 20. martes: yoga 8 y baile null.
3. 12, la clase con más gente de las dos del lunes.

---
titulo: Filtrar las filas de una consulta
orden: 30
busqueda: [remove columns, filter rows, filtrar filas, solo completados, filas filtradas]
ensena: filtrar-filas
terminos: [Filtrar filas, filtrar las filas de una consulta]
requiere: [analisis-de-datos/excel/power-query/pasos-aplicados, analisis-de-datos/excel/ordenar-y-filtrar/definicion]
referencia: https://support.microsoft.com/es-ES/Excel/filter-data-power-query
---

## Qué aprenderás

A cargar en la hoja solo las filas que te interesan.

## Para qué sirve

Vas a mandar la lista de pedidos completados. Si escondes los demás con el botón de filtro de la hoja, siguen ahí. Quien reciba el libro solo tiene que borrar el filtro para verlos.

## Idea intuitiva

Tapar no es colar. Si tapas con la mano la pulpa de un vaso de jugo, la pulpa sigue en el vaso. Si pasas el jugo por un colador, al vaso solo llega el jugo.

```datos
tablas:
  - nombre: 'filtro de la hoja: tapar'
    columnas: ['pedido', 'estado', 'en la hoja']
    filas: [[102, 'completed', 'se ve'], [103, 'cancelled', 'oculto'], [104, 'completed', 'se ve']]
    resaltar: {filas: [2]}
  - nombre: 'filtro de la consulta: colar'
    columnas: ['pedido', 'estado', 'en la hoja']
    filas: [[102, 'completed', 'se ve'], [104, 'completed', 'se ve']]
descripcion: Con el filtro de la hoja, el pedido 103, cancelled, sigue en la hoja pero oculto, resaltado. Con el filtro de la consulta, a la hoja solo llegan el 102 y el 104.
```

## Definición precisa

**Filtrar las filas de una consulta** (filter rows) es dejar pasar solo las que cumplen una condición. Las demás no llegan a la hoja donde cargas. En la tabla original siguen todas.

Se hace con la flecha ▾ del encabezado, y hay dos formas:

- Marcar los valores que quieres, como en la hoja.
- Elegir una condición, como «mayor o igual que 200». Con números está en Filtros de número (Number Filters); con fechas, en Filtros de fecha (Date Filters).

El filtro queda como un paso. Al actualizar, se aplica también a las filas nuevas.

## Ejemplo [1] · Preparar ventas

Vas a crear una segunda consulta con la misma tabla de origen.

1. En consultas.xlsx, en la hoja Sales, haz clic en A2 y pulsa Datos > De una tabla o rango.
2. En Nombre, cambia tSales por completados y pulsa Entrar.
3. Haz clic en la flecha ▾ de status (estado). Hay tres valores: cancelled (cancelado), completed (completado) y pending (pendiente). Deja marcado solo completed y pulsa Aceptar:

```interfaz
app: excel-filtro
resaltar: valores
valores:
  condiciones: 'Filtros de texto ▸'
  valores: ['☐ (Seleccionar todo)', '☐ cancelled', '☑ completed', '☐ pending']
  botones: ['Aceptar', 'Cancelar']
descripcion: El menú de filtro de status. En la lista de valores, resaltada, solo está marcado completed. cancelled y pending están sin marcar.
```

```interfaz
app: excel-editor-de-power-query
resaltar: [vista-previa, pasos, estado]
valores:
  cinta: ['Archivo', 'Inicio', 'Transformar', 'Agregar columna', 'Vista']
  boton: 'Cerrar y cargar'
  nombre: 'completados'
  pasos: ['Origen', 'Tipo cambiado', 'Filas filtradas']
  estado: '9 columnas, 6 filas'
elegir: {cinta: 'Inicio', pasos: 'Filas filtradas'}
vista:
  columnas: {order_id: entero, status: texto, amount: entero}
  filas:
    - [101, 'completed', 200]
    - [102, 'completed', 300]
    - [104, 'completed', 300]
    - [105, 'completed', 100]
    - [106, 'completed', 200]
    - [108, 'completed', 100]
descripcion: 'El editor con la consulta completados y un paso nuevo, Filas filtradas. La vista previa muestra seis pedidos, todos completed: 101, 102, 104, 105, 106 y 108. Abajo dice 9 columnas, 6 filas.'
```

4. En Inicio, pulsa Cerrar y cargar.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: consultas.xlsx - Excel
  barra-de-formulas: 'completed'
  pestanas: ['pedidos', 'completados', 'Sales', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['order_id', 'order_date', 'customer_id', 'product_id', 'quantity', 'unit_price', 'status', 'channel', 'amount']
    - ['101', '05/01/2026', 'C1', 'P1', '2', '100', 'completed', 'Online', '200']
    - ['102', '10/01/2026', 'C2', 'P2', '1', '300', 'completed', 'Store', '300']
    - ['104', '02/02/2026', 'C3', 'P1', '3', '100', 'completed', 'Online', '300']
    - ['105', '05/02/2026', 'C2', 'P3', '2', '50', 'completed', 'Store', '100']
    - ['106', '05/02/2026', 'C1', 'P3', '4', '50', 'completed', 'Online', '200']
    - ['108', '15/02/2026', 'C3', 'P3', '2', '50', 'completed', 'Online', '100']
  pestana: completados
  mostrar: G1:I7
  seleccionar: G2
  tabla: A1:I7
descripcion: La hoja nueva completados. Se ven status, channel y amount de seis pedidos, todos completed. Los importes son 200, 300, 300, 100, 200 y 100.
```

La hoja nueva tiene 6 filas y 9 columnas; aquí se ven las tres últimas. Faltan los pedidos 103 y 107, y sus filas no están ocultas: no han llegado. Los seis importes suman 1200.

```interfaz
app: excel-consultas-y-conexiones
resaltar: lista
valores:
  pestanas-del-panel: ['Consultas', 'Conexiones']
  lista: ['pedidos · 8 filas cargadas.', 'completados · 6 filas cargadas.']
elegir: {pestanas-del-panel: 'Consultas'}
descripcion: El panel Consultas y conexiones con dos consultas. pedidos tiene 8 filas cargadas y completados tiene 6.
```

Las dos consultas leen la misma tabla y cada una tiene sus pasos. tSales sigue con sus 8 pedidos.

Si miras order_date (fecha del pedido), las fechas vuelven a llevar 0:00. El tipo lo cambiaste en pedidos, y esta consulta tiene sus propios pasos. En la ficha siguiente quitarás esa columna.

## Comprueba

Imagina, sin tocar la hoja, que el pedido 107, de 300, pasa de pending a completed en tSales y pulsas Actualizar todo. ¿Cuántas filas tendrá la hoja completados, y cuánto sumarán sus importes?

### Respuesta

7 filas y 1200 + 300 = 1500. El paso no guardó una lista de pedidos. Guardó la condición, y ahora el 107 la cumple.

## Error frecuente

Escribir el valor con otra mayúscula. Para una consulta son dos valores distintos, aunque el filtro de la hoja los trate igual:

```datos
tablas:
  - nombre: 'filtro: solo completed'
    columnas: ['escrito', '¿pasa?']
    filas: [['completed', 'sí'], ['Completed', 'no']]
    resaltar: {filas: [2]}
descripcion: Con el filtro que deja pasar solo completed, escrito en minúsculas, un pedido con completed pasa y uno con Completed, con mayúscula inicial, no.
```

Mira la lista de valores del menú. Si aparecen los dos, marca los dos.

## Nota

Con miles de filas, el menú no muestra todos los valores y tiene un botón Cargar más (Load more). También puedes usar una condición y escribir tú el valor.

## Para recordar

Antes de enviar un libro, mira qué lleva en las demás hojas.

¿Faltan filas en la hoja? Mira si hay un paso de filtro.

## Ejercicio

Un gimnasio tiene cinco socios con estas cuotas:

```datos
tablas:
  - nombre: 'cuotas'
    columnas: ['socio', 'cuota']
    filas: [['Ana', 20], ['Luis', 35], ['Marta', 50], ['Leo', 35], ['Eva', 10]]
descripcion: 'Cuotas de cinco socios: Ana 20, Luis 35, Marta 50, Leo 35 y Eva 10.'
```

En una consulta filtras cuota con la condición «mayor o igual que 35» y cargas.

1. ¿Qué socios llegan a la hoja y cuánto suman sus cuotas?
2. ¿Dónde están los demás?
3. Al mes siguiente la cuota de Ana sube a 40. ¿Cuántas filas hay después de actualizar?

### Solución

1. Luis, Marta y Leo: 35 + 50 + 35 = 120. El 35 cuenta, porque la condición dice «o igual».
2. En la tabla original, que no ha cambiado. En la hoja cargada no están, ni siquiera ocultos.
3. 4 filas. 40 es mayor que 35, así que Ana también pasa.

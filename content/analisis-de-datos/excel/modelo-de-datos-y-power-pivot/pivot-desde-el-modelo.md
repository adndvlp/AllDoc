---
titulo: Tabla dinámica del modelo
orden: 50
busqueda: [pivot model, distinct count, pivot desde el modelo, varias tablas en una tabla dinámica, resumir con varias tablas]
ensena: tabla-dinamica-del-modelo
terminos: [tabla dinámica del modelo]
requiere: [analisis-de-datos/excel/tablas-dinamicas/definicion, analisis-de-datos/excel/tablas-dinamicas/actualizar-y-cambiar-origen, analisis-de-datos/excel/modelo-de-datos-y-power-pivot/esquema-estrella]
referencia: https://support.microsoft.com/es-ES/Excel/use-multiple-tables-to-create-a-pivottable-in-excel
---

## Qué aprenderás

A hacer un resumen que usa columnas de varias tablas a la vez.

## Para qué sirve

La pregunta sigue pendiente: ¿cuánto se pidió en cada país? El importe está en tSales y el país, en tCustomers. Una tabla dinámica normal lee una sola tabla, así que no puede contestar.

## Idea intuitiva

En un restaurante, cada silla tiene un número. En la caja queda desde qué silla se pagó y cuánto. En el plano de la sala está en qué mesa va cada silla. Para saber cuánto dejó cada mesa hacen falta las dos listas.

```datos
tablas:
  - nombre: 'caja'
    columnas: ['silla', 'importe']
    filas: [[1, 10], [2, 15], [1, 5], [3, 20]]
  - nombre: 'plano'
    columnas: ['silla', 'mesa']
    filas: [[1, 'A'], [2, 'B'], [3, 'A']]
  - nombre: 'por mesa'
    columnas: ['mesa', 'suma']
    filas: [['A', 35], ['B', 15]]
operacion: buscar la mesa de cada silla y sumar los importes de cada mesa
descripcion: La caja tiene cuatro pagos. Silla 1, 10. Silla 2, 15. Silla 1, 5. Silla 3, 20. En el plano, las sillas 1 y 3 van en la mesa A y la 2 en la B. El resumen por mesa da 35 para la A y 15 para la B.
```

## Definición precisa

Una **tabla dinámica del modelo** lee todo el modelo de datos en lugar de una sola tabla. Su panel muestra todas las tablas, y puedes usar columnas de cualquiera de ellas.

- Para agrupar, usa columnas de las tablas de dimensiones.
- Para sumar o contar, usa columnas de la tabla de hechos.

Excel sigue las relaciones: por cada pedido, toma su customer_id, busca al cliente en tCustomers y suma el importe en el grupo de su país.

## Ejemplo [1] · Ventas por país

1. En modelo.xlsx, haz clic en la hoja de ventas (Sales). En la pestaña Insertar (Insert), pulsa la flecha de Tabla dinámica y elige Del modelo de datos (From Data Model):

```interfaz
app: excel-menu
resaltar: [boton, lista]
valores:
  cinta: ['Archivo', 'Inicio', 'Insertar', 'Fórmulas', 'Datos']
  boton: 'Tabla dinámica ▾'
  lista: ['De una tabla o rango', 'Del modelo de datos']
elegir: {cinta: 'Insertar', lista: 'Del modelo de datos'}
descripcion: La pestaña Insertar elegida en la cinta. Debajo, resaltados, el botón Tabla dinámica y su lista, con la opción Del modelo de datos elegida.
```

Las palabras cambian un poco con la versión. Si tu botón no tiene flecha, púlsalo. En el cuadro que se abre, elige la opción de leer el modelo (Usar el modelo de datos de este libro, Use this workbook's Data Model).

2. Elige que el resumen vaya a una hoja nueva (Nueva hoja de cálculo, New Worksheet) y confirma (Aceptar, OK). Haz doble clic en la pestaña de la hoja nueva, escribe Países y pulsa Entrar.
3. En el panel Campos de tabla dinámica (PivotTable Fields), cada tabla tiene un triángulo. Púlsalo para ver sus columnas. Si falta alguna tabla, haz clic en Todos (All), arriba en el panel.
4. En tCustomers, marca el cuadrito de country (país). En tSales, marca el de amount (importe). Baja por la lista para encontrarlos:

```interfaz
app: excel-campos-de-tabla-dinamica
resaltar: [filas, valores]
valores:
  pestanas-del-panel: ['Activo', 'Todos']
  campos: ['▸ tCalendar', '▾ tCustomers', '☐ customer_id', '☐ name', '☑ country', '▸ tProducts', '▾ tSales', '☐ customer_id', '☑ amount']
  filas: 'country'
  valores: 'Suma de amount'
elegir: {pestanas-del-panel: 'Todos'}
descripcion: El panel Campos de tabla dinámica con la pestaña Todos elegida. tCalendar y tProducts están cerradas. En tCustomers está marcado country y en tSales, amount. Abajo, Filas tiene country y Valores tiene Suma de amount.
```

La figura muestra solo dos columnas de tSales.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: modelo.xlsx - Excel
  barra-de-formulas: 'Mexico'
  pestanas: ['Países', 'Sales', 'Calendar', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['Etiquetas de fila', 'Suma de amount']
    - ['Mexico', '1400']
    - ['Spain', '400']
    - ['(en blanco)', '300']
    - ['Total general', '2100']
  desde: A3
  pestana: Países
  mostrar: A3:B7
  seleccionar: A4
  dinamica: A3:B7
descripcion: La hoja Países con la tabla dinámica en A3:B7. Mexico suma 1400, Spain 400 y (en blanco) 300. El total general es 2100.
```

Estos son los importes que Excel ha juntado:

```datos
tablas:
  - nombre: 'importes por cliente'
    columnas: ['cliente', 'país', 'suma']
    filas: [['Ana', 'Mexico', 1000], ['Luis', 'Mexico', 400], ['Eva', 'Mexico', 0], ['Marta', 'Spain', 400], ['Leo', '(vacío)', 300]]
descripcion: Ana, de Mexico, suma 1000. Luis, de Mexico, 400. Eva, de Mexico, 0. Marta, de Spain, 400. Leo, sin país, 300.
```

- Mexico suma 1400: los 1000 de Ana y los 400 de Luis. Eva no ha pedido nada.
- (en blanco) reúne los importes que no tienen país: el pedido de Leo. Ahí iría también un pedido con un código que no estuviera en tCustomers. Esta fila puede salir arriba o abajo, según la versión.
- Están los ocho pedidos, con cualquier estado: completados, pendientes y cancelados.

No has copiado ninguna columna ni has escrito ninguna fórmula. Eso sí, el resumen no cambia solo cuando corriges una hoja. Haz clic con el botón derecho en él y elige Actualizar (Refresh), como en la ficha «Actualizar y cambiar origen».

Guarda el libro: la ficha siguiente usa la hoja Países.

## Comprueba

Imagina, sin tocar la hoja, que quitas country y marcas category (categoría), de tProducts. ¿Qué grupos salen y cuánto suma cada uno? Estos son los importes por producto:

```datos
tablas:
  - nombre: 'importes por producto'
    columnas: ['producto', 'category', 'suma']
    filas: [['P1', 'Electronics', 500], ['P2', 'Electronics', 1200], ['P3', 'Accessories', 400]]
descripcion: P1 es de Electronics y suma 500. P2 es de Electronics y suma 1200. P3 es de Accessories y suma 400.
```

### Respuesta

Dos grupos. Electronics suma 1700, que es 500 + 1200, y Accessories, 400. El total general sigue siendo 2100, porque son los mismos pedidos separados de otra manera.

## Error frecuente

Usar dos tablas que no están unidas. Excel no sabe qué pedido va con qué país y pone el total entero en todas las filas:

```datos
tablas:
  - nombre: 'suma de amount'
    columnas: ['país', 'sin unir', 'unidas']
    filas: [['Mexico', 2100, 1400], ['Spain', 2100, 400], ['(en blanco)', 2100, 300]]
    resaltar: {columnas: ['sin unir']}
descripcion: Sin la relación, Mexico, Spain y (en blanco) muestran 2100 cada uno. Con la relación, muestran 1400, 400 y 300. La columna sin unir está resaltada.
```

El panel suele avisar de que pueden hacer falta relaciones entre tablas. Si ves el mismo número repetido en todas las filas, crea la relación que falta en Datos > Relaciones.

## Nota

También puedes empezar por una sola tabla. En el cuadro Tabla dinámica de una tabla o rango, marca el cuadrito Agregar estos datos al Modelo de datos (Add this data to the Data Model). La tabla entra en el modelo y el resumen puede usar las demás.

## Para recordar

Los nombres vienen de las puntas de la estrella. Los números vienen del centro.

¿Todas las filas dicen lo mismo? Mira el diagrama: falta una línea.

## Ejercicio

Una biblioteca tiene estas dos tablas, unidas por la columna socio. Haces una tabla dinámica del modelo con barrio en Filas y la suma de días en Valores.

```datos
tablas:
  - nombre: 'préstamos'
    columnas: ['socio', 'días']
    filas: [[7, 12], [12, 14], [7, 8], [30, 5]]
  - nombre: 'socios'
    columnas: ['socio', 'barrio']
    filas: [[7, 'Norte'], [12, 'Sur'], [15, 'Norte']]
descripcion: Cuatro préstamos. Socio 7, 12 días. Socio 12, 14 días. Socio 7, 8 días. Socio 30, 5 días. Tres socios. El 7 es de Norte, el 12 de Sur y el 15 de Norte. El 30 no está en la lista de socios.
```

1. ¿Cuánto sale en Norte y en Sur?
2. El socio 30 no está en la tabla de socios. ¿Dónde van sus 5 días?
3. ¿Cuánto vale el total general? ¿Qué aporta el socio 15?

### Solución

1. Norte, 20: los dos préstamos del socio 7, 12 + 8. Sur, 14.
2. En una fila (en blanco), porque Excel no encuentra su barrio.
3. Son 39 días: 20 + 14 + 5. El socio 15 no aporta nada, porque no tiene préstamos.

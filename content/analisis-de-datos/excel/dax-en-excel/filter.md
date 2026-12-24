---
titulo: FILTER en DAX
orden: 90
busqueda: [filter table, condiciones DAX, FILTER, filtrar una tabla en una medida, dos condiciones en DAX]
ensena: filter-en-dax
terminos: [FILTER en DAX, FILTER de DAX]
requiere: [analisis-de-datos/excel/dax-en-excel/sumx, analisis-de-datos/excel/dax-en-excel/calculate, analisis-de-datos/excel/dax-en-excel/countrows]
referencia: https://learn.microsoft.com/es-es/dax/filter-function-dax
---

## Qué aprenderás

A quedarte, dentro de una medida, solo con las filas que cumplen las condiciones que tú escribas.

## Para qué sirve

Quieres saber cuánto suman los pedidos completados que son grandes, de 300 o más. Hay que mirar cada pedido, ver si cumple las dos cosas y sumar solo los que pasan.

Con CALCULATE escribes condiciones sencillas, cada una sobre una columna. Pero hay condiciones que juntan dos columnas de la misma fila, como el precio entre los metros de una casa. Para esas hay que mirar las filas una a una, y eso lo hace FILTER en DAX. Empezarás por los pedidos, que puedes comprobar a mano.

## Idea intuitiva

FILTER en DAX es un colador: entra una tabla y sale otra con menos filas.

En una frutería apartan las manzanas para la vitrina: tienen que ser rojas y pesar 150 gramos o más. Miran una por una. Las que cumplen las dos cosas van a la vitrina, y las otras, no.

```datos
tablas:
  - nombre: 'manzanas'
    columnas: ['color', 'gramos', 'pasa']
    filas: [['roja', 180, 'sí'], ['verde', 200, 'no'], ['roja', 120, 'no'], ['roja', 150, 'sí']]
    resaltar: {filas: [1, 4]}
descripcion: Una manzana roja de 180 gramos pasa. Una verde de 200, no. Una roja de 120, no. Una roja de 150, sí. Las dos que pasan están resaltadas.
```

## Definición precisa

**FILTER en DAX** recorre una tabla fila por fila y devuelve otra tabla, solo con las filas que cumplen una condición:

```dax
FILTER(tabla, condición)
```

- Es un iterador, como SUMX. Recorre las filas que deja el contexto de filtro, y dentro de la condición el nombre de una columna da el valor de esa fila.
- La condición puede usar varias columnas de la fila, y también una cuenta con ellas.
- `&&` une dos condiciones y significa «y»: se tienen que cumplir las dos.
- El resultado es una tabla, no un número. Se pone dentro de una función que la use, como SUMX para sumar o COUNTROWS para contar.

Se llama igual que la función FILTER de la hoja, pero aquella escribe las filas en las celdas. Esta no enseña nada: las pasa a la función que la rodea.

## Ejemplo [1] · Sumar completados grandes

1. En modelo.xlsx, crea esta medida en la tabla tSales (ventas), como en la ficha «Medida de DAX»:

```dax
Ventas grandes := SUMX(FILTER(tSales, tSales[status] = "completed" && tSales[amount] >= 300), tSales[amount])
```

Léela de dentro afuera:

- FILTER deja los pedidos con status (estado) igual a completed (completado) y con amount (importe) de 300 o más. `>=` es «mayor o igual».
- SUMX recorre esos pedidos y suma su importe.

2. En la hoja Canales, haz clic en la tabla dinámica. En el panel, deja marcada channel (canal) y quita la marca de todas las medidas. Después marca Ventas y Ventas grandes, en ese orden:

```interfaz
app: excel-campos-de-tabla-dinamica
resaltar: [filas, valores]
valores:
  pestanas-del-panel: ['Activo', 'Todos']
  campos: ['▸ tCalendar', '▸ tCustomers', '▸ tProducts', '▾ tSales', '☑ channel', '☐ fx Importe total', '☑ fx Ventas', '☑ fx Ventas grandes']
  filas: 'channel'
  valores: ['Ventas', 'Ventas grandes']
elegir: {pestanas-del-panel: 'Todos'}
descripcion: El panel Campos de tabla dinámica. En tSales están marcados channel, Ventas y Ventas grandes. Importe total no está marcada. Abajo, Filas tiene channel y Valores, Ventas y Ventas grandes.
```

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: modelo.xlsx - Excel
  barra-de-formulas: '300'
  pestanas: ['Canales', 'Países', 'Sales', 'Calendar', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['Etiquetas de fila', 'Ventas', 'Ventas grandes']
    - ['Online', '800', '300']
    - ['Store', '400', '300']
    - ['Total general', '1200', '600']
  desde: A3
  pestana: Canales
  mostrar: A3:C6
  seleccionar: C4
  dinamica: A3:C6
descripcion: La hoja Canales. Online, 800 en ventas y 300 en ventas grandes. Store, 400 y 300. Total general, 1200 y 600.
```

En la celda del total, FILTER mira los ocho pedidos y solo pasan dos:

```datos
tablas:
  - nombre: 'los ocho pedidos'
    columnas: ['pedido', 'status', 'amount', 'pasa']
    filas: [[101, 'completed', 200, 'no'], [102, 'completed', 300, 'sí'], [103, 'cancelled', 600, 'no'], [104, 'completed', 300, 'sí'], [105, 'completed', 100, 'no'], [106, 'completed', 200, 'no'], [107, 'pending', 300, 'no'], [108, 'completed', 100, 'no']]
    resaltar: {filas: [2, 4]}
descripcion: 101, completado, 200, no. 102, completado, 300, sí. 103, cancelado, 600, no. 104, completado, 300, sí. 105, completado, 100, no. 106, completado, 200, no. 107, pendiente, 300, no. 108, completado, 100, no. Están resaltados el 102 y el 104.
```

- El 103 es el más grande, pero está cancelado. El 107 llega a 300, pero está pendiente.
- En la celda de Online, FILTER mira solo los cinco pedidos de ese canal, y pasa el 104. En la de Store mira tres, y pasa el 102. Por eso cada canal suma 300.

Guarda el libro.

## Comprueba

Imagina, sin tocar la medida, que cambias 300 por 200 en la fórmula. ¿Qué pedidos pasan? ¿Cuánto dan Online, Store y el total?

### Respuesta

Pasan cuatro: 101, 102, 104 y 106. Online da 700, que es 200 + 300 + 200. Store da 300. El total es 1000.

## Error frecuente

Escribir una medida solo con FILTER:

```dax
Grandes := FILTER(tSales, tSales[amount] >= 300)
```

La medida queda en error. Una celda del resumen necesita un número, y FILTER le da una tabla de varias filas y columnas. Di qué quieres hacer con esas filas, por ejemplo contarlas:

```dax
Grandes := COUNTROWS(FILTER(tSales, tSales[amount] >= 300))
```

## Nota

Las dos condiciones de Ventas grandes miran una columna cada una, así que también vale CALCULATE con dos filtros:

```dax
Ventas grandes := CALCULATE([Importe total], tSales[status] = "completed", tSales[amount] >= 300)
```

Da los mismos números, es más corto y suele ser más rápido cuando hay muchas filas. Deja FILTER para las condiciones que mezclan columnas, como la del ejercicio.

## Para recordar

FILTER elige. Otra función tiene que contar, sumar o promediar lo elegido.

## Ejercicio

Una inmobiliaria tiene la tabla tCasas en su modelo:

```datos
tablas:
  - nombre: 'tCasas'
    columnas: ['casa', 'metros', 'precio']
    filas: [['A', 50, 6000], ['B', 80, 7200], ['C', 40, 3200], ['D', 100, 9000]]
descripcion: Cuatro casas. A, 50 metros y precio 6000. B, 80 y 7200. C, 40 y 3200. D, 100 y 9000.
```

Busca casas de 50 metros o más que cuesten menos de 100 por metro. Quieres dos medidas:

```datos
tablas:
  - nombre: 'las medidas que quieres'
    columnas: ['nombre', 'qué da']
    filas: [['Cuántas casas', 'cuántas cumplen'], ['Precio total', 'la suma de precios']]
descripcion: Dos medidas. Cuántas casas da cuántas cumplen las condiciones. Precio total da la suma de sus precios.
```

1. Escribe la condición y di qué casas la cumplen.
2. Escribe la medida que cuenta esas casas. ¿Cuánto da?
3. Escribe la que suma sus precios. ¿Cuánto da?

### Solución

1. La condición es `tCasas[metros] >= 50 && tCasas[precio] / tCasas[metros] < 100`. La cumplen B y D, que salen a 90 por metro. A sale a 120, y C solo tiene 40 metros.
2. Da 2:

```dax
Cuántas casas := COUNTROWS(FILTER(tCasas, tCasas[metros] >= 50 && tCasas[precio] / tCasas[metros] < 100))
```

3. Da 16200, que es 7200 + 9000:

```dax
Precio total := SUMX(FILTER(tCasas, tCasas[metros] >= 50 && tCasas[precio] / tCasas[metros] < 100), tCasas[precio])
```

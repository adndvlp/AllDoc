---
titulo: Columna calculada del modelo
orden: 20
busqueda: [calculated column, row context, columnas calculadas, agregar columna, columna nueva en Power Pivot]
ensena: columna-calculada-del-modelo
terminos: [columna calculada del modelo, columnas calculadas del modelo]
requiere: [analisis-de-datos/excel/dax-en-excel/medida, analisis-de-datos/excel/tablas-de-excel/columna-calculada-y]
referencia: https://support.microsoft.com/es-es/excel/calculated-columns-in-power-pivot
---

## Qué aprenderás

A añadir a una tabla del modelo una columna que se rellena sola con una fórmula.

## Para qué sirve

En tSales, la tabla de ventas, el importe de cada pedido ya viene hecho. Muchas listas no lo traen: solo dicen cuántas unidades se pidieron y a qué precio. Te falta un dato en cada fila, y no quieres tocar la hoja, porque es la que otras personas rellenan.

## Idea intuitiva

Una columna calculada del modelo añade un dato a cada fila, hecho con los datos que la fila ya tiene.

Es como tomar una lista de la compra y escribir a lápiz, al margen, cuánto cuesta cada línea. La lista original no cambia.

```datos
tablas:
  - nombre: 'lista de la compra'
    columnas: ['producto', 'kilos', 'precio', 'margen']
    filas: [['arroz', 2, 3, 6], ['papas', 5, 2, 10], ['queso', 1, 9, 9]]
    resaltar: {columnas: [margen]}
descripcion: Tres líneas. Arroz, 2 kilos a 3, al margen 6. Papas, 5 kilos a 2, al margen 10. Queso, 1 kilo a 9, al margen 9. La columna margen está resaltada.
```

## Definición precisa

Una **columna calculada del modelo** (calculated column) es una columna que añades a una tabla del modelo de datos con una sola fórmula de DAX. Excel la calcula en cada fila de esa tabla y guarda los resultados en el modelo.

- La fórmula se escribe una vez y vale para todas las filas.
- La hoja no cambia. La columna nueva solo está en el modelo.
- Los resultados se recalculan cuando cambian los datos, no cuando cambias los campos del resumen.
- Como cada fila tiene su valor, puede ir también en Filas, en Columnas o en Filtros. Una medida solo puede ir en Valores.

## Ejemplo [1] · Calcular importe

1. En modelo.xlsx, pulsa Power Pivot > Administrar (Manage). Abajo, haz clic en la pestaña tSales.
2. Ve hasta la última columna, a la derecha del todo. Está vacía y se llama Agregar columna (Add Column). Haz clic en su primera casilla.
3. Escribe esta fórmula en la barra de fórmulas y pulsa Entrar:

```dax
=tSales[quantity] * tSales[unit_price]
```

- `tSales[quantity]` es la cantidad de unidades del pedido.
- `tSales[unit_price]` es el precio de cada unidad.
- Aquí no hay nombre ni `:=`. La fórmula empieza por `=`, y el nombre se pone aparte.

4. La columna se rellena entera y se llama Columna calculada 1 (Calculated Column 1). Haz doble clic en ese nombre, escribe `importe_linea` y pulsa Entrar.

### Resultado

```interfaz
app: excel-power-pivot
resaltar: datos
valores:
  cinta: ['Archivo', 'Inicio', 'Diseñar', 'Avanzadas']
  barra-de-formulas: '=tSales[quantity] * tSales[unit_price]'
  tablas: ['tSales', 'tCustomers', 'tProducts', 'tCalendar']
elegir: {cinta: 'Inicio', tablas: 'tSales'}
vista:
  columnas: {quantity: entero, unit_price: entero, importe_linea: entero}
  filas:
    - [2, 100, 200]
    - [1, 300, 300]
    - [2, 300, 600]
    - [3, 100, 300]
    - [2, 50, 100]
    - [4, 50, 200]
    - [1, 300, 300]
    - [2, 50, 100]
descripcion: La ventana de Power Pivot con los ocho pedidos de tSales y la columna nueva, importe_linea. En orden, 2 por 100, 200. 1 por 300, 300. 2 por 300, 600. 3 por 100, 300. 2 por 50, 100. 4 por 50, 200. 1 por 300, 300. 2 por 50, 100. En la barra de fórmulas está =tSales[quantity] * tSales[unit_price].
```

La figura muestra solo las dos columnas que usa la fórmula y la nueva.

- En la primera fila, 2 unidades a 100 son 200. En la segunda, 1 a 300 son 300. Cada fila usa sus propios números.
- Los ocho resultados son los mismos que ya tenía la columna amount (importe). Así compruebas que la fórmula está bien.
- En la hoja de ventas (Sales) no ha aparecido nada. En el panel de una tabla dinámica del modelo, en cambio, `importe_linea` sale entre las columnas de tSales.

Cierra la ventana de Power Pivot y guarda el libro.

## Comprueba

Imagina que añades a tSales otra columna, llamada talla, con esta fórmula:

```dax
=IF(tSales[amount] >= 300, "grande", "normal")
```

```datos
tablas:
  - nombre: 'importes de tSales'
    columnas: ['order_id', 'amount']
    filas: [[101, 200], [102, 300], [103, 600], [104, 300], [105, 100], [106, 200], [107, 300], [108, 100]]
descripcion: Los importes de los ocho pedidos. 101, 200. 102, 300. 103, 600. 104, 300. 105, 100. 106, 200. 107, 300. 108, 100.
```

Después haces una tabla dinámica del modelo con la columna y la medida Importe total:

```interfaz
app: excel-campos-de-tabla-dinamica
resaltar: [filas, valores]
valores:
  pestanas-del-panel: ['Activo', 'Todos']
  campos: ['▾ tSales', '☑ talla', '☑ fx Importe total']
  filas: 'talla'
  valores: 'Importe total'
elegir: {pestanas-del-panel: 'Todos'}
descripcion: El panel Campos de tabla dinámica, recortado. En tSales están marcadas la columna talla y la medida Importe total. Filas tiene talla y Valores tiene Importe total.
```

¿Qué filas salen y cuánto suma cada una? ¿Podrías poner la medida Importe total en Filas?

### Respuesta

Dos filas. grande suma 1500: 300 + 600 + 300 + 300. normal suma 600: 200 + 100 + 200 + 100.

La medida Importe total no puede ir en Filas, porque no guarda un valor en cada pedido. Solo existe cuando hay un grupo que sumar.

## Error frecuente

Escribir la fórmula como en una tabla de la hoja, con la arroba:

```dax
=[@quantity] * [@unit_price]
```

En la hoja, `@` significa «esta fila». DAX no usa ese signo y Power Pivot no acepta la fórmula. Quita las arrobas y pon delante el nombre de la tabla: tSales[quantity].

## Nota

Los resultados ocupan sitio en el libro, y más cuantas más filas tiene la tabla. El total de importe_linea también se puede sacar con una medida, sin guardar la columna. Lo harás más adelante, en este mismo grupo de fichas.

## Para recordar

¿Quieres agrupar o filtrar por ese dato? Columna. ¿Solo quieres verlo sumado? Medida.

## Ejercicio

Un taller tiene en su modelo la tabla tTrabajos:

```datos
tablas:
  - nombre: 'tTrabajos'
    columnas: ['trabajo', 'horas', 'piezas']
    filas: [['frenos', 2, 40], ['luces', 1, 15], ['motor', 6, 120]]
descripcion: Tres trabajos. Frenos, 2 horas y 40 en piezas. Luces, 1 hora y 15 en piezas. Motor, 6 horas y 120 en piezas.
```

Cada hora de trabajo se cobra a 20. Las piezas ya están en dinero.

1. Escribe la fórmula de una columna que dé lo que se cobra por cada trabajo.
2. ¿Qué valor sale en cada fila?
3. Quieres un resumen con las filas «corto», hasta 2 horas, y «largo». ¿Columna o medida? Escríbela.

### Solución

1. `=tTrabajos[horas] * 20 + tTrabajos[piezas]`
2. frenos, 80: 2 × 20 + 40. luces, 35: 1 × 20 + 15. motor, 240: 6 × 20 + 120.
3. Una columna, porque va en Filas. frenos y luces son cortos; motor, largo.

```dax
=IF(tTrabajos[horas] <= 2, "corto", "largo")
```

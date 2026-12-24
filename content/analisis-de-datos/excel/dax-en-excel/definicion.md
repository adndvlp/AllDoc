---
titulo: DAX en Excel
orden: 10
busqueda: [DAX, medida, contexto de filtro, fórmulas de Power Pivot, área de cálculo, data analysis expressions]
ensena: dax
terminos: [DAX]
requiere: [analisis-de-datos/excel/modelo-de-datos-y-power-pivot/ventana-de-power-pivot, analisis-de-datos/excel/modelo-de-datos-y-power-pivot/pivot-desde-el-modelo, analisis-de-datos/excel/tablas-de-excel/referencias-estructuradas]
referencia: https://learn.microsoft.com/es-es/dax/dax-overview
---

## Qué aprenderás

A escribir en el modelo de datos una fórmula tuya, con un nombre y sin celdas.

## Para qué sirve

Tu tabla dinámica del modelo suma los importes de cada país o cuenta sus clientes. Pero quieres saber a cuánto sale cada unidad, y para eso hay que dividir una suma entre otra. El panel Campos de tabla dinámica (PivotTable Fields) no ofrece esa cuenta.

Hace falta una fórmula. Pero el modelo no tiene celdas: ¿dónde se escribe, y cómo se le dice qué tiene que sumar?

## Idea intuitiva

DAX es la manera de escribir cuentas dentro del modelo. No señala celdas: llama a las tablas y a las columnas por su nombre.

Es como pedir algo en una cocina ajena. «Lo de los cajones 1 y 2» se queda corto si mañana hay cubiertos también en el 3. «Los cubiertos» vale siempre. Lo mismo le pasa a I2:I9 cuando llega un pedido nuevo.

```datos
tablas:
  - nombre: 'pedir lo mismo'
    columnas: ['por el sitio', 'por el nombre']
    filas: [['cajones 1 y 2', 'los cubiertos'], ['I2:I9', 'tSales[amount]']]
    resaltar: {columnas: ['por el nombre']}
descripcion: Dos maneras de pedir lo mismo. Por el sitio, los cajones 1 y 2 y el rango I2:I9. Por el nombre, los cubiertos y tSales[amount]. La columna por el nombre está resaltada.
```

## Definición precisa

**DAX** (Data Analysis Expressions, expresiones de análisis de datos) es el lenguaje de las fórmulas del modelo de datos. Un lenguaje es aquí un grupo de palabras y de reglas para escribir fórmulas.

- Se parece a lo que ya escribes en una hoja: una función, paréntesis y argumentos.
- Nombra columnas y tablas, no celdas sueltas. No entiende direcciones como I2.
- Una columna se escribe con el nombre de su tabla delante: tSales[amount].
- Las funciones se llaman siempre en inglés, aunque tu Excel esté en español. Muchas ya las conoces, como SUM.

## Ejemplo [1] · Crear medida

Una fórmula con nombre, guardada en el modelo, se llama medida. La primera que vas a escribir suma los importes de todos los pedidos.

1. Abre modelo.xlsx. En la pestaña Power Pivot de la cinta, pulsa Administrar (Manage). En la ventana que se abre, haz clic abajo en la pestaña tSales, la tabla de ventas.
2. Debajo de los datos hay unas filas vacías. Es el Área de cálculo (Calculation Area). Si no la ves, pulsa Área de cálculo en la pestaña Inicio (Home) de esa ventana.
3. Haz clic en una casilla vacía de esa área, da igual cuál, y escribe esta fórmula. Lo que escribes sale arriba, en la barra de fórmulas:

```dax
Importe total := SUM(tSales[amount])
```

- `Importe total` es el nombre que le pones a la cuenta. Puede tener espacios.
- `:=`, dos puntos y un igual, separa el nombre de la fórmula.
- `SUM` suma una columna. En una hoja en español la llamas SUMA; aquí, no.
- `tSales[amount]` es la columna amount (importe) de la tabla tSales.

4. Pulsa Entrar.

### Resultado

```interfaz
app: excel-power-pivot
resaltar: [barra-de-formulas, area-de-calculo]
valores:
  cinta: ['Archivo', 'Inicio', 'Diseñar', 'Avanzadas']
  barra-de-formulas: 'Importe total := SUM(tSales[amount])'
  area-de-calculo: ['Importe total: 2100']
  tablas: ['tSales', 'tCustomers', 'tProducts', 'tCalendar']
elegir: {cinta: 'Inicio', tablas: 'tSales', area-de-calculo: 'Importe total: 2100'}
vista:
  columnas: {order_id: entero, customer_id: texto, amount: entero}
  filas:
    - [101, 'C1', 200]
    - [102, 'C2', 300]
    - [103, 'C1', 600]
    - [104, 'C3', 300]
    - [105, 'C2', 100]
    - [106, 'C1', 200]
    - [107, 'C4', 300]
    - [108, 'C3', 100]
descripcion: 'La ventana de Power Pivot con los ocho pedidos de tSales. Resaltadas, la barra de fórmulas, con Importe total := SUM(tSales[amount]), y el área de cálculo, debajo de los datos, con Importe total: 2100. Abajo, la pestaña tSales está elegida entre las cuatro tablas.'
```

La figura muestra 3 de las 9 columnas.

2100 es la suma de los ocho importes: 200 + 300 + 600 + 300 + 100 + 200 + 300 + 100. Junto al número, Power Pivot escribe el nombre de la cuenta.

La fórmula no está en ninguna hoja. Está en el modelo, y por eso podrá usarla cualquier tabla dinámica del modelo. Lo harás en la ficha siguiente.

Cierra la ventana de Power Pivot y guarda el libro.

## Comprueba

Imagina que escribes estas dos fórmulas en el área de cálculo de tProducts, la tabla de productos. ¿Qué sale en cada una?

```dax
Catálogo := SUM(tProducts[price])
Prueba := SUM(C2:C4)
```

```datos
tablas:
  - nombre: 'tProducts'
    columnas: ['product_name', 'price']
    filas: [['Mouse', 100], ['Monitor', 300], ['Cable', 50]]
descripcion: Tres productos con su precio. Mouse, 100. Monitor, 300. Cable, 50.
```

### Respuesta

Catálogo da 450, que es 100 + 300 + 50. Prueba da un error, porque C2:C4 son celdas de una hoja y DAX solo conoce tablas y columnas.

## Error frecuente

Escribir la función en español:

```dax
Importe total := SUMA(tSales[amount])
```

En una hoja en español, la función SUMA existe. DAX no tiene ninguna con ese nombre. Power Pivot avisa de que no la reconoce y la medida queda en error. Haz clic en ella, cambia SUMA por SUM en la barra de fórmulas y pulsa Entrar.

## Nota

En algunos países, las fórmulas de Excel separan los argumentos con punto y coma y no con coma. Power Pivot suele pedir el mismo separador que usas en tus hojas. En este curso es la coma.

## Para recordar

Si ves una dirección como B2 en una fórmula de DAX, está mal. Busca el nombre de la columna.

## Ejercicio

Una biblioteca tiene en su modelo la tabla tPrestamos:

```datos
tablas:
  - nombre: 'tPrestamos'
    columnas: ['libro', 'dias']
    filas: [['El faro', 12], ['Mapas', 14], ['Mapas', 8], ['Cuentos', 5]]
  - nombre: 'la fórmula que quieres'
    columnas: ['nombre', 'qué hace']
    filas: [['Días totales', 'suma la columna dias']]
descripcion: Cuatro préstamos con sus días. El faro, 12. Mapas, 14. Mapas, 8. Cuentos, 5. La fórmula que quieres se llama Días totales y suma la columna dias.
```

1. Escribe esa fórmula.
2. ¿Qué número muestra el área de cálculo?
3. Un compañero ha escrito `Días totales := SUMA(B2:B5)`. ¿Qué dos cosas tiene que cambiar?

### Solución

1. `Días totales := SUM(tPrestamos[dias])`
2. 39, que es 12 + 14 + 8 + 5.
3. SUMA por SUM, porque las funciones de DAX van en inglés. Y B2:B5 por tPrestamos[dias], porque DAX no usa celdas.

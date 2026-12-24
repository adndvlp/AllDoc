---
titulo: RELATED
orden: 80
busqueda: [related, buscar dimensión, traer una columna de otra tabla en DAX, RELATEDTABLE]
ensena: related
terminos: [RELATED]
requiere: [analisis-de-datos/excel/dax-en-excel/sumx, analisis-de-datos/excel/modelo-de-datos-y-power-pivot/claves-relaciones-y-cardinalidad]
referencia: https://learn.microsoft.com/es-es/dax/related-function-dax
---

## Qué aprenderás

A traer a cada fila de una tabla un dato que está en otra, siguiendo la relación que las une.

## Para qué sirve

¿Se cobró algún pedido a un precio distinto del catálogo? El precio cobrado está en tSales, la tabla de ventas. El del catálogo está en tProducts, la de productos. Para compararlos en cada pedido, los dos tienen que estar en la misma fila.

En la tabla dinámica las relaciones trabajan solas. En una fórmula que va fila por fila, el dato de la otra tabla hay que pedirlo.

## Idea intuitiva

RELATED sigue la relación hasta la otra tabla y vuelve con el dato que le pides.

En un guardarropa, tu ficha tiene un número. Quien atiende va con ese número a las perchas y te trae tu abrigo. Tú no le explicas cómo buscarlo.

```datos
tablas:
  - nombre: 'fichas'
    columnas: ['persona', 'percha']
    filas: [['Rosa', 14], ['Iván', 3]]
    resaltar: {filas: [1]}
  - nombre: 'perchas'
    columnas: ['percha', 'prenda']
    filas: [[3, 'chaqueta gris'], [14, 'abrigo azul']]
    resaltar: {filas: [2]}
descripcion: La ficha de Rosa tiene el número 14 y la de Iván, el 3. En la percha 3 hay una chaqueta gris y en la 14, un abrigo azul. Están resaltadas la ficha de Rosa y la percha 14.
```

## Definición precisa

**RELATED** da el valor de una columna de otra tabla para la fila que se está calculando. Su único argumento es esa columna:

```dax
RELATED(otra_tabla[columna])
```

- Las dos tablas tienen que estar unidas por una relación. No dices qué código comparar, porque eso ya está en la relación.
- Necesita contexto de fila. Funciona en una columna calculada del modelo y dentro de SUMX.
- Va del lado «varios» al lado «uno»: del pedido a su producto. Cada pedido tiene un solo producto, así que la respuesta es una sola.

## Ejemplo [1] · Traer categoría a tSales

1. En modelo.xlsx, pulsa Power Pivot > Administrar (Manage) y haz clic abajo en la pestaña tSales.
2. Haz clic en la primera casilla de Agregar columna (Add Column), la última de la derecha. Escribe esta fórmula y pulsa Entrar. category es la categoría:

```dax
=RELATED(tProducts[category])
```

3. Haz doble clic en el nombre de la columna nueva, escribe `categoria` y pulsa Entrar.

### Resultado

```interfaz
app: excel-power-pivot
resaltar: datos
valores:
  cinta: ['Archivo', 'Inicio', 'Diseñar', 'Avanzadas']
  barra-de-formulas: '=RELATED(tProducts[category])'
  tablas: ['tSales', 'tCustomers', 'tProducts', 'tCalendar']
elegir: {cinta: 'Inicio', tablas: 'tSales'}
vista:
  columnas: {order_id: entero, product_id: texto, categoria: texto}
  filas:
    - [101, 'P1', 'Electronics']
    - [102, 'P2', 'Electronics']
    - [103, 'P2', 'Electronics']
    - [104, 'P1', 'Electronics']
    - [105, 'P3', 'Accessories']
    - [106, 'P3', 'Accessories']
    - [107, 'P2', 'Electronics']
    - [108, 'P3', 'Accessories']
descripcion: La ventana de Power Pivot con los ocho pedidos y la columna categoria. 101, P1, Electronics. 102, P2, Electronics. 103, P2, Electronics. 104, P1, Electronics. 105, P3, Accessories. 106, P3, Accessories. 107, P2, Electronics. 108, P3, Accessories.
```

La figura muestra 3 columnas. Cada fila ha buscado su código en tProducts:

```datos
tablas:
  - nombre: 'tProducts'
    columnas: ['product_id', 'category']
    filas: [['P1', 'Electronics'], ['P2', 'Electronics'], ['P3', 'Accessories']]
descripcion: P1 y P2 son de Electronics. P3 es de Accessories.
```

- El pedido 101 es de P1, y P1 es de Electronics (electrónica).
- El 105 es de P3, que es de Accessories (accesorios).

Para resumir por categoría no necesitas esta columna: basta con marcar category, de tProducts, en el panel. RELATED hace falta cuando es una fórmula la que usa el dato.

Cierra la ventana de Power Pivot y guarda el libro.

## Comprueba

Esta columna, añadida a tSales, responde a la pregunta del principio. unit_price es el precio cobrado y price, el del catálogo:

```dax
=tSales[unit_price] - RELATED(tProducts[price])
```

```datos
tablas:
  - nombre: 'pedidos'
    columnas: ['order_id', 'product_id', 'unit_price']
    filas: [[101, 'P1', 100], [102, 'P2', 300], [103, 'P2', 300], [104, 'P1', 100], [105, 'P3', 50], [106, 'P3', 50], [107, 'P2', 300], [108, 'P3', 50]]
  - nombre: 'catálogo'
    columnas: ['product_id', 'price']
    filas: [['P1', 100], ['P2', 300], ['P3', 50]]
descripcion: Los ocho pedidos con su producto y su precio cobrado. Los de P1, a 100. Los de P2, a 300. Los de P3, a 50. En el catálogo, P1 vale 100, P2 300 y P3 50.
```

¿Qué sale en el pedido 105? ¿Se cobró algún pedido a otro precio?

### Respuesta

En el 105 sale 0: se cobró a 50 y P3 vale 50. En los otros siete también sale 0, así que ninguno se cobró a un precio distinto. Una cifra distinta de 0 señalaría el pedido que hay que revisar.

## Error frecuente

Pedir el dato en el otro sentido. En la tabla tProducts escribes:

```dax
=RELATED(tSales[order_date])
```

La columna queda en error. P1 tiene dos pedidos con dos fechas (order_date), y RELATED no sabe cuál darte. Solo puede ir hacia el lado «uno». Si quieres un dato de todos los pedidos de cada producto, escribe una medida y pon product_name (nombre) en Filas.

## Nota

Si el código no está en la otra tabla, RELATED deja la celda vacía. No da un error.

## Para recordar

Muchos pueden preguntar a uno. Uno no puede preguntar a muchos y esperar una sola respuesta.

## Ejercicio

Un cine tiene dos tablas en su modelo, unidas por la columna sala:

```datos
tablas:
  - nombre: 'tEntradas'
    columnas: ['sala', 'personas']
    filas: [['A', 4], ['B', 2], ['A', 3]]
  - nombre: 'tSalas'
    columnas: ['sala', 'precio']
    filas: [['A', 5], ['B', 8]]
descripcion: Tres compras de entradas. Sala A, 4 personas. Sala B, 2. Sala A, 3. En tSalas, la sala A cuesta 5 y la B, 8.
```

```datos
tablas:
  - nombre: 'la medida que quieres'
    columnas: ['nombre', 'qué da']
    filas: [['Cobrado', 'lo que pagaron todos']]
descripcion: La medida se llama Cobrado y da lo que pagaron todas las compras juntas.
```

1. Escribe una columna de tEntradas con lo que pagó cada compra.
2. ¿Qué sale en cada fila?
3. Quieres solo el total, sin añadir ninguna columna. Escribe la medida. ¿Cuánto da?

### Solución

1. `=tEntradas[personas] * RELATED(tSalas[precio])`
2. 20, 16 y 15: 4 × 5, 2 × 8 y 3 × 5.
3. Da 51, que es 20 + 16 + 15:

```dax
Cobrado := SUMX(tEntradas, tEntradas[personas] * RELATED(tSalas[precio]))
```

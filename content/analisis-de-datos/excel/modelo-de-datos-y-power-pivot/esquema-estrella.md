---
titulo: Esquema en estrella
orden: 30
busqueda: [star schema, fact, dimension, copo de nieve, snowflake, modelo en estrella]
ensena: esquema-en-estrella
terminos: [esquema en estrella, esquemas en estrella, esquema estrella]
requiere: [analisis-de-datos/excel/modelo-de-datos-y-power-pivot/ventana-de-power-pivot, analisis-de-datos/excel/modelo-de-datos-y-power-pivot/tablas-de-hechos-y-de-dimensiones]
referencia: https://learn.microsoft.com/power-bi/guidance/star-schema
---

## Qué aprenderás

A organizar las tablas de un modelo alrededor de una sola tabla central.

## Para qué sirve

Tu modelo crece: pedidos, clientes, productos y pronto fechas. Si unes cada tabla con cualquier otra, acabas con una maraña de líneas. Para saber de dónde sale un número tienes que seguirlas una a una.

## Idea intuitiva

En un pueblo, todas las calles llegan a la plaza. Para ir de la escuela al mercado, pasas por la plaza. No hay más caminos, así que nadie se pierde.

```diagrama
tipo: flujo
nodos:
  - {id: e, rotulo: 'escuela'}
  - {id: m, rotulo: 'mercado'}
  - {id: t, rotulo: 'estación'}
  - {id: p, rotulo: 'plaza'}
flechas:
  - [e, p]
  - [m, p]
  - [t, p]
descripcion: La escuela, el mercado y la estación. De cada sitio sale una calle que llega a la plaza. No hay calles entre los otros tres.
```

## Definición precisa

En un **esquema en estrella** (star schema) hay una tabla de hechos en el centro y las tablas de dimensiones alrededor, como las puntas de una estrella. Cumple tres reglas:

1. Cada dimensión se une directamente con la tabla de hechos.
2. Las dimensiones no se unen entre sí.
3. Todo lo que describe una misma cosa está en una sola tabla.

Cada línea es una relación de uno a varios, con el «uno» en la dimensión.

## Ejemplo [1] · Diseñar ventas

1. En modelo.xlsx, pulsa Power Pivot > Administrar (Manage). En la pestaña Inicio (Home) de la ventana, pulsa Vista de diagrama (Diagram View). Verás tres cajas y dos líneas, las de las fichas anteriores.
2. Arrastra la caja tSales por su título hasta el centro. Pon tCustomers a un lado y tProducts al otro. El sitio de las cajas no cambia ningún cálculo: sirve para leer mejor el dibujo.

### Resultado

```interfaz
app: excel-power-pivot
resaltar: diagrama
valores:
  cinta: ['Archivo', 'Inicio', 'Diseñar', 'Avanzadas']
  boton: 'Vista de diagrama'
elegir: {cinta: 'Inicio'}
modelo:
  tablas:
    tCustomers: [customer_id, name, country]
    tProducts: [product_id, product_name, category]
    tSales: [order_id, order_date, customer_id, product_id, amount]
  relaciones: [[tSales.customer_id, tCustomers.customer_id], [tSales.product_id, tProducts.product_id]]
descripcion: La vista de diagrama. En el centro, tSales. A la izquierda, tCustomers, unida por customer_id. A la derecha, tProducts, unida por product_id. Cada línea tiene un 1 junto a la dimensión, un asterisco junto a tSales y una flecha que apunta a tSales. No hay línea entre tCustomers y tProducts.
```

Comprueba las tres reglas en el dibujo:

1. De tCustomers y de tProducts sale una línea que llega a tSales.
2. No hay ninguna línea entre tCustomers y tProducts.
3. El nombre y el país (country) están en tCustomers. El nombre del producto y su categoría (category) están en tProducts.

Las tres se cumplen: es una estrella, de momento con dos puntas. La ficha siguiente le añade la tercera.

Cierra la ventana de Power Pivot y guarda el libro.

## Comprueba

Alguien saca las categorías a otra tabla, tCategories, y la une con tProducts:

```diagrama
tipo: flujo
nodos:
  - {id: k, rotulo: 'tCategories'}
  - {id: p, rotulo: 'tProducts'}
  - {id: s, rotulo: 'tSales'}
flechas:
  - [k, p]
  - [p, s]
descripcion: Tres tablas en fila. tCategories está unida a tProducts, y tProducts a tSales. No hay línea entre tCategories y tSales.
```

tCustomers sigue unida a tSales, como antes.

¿Qué reglas se rompen? ¿Cómo lo arreglas?

### Respuesta

Las tres. tCategories no se une con la tabla de hechos, se une con otra dimensión, y lo que describe un producto está repartido en dos tablas. Se arregla escribiendo la categoría en una columna de tProducts, como ahora.

A ese dibujo, con puntas que se dividen otra vez, se lo llama copo de nieve (snowflake). Excel lo admite, pero cuesta más leerlo.

## Error frecuente

Querer unir tCustomers con tProducts para saber qué pide cada cliente. No comparten ninguna columna, y no hace falta. Quien sabe qué cliente pidió qué producto es el pedido: el 105 lleva el código C2 y el código P3. Los dos se cruzan en el centro.

## Nota

En la vista de diagrama también se crean relaciones con el ratón. La de los productos ya existe, pero podrías haberla hecho así: arrastrar product_id desde la caja de tSales y soltarlo sobre product_id de tProducts.

## Para recordar

Si una línea no toca la tabla del centro, revísala.

Un dato más sobre algo que ya tienes es otra columna en su tabla. Algo nuevo es otra punta.

## Ejercicio

Una escuela tiene cuatro tablas:

```datos
tablas:
  - nombre: 'columnas de cada tabla'
    columnas: ['tabla', 'columnas']
    filas: [['notas', 'nota, alumno, tema'], ['alumnos', 'alumno, nombre, grupo'], ['temas', 'tema, título'], ['tutores', 'grupo, tutor']]
descripcion: Cuatro tablas. notas tiene nota, alumno y tema. alumnos tiene alumno, nombre y grupo. temas tiene tema y título. tutores tiene grupo y tutor.
```

1. ¿Qué tabla va en el centro?
2. ¿Qué dos relaciones creas con ella, y por qué columnas?
3. tutores solo se puede unir con alumnos, por el grupo. ¿Qué haces para que quede una estrella?

### Solución

1. notas. Cada fila es algo que pasó: un alumno sacó una nota en un tema.
2. Con alumnos, por la columna alumno. Con temas, por la columna tema.
3. Unir tutores con alumnos rompería las reglas. Añade a alumnos una columna con el tutor de su grupo, y deja tutores fuera del modelo:

```interfaz
app: excel-power-pivot
resaltar: diagrama
valores:
  cinta: ['Archivo', 'Inicio', 'Diseñar', 'Avanzadas']
  boton: 'Vista de diagrama'
elegir: {cinta: 'Inicio'}
modelo:
  tablas:
    alumnos: [alumno, nombre, grupo, tutor]
    temas: [tema, título]
    notas: [nota, alumno, tema]
  relaciones: [[notas.alumno, alumnos.alumno], [notas.tema, temas.tema]]
descripcion: La vista de diagrama con notas en el centro. A la izquierda, alumnos, con alumno, nombre, grupo y tutor, unida por alumno. A la derecha, temas, con tema y título, unida por tema.
```

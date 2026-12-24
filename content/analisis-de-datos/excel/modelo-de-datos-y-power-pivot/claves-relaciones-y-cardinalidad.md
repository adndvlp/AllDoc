---
titulo: Relación de uno a varios
orden: 20
busqueda: [primary key, foreign key, '1:N', one-to-many, uno a muchos, cardinality, varios a varios, uno a uno]
ensena: relacion-de-uno-a-varios
terminos: [relación de uno a varios, relaciones de uno a varios, cardinalidad]
requiere: [analisis-de-datos/excel/modelo-de-datos-y-power-pivot/definicion, analisis-de-datos/excel/modelo-de-datos-y-power-pivot/clave-principal-y-clave-externa]
referencia: https://support.microsoft.com/es-es/Excel/relationships-between-tables-in-a-data-model
---

## Qué aprenderás

A decidir qué tabla va en cada lado de una relación.

## Para qué sirve

Quieres unir también los pedidos con los productos. El cuadro Crear relación pide una tabla arriba y otra abajo. ¿Cuál va en cada sitio? Con tablas nuevas no vas a tener una ficha delante que te lo diga.

## Idea intuitiva

Un autobús lleva a varias personas. Cada persona va en un solo autobús. Por eso el número del autobús se escribe junto a cada persona, y no al revés.

```datos
tablas:
  - nombre: 'autobuses'
    columnas: ['autobús', 'destino']
    filas: [[4, 'museo'], [7, 'playa'], [9, 'centro']]
  - nombre: 'viajeros'
    columnas: ['persona', 'autobús']
    filas: [['Rosa', 7], ['Iván', 7], ['Sara', 9]]
    resaltar: {columnas: [autobús]}
descripcion: Tres autobuses. El 4 va al museo, el 7 a la playa y el 9 al centro. Tres viajeros con el número de su autobús, resaltado. Rosa va en el 7, Iván en el 7 y Sara en el 9.
```

El 7 tiene dos viajeros, el 9 uno y el 4 ninguno. En la lista de autobuses, cada número está una sola vez.

## Definición precisa

En una **relación de uno a varios** (one-to-many), una fila de la primera tabla puede tener varias filas en la segunda. Cada fila de la segunda tiene como mucho una en la primera.

- El lado «uno» es la tabla de la clave principal. En el diagrama lleva un 1.
- El lado «varios» es la tabla de la clave externa. Lleva un asterisco (*).
- «Varios» quiere decir los que haya: muchos, uno o ninguno.

La **cardinalidad** (cardinality) dice cuántas filas de una tabla pueden corresponder a una fila de la otra. «De uno a varios» es la más corriente. Hay otras dos:

- De uno a uno (one-to-one): cada fila tiene como mucho una pareja en los dos sentidos, como un país y su capital. La clave externa puede ir en cualquiera de las dos tablas, y casi siempre es mejor juntarlas en una sola.
- De varios a varios (many-to-many): un libro puede tener varios autores, y un autor, varios libros. Excel no une esas dos tablas directamente. Se pone en medio una tercera tabla, con una fila por cada autor de cada libro. Guarda las dos claves externas, y quedan dos relaciones de uno a varios.

## Ejemplo [1] · Relacionar productos

1. Mira el código del producto, product_id, en las dos tablas:

```datos
tablas:
  - nombre: 'tProducts'
    columnas: ['product_id', 'product_name']
    filas: [['P1', 'Mouse'], ['P2', 'Monitor'], ['P3', 'Cable']]
    resaltar: {columnas: [product_id]}
  - nombre: 'tSales'
    columnas: ['order_id', 'product_id']
    filas: [[101, 'P1'], [102, 'P2'], [103, 'P2'], [104, 'P1'], [105, 'P3'], [106, 'P3'], [107, 'P2'], [108, 'P3']]
    resaltar: {columnas: [product_id]}
descripcion: tProducts tiene tres filas. P1 Mouse, P2 Monitor y P3 Cable. tSales tiene ocho pedidos, con los productos P1, P2, P2, P1, P3, P3, P2 y P3. La columna product_id está resaltada en las dos.
```

2. Haz la pregunta en los dos sentidos:
   - ¿Cuántos pedidos puede tener un producto? Varios. P2 tiene tres.
   - ¿Cuántos productos tiene un pedido? Uno. En cada fila de tSales hay un solo código.

   Entonces tProducts es el lado «uno» y tSales, el lado «varios».
3. En modelo.xlsx, pulsa Datos > Relaciones (Relationships) y después Nuevo (New).
4. Arriba va el lado «varios»: tSales con product_id. Abajo va el lado «uno»: tProducts con product_id. Pulsa Aceptar (OK):

```interfaz
app: excel-crear-relacion
resaltar: [tabla, columna, tabla-relacionada, columna-relacionada]
valores:
  tabla: 'tSales'
  columna: 'product_id'
  tabla-relacionada: 'tProducts'
  columna-relacionada: 'product_id'
  botones: ['Aceptar', 'Cancelar']
descripcion: El cuadro Crear relación. Arriba, la tabla es tSales y la columna externa, product_id. Abajo, la tabla relacionada es tProducts y la columna relacionada principal, product_id.
```

### Resultado

```interfaz
app: excel-administrar-relaciones
resaltar: [tabla, tabla-relacionada]
valores:
  acciones: ['Nuevo…', 'Eliminar']
  botones: ['Cerrar']
  estado: ['Activo', 'Activo']
  tabla: ['tSales (customer_id)', 'tSales (product_id)']
  tabla-relacionada: ['tCustomers (customer_id)', 'tProducts (product_id)']
descripcion: El cuadro Administrar relaciones con dos filas, las dos activas. tSales con customer_id va con tCustomers, y tSales con product_id va con tProducts.
```

Pulsa Cerrar (Close) y guarda el libro. El modelo de datos tiene tres tablas y dos relaciones, las dos de uno a varios.

Así queda cada producto con sus pedidos:

```datos
tablas:
  - nombre: 'un producto, varios pedidos'
    columnas: ['producto', 'pedidos', 'cuántos']
    filas: [['P1', '101, 104', 2], ['P2', '102, 103, 107', 3], ['P3', '105, 106, 108', 3]]
descripcion: P1 tiene dos pedidos, 101 y 104. P2 tiene tres, 102, 103 y 107. P3 tiene tres, 105, 106 y 108.
```

2 + 3 + 3 = 8. Cada pedido está una sola vez, con un solo producto.

## Comprueba

Imagina, sin tocar las hojas, dos cambios:

1. Llega el pedido 109, del producto P3.
2. Añades a tProducts un teclado, P4, que nadie ha pedido todavía.

¿Cuántos pedidos tiene cada uno de esos dos productos? ¿Sigue siendo una relación de uno a varios?

### Respuesta

P3 pasa a tener 4 pedidos y P4 tiene 0. Sigue siendo de uno a varios: cada código está una sola vez en tProducts, y cada pedido tiene un solo producto.

## Error frecuente

Tener el código repetido en las dos tablas. Si P1 estuviera dos veces en tProducts, un pedido de P1 tendría dos filas posibles. Excel avisa de que hay valores duplicados y no crea la relación. Busca el código repetido en tProducts, decide qué fila es la buena y deja solo esa.

## Para recordar

Quien lleva escrito el código del otro es el lado «varios», y va arriba en el cuadro.

## Ejercicio

Di qué cardinalidad tiene cada pareja y qué tabla guarda la clave externa:

1. Médicos y citas. En cada cita atiende un solo médico.
2. Cursos y alumnos. Un alumno puede ir a varios cursos.
3. Alumnos y casilleros. Cada alumno tiene un casillero, y no se comparten.

### Solución

1. De uno a varios. Un médico tiene muchas citas y cada cita, un médico. La clave externa va en citas: el código del médico.
2. De varios a varios. Un curso tiene muchos alumnos y un alumno va a varios cursos. Hace falta una tabla en medio, inscripciones, con una fila por alumno y curso. Ella guarda las dos claves externas.
3. De uno a uno. La clave externa puede ir en cualquiera de las dos. Lo más sencillo es una columna casillero en la tabla de alumnos, sin otra tabla.

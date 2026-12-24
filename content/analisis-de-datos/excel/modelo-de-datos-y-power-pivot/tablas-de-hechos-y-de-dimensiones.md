---
titulo: Tablas de hechos y de dimensiones
orden: 25
busqueda: [fact table, dimension table, hechos, dimensiones, qué tabla se suma]
ensena: tablas-de-hechos-y-de-dimensiones
terminos: [tabla de hechos, tablas de hechos, tabla de dimensiones, tablas de dimensiones]
requiere: [analisis-de-datos/excel/modelo-de-datos-y-power-pivot/clave-principal-y-clave-externa, analisis-de-datos/excel/modelo-de-datos-y-power-pivot/claves-relaciones-y-cardinalidad]
referencia: https://learn.microsoft.com/power-bi/guidance/star-schema
---

## Qué aprenderás

A distinguir las tablas que anotan lo que pasa de las que describen cosas.

## Para qué sirve

Un modelo de datos puede tener muchas tablas, y varias tienen números. ¿Cuáles se suman? ¿De dónde salen los grupos? Si sumas la columna equivocada, sale un número que parece bueno y no significa nada.

## Idea intuitiva

Una peluquería tiene una agenda y una libreta de contactos. En la agenda hay una línea por cada cita, y crece todos los días. En la libreta hay una línea por persona, y casi no cambia.

```datos
tablas:
  - nombre: 'agenda'
    columnas: ['día', 'persona', 'precio']
    filas: [['lunes', 1, 20], ['lunes', 2, 15], ['martes', 1, 35]]
  - nombre: 'libreta'
    columnas: ['persona', 'nombre', 'barrio']
    filas: [[1, 'Rosa', 'Centro'], [2, 'Iván', 'Norte']]
descripcion: La agenda tiene tres citas. Lunes, persona 1, 20. Lunes, persona 2, 15. Martes, persona 1, 35. La libreta tiene dos personas. La 1 es Rosa, de Centro. La 2 es Iván, de Norte.
```

Para saber cuánto dinero entró, sumas la agenda. Para separarlo por barrios, miras la libreta: Centro 55 y Norte 15.

## Definición precisa

Una **tabla de hechos** (fact table) guarda lo que pasa: una fila por cada pedido, cita o pago. Tiene claves externas, que dicen de quién o de qué es cada fila. Casi siempre tiene también números que se suman. Si no los tiene, se cuentan sus filas.

Una **tabla de dimensiones** (dimension table) describe personas, cosas o lugares: una fila por cada uno. Tiene una clave principal y columnas para formar grupos, como el país.

En una relación, los hechos son el lado «varios» y las dimensiones, el lado «uno».

## Ejemplo [1] · Clasificar las tablas del libro

Hazle tres preguntas a cada tabla del modelo.

1. ¿Qué es una fila? Mira las hojas de ventas (Sales), clientes (Customers) y productos (Products), y dilo con una palabra:

```datos
tablas:
  - nombre: 'qué es una fila'
    columnas: ['tabla', 'una fila', 'filas']
    filas: [['tSales', 'un pedido', 8], ['tCustomers', 'un cliente', 5], ['tProducts', 'un producto', 3]]
descripcion: En tSales una fila es un pedido y hay 8. En tCustomers es un cliente y hay 5. En tProducts es un producto y hay 3.
```

2. ¿Crece cada vez que alguien compra? tSales, sí: gana una fila por pedido. tCustomers y tProducts, no. Solo crecen cuando llega alguien nuevo o se añade un producto.
3. ¿Qué te da? tSales tiene cantidades e importes, como amount. Las otras dos tienen columnas para agrupar: country (país) y category (categoría).

### Resultado

```datos
tablas:
  - nombre: 'las tablas del modelo'
    columnas: ['tabla', 'clase', 'para']
    filas: [['tSales', 'hechos', 'sumar'], ['tCustomers', 'dimensiones', 'agrupar'], ['tProducts', 'dimensiones', 'agrupar']]
    resaltar: {filas: [1]}
descripcion: tSales, resaltada, es de hechos y sirve para sumar. tCustomers y tProducts son de dimensiones y sirven para agrupar.
```

La pregunta «¿cuánto se pidió en cada país?» usa las dos clases: suma amount, de los hechos, por cada country, de una dimensión.

## Comprueba

La hoja de contactos (Leads) tiene una fila cada vez que alguien deja su correo.

```datos
tablas:
  - nombre: 'tLeads'
    columnas: ['email', 'source']
    filas: [['ana@example.com', 'Ads'], ['luis@example.com', 'Organic'], ['ana@example.com', 'Referral'], ['eva@example.com', 'Ads'], ['ana@example.com', 'Ads']]
descripcion: Los cinco contactos, con el correo y el origen (source). Ana, por anuncio (Ads). Luis, por su cuenta (Organic). Ana, por recomendación (Referral). Eva, por anuncio. Ana, por anuncio.
```

¿Es de hechos o de dimensiones? ¿Qué puedes calcular, si no hay ninguna columna para sumar?

### Respuesta

De hechos. Cada fila es algo que pasó, y el correo de Ana sale tres veces. No hay nada que sumar, pero puedes contar filas: hubo 5 contactos.

## Error frecuente

Sumar un número de una tabla de dimensiones. En tProducts, la columna price suma 450: 100 + 300 + 50. Es la suma de tres precios de catálogo, no de lo que se pidió. Los pedidos suman 2100, y eso está en amount, de tSales.

## Nota

Una tabla no debería hacer los dos papeles. Si escribes en cada pedido el nombre, el país y el correo del cliente, esos datos se repiten en todas sus filas. Al corregir uno, es fácil olvidar los demás.

## Para recordar

Lee una fila. Si contesta «¿qué pasó?», es de hechos. Si contesta «¿quién es?» o «¿qué es?», es de dimensiones.

## Ejercicio

Un cine tiene estas dos tablas:

```datos
tablas:
  - nombre: 'entradas'
    columnas: ['número', 'película', 'precio']
    filas: [[1, 'A', 8], [2, 'B', 8], [3, 'A', 5], [4, 'A', 8]]
  - nombre: 'películas'
    columnas: ['película', 'título', 'género']
    filas: [['A', 'El faro', 'drama'], ['B', 'Risas', 'comedia']]
descripcion: Cuatro entradas. La 1, de la película A, 8. La 2, de la B, 8. La 3, de la A, 5. La 4, de la A, 8. Dos películas. A es El faro, drama. B es Risas, comedia.
```

1. ¿Cuál es la tabla de hechos y cuál la de dimensiones?
2. ¿Cuánto dinero entró por cada género?
3. Mañana se venden 200 entradas y no se estrena nada. ¿Qué tabla crece y cuánto?

### Solución

1. entradas es la de hechos: cada fila es una venta. películas es la de dimensiones: cada fila describe una película.
2. drama, 21: las entradas 1, 3 y 4, 8 + 5 + 8. comedia, 8.
3. entradas gana 200 filas. películas sigue con 2.

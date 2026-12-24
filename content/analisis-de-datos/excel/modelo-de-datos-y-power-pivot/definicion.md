---
titulo: Modelo de datos y Power Pivot
orden: 10
busqueda: [data model, power pivot, modelo relacional, relacionar tablas, relaciones entre tablas]
ensena: modelo-de-datos
terminos: [modelo de datos, modelos de datos]
anticipa: [ventana-de-power-pivot, tabla-dinamica-del-modelo, clave-principal]
requiere: [analisis-de-datos/excel/tablas-de-excel/definicion, analisis-de-datos/excel/xlookup-y-xmatch/definicion]
referencia: https://support.microsoft.com/es-es/Excel/create-a-relationship-between-tables-in-excel
---

## Qué aprenderás

A unir dos tablas del libro sin copiar columnas de una en otra.

## Para qué sirve

Quieres saber cuánto se pidió en cada país. El importe de cada pedido está en la hoja de ventas (Sales). El país de cada cliente está en otra, la hoja de clientes (Customers).

Podrías copiar el país al lado de cada pedido con una búsqueda. Después querrás también el nombre, y luego la categoría del producto. Por cada pregunta, otra columna copiada.

## Idea intuitiva

En una biblioteca, cada préstamo se anota solo con el número de socio. El barrio no se copia en cada préstamo: está una vez, en la lista de socios. ¿En qué barrio vive quien se llevó «Mapas»? Sigues el 12 hasta esa lista.

```datos
tablas:
  - nombre: 'préstamos'
    columnas: ['libro', 'socio']
    filas: [['El faro', 12], ['Cocina fácil', 7], ['Mapas', 12]]
    resaltar: {filas: [3]}
  - nombre: 'socios'
    columnas: ['socio', 'barrio']
    filas: [[7, 'Norte'], [12, 'Sur']]
    resaltar: {filas: [2]}
descripcion: Tres préstamos. El faro, socio 12. Cocina fácil, socio 7. Mapas, socio 12. En la lista de socios, el 7 es de Norte y el 12 de Sur. Están resaltados el préstamo de Mapas y el socio 12.
```

## Definición precisa

Un **modelo de datos** (Data Model) es un grupo de tablas unidas por relaciones y guardado dentro del libro. Una **relación** (relationship) le dice a Excel qué columna de una tabla se corresponde con qué columna de otra.

- Las tablas siguen en sus hojas, con las mismas columnas. El modelo guarda aparte lo que necesita de ellas.
- Las dos columnas que unes deben guardar lo mismo, como el código del cliente. No hace falta que se llamen igual.
- Con la relación hecha, un solo resumen puede usar columnas de las dos tablas. Lo verás en la ficha «Tabla dinámica del modelo».

**Power Pivot** es la parte de Excel que enseña el modelo por dentro. La abrirás en la ficha siguiente.

## Ejemplo [1] · Crear modelo

Necesitas Excel para Windows. En Mac y en la web no se pueden crear modelos de datos: si usas uno de los dos, sigue el grupo con las figuras.

1. Abre ventas.xlsx y pulsa Archivo > Guardar como (Save As). Pulsa el botón para buscar una carpeta (Examinar, Browse) y elige Documentos. Escribe el nombre modelo y pulsa Guardar:

```interfaz
app: excel-guardar-como
resaltar: [nombre-de-archivo]
valores:
  carpeta: 'Documentos'
  nombre-de-archivo: 'modelo'
  tipo: 'Libro de Excel (*.xlsx)'
  botones: ['Guardar', 'Cancelar']
descripcion: El cuadro Guardar como. La carpeta es Documentos y el nombre de archivo, resaltado, es modelo. El tipo es Libro de Excel (*.xlsx).
```

En este grupo trabajarás siempre en modelo.xlsx, que es una copia. ventas.xlsx se queda como está. Arriba, en la barra de título, el nombre es ahora modelo.xlsx.

2. Busca la columna que comparten las tablas tSales y tCustomers. Es customer_id, el código del cliente:

```datos
tablas:
  - nombre: 'tSales, en la hoja Sales'
    columnas: ['order_id', 'customer_id', 'amount']
    filas: [[101, 'C1', 200], [102, 'C2', 300], [103, 'C1', 600], [104, 'C3', 300], [105, 'C2', 100], [106, 'C1', 200], [107, 'C4', 300], [108, 'C3', 100]]
    resaltar: {columnas: [customer_id]}
  - nombre: 'tCustomers, en la hoja Customers'
    columnas: ['customer_id', 'name', 'country']
    filas: [['C1', 'Ana', 'Mexico'], ['C2', 'Luis', 'Mexico'], ['C3', 'Marta', 'Spain'], ['C4', 'Leo', '(vacío)'], ['C5', 'Eva', 'Mexico']]
    resaltar: {columnas: [customer_id]}
descripcion: tSales, con los ocho pedidos. Sus clientes son C1, C2, C1, C3, C2, C1, C4 y C3. tCustomers, con los cinco clientes. C1 Ana, C2 Luis y C5 Eva son de Mexico, C3 Marta es de Spain y a C4 Leo le falta el país. La columna customer_id está resaltada en las dos tablas.
```

En tSales, C1 sale tres veces, porque Ana ha hecho tres pedidos. En tCustomers, cada código está una sola vez.

3. En la pestaña Datos (Data) de la cinta, pulsa Relaciones (Relationships). En algunas versiones está dentro del botón Modelo de datos (Data Model). Si la cinta muestra solo iconos, deja el puntero quieto encima de cada uno y saldrá su nombre.
4. Se abre el cuadro Administrar relaciones (Manage Relationships), con la lista vacía. Pulsa Nuevo (New).
5. En el cuadro Crear relación (Create Relationship), elige arriba tSales y su columna customer_id. Es la tabla donde el código puede repetirse.
6. Abajo elige tCustomers y su columna customer_id. Es la tabla donde cada código está una sola vez:

```interfaz
app: excel-crear-relacion
resaltar: [tabla, columna, tabla-relacionada, columna-relacionada]
valores:
  tabla: 'tSales'
  columna: 'customer_id'
  tabla-relacionada: 'tCustomers'
  columna-relacionada: 'customer_id'
  botones: ['Aceptar', 'Cancelar']
descripcion: El cuadro Crear relación. Arriba, la tabla es tSales y la columna externa, customer_id. Abajo, la tabla relacionada es tCustomers y la columna relacionada principal, customer_id. Los botones son Aceptar y Cancelar.
```

En las listas, el nombre de la tabla puede llevar otras palabras delante, como «Tabla de hoja de cálculo:» o «Tabla del modelo de datos:». Las palabras externa y principal las explica la ficha «Clave principal y clave externa».

7. Pulsa Aceptar (OK).

### Resultado

La lista tiene ahora una relación:

```interfaz
app: excel-administrar-relaciones
resaltar: [tabla, tabla-relacionada]
valores:
  acciones: ['Nuevo…', 'Eliminar']
  botones: ['Cerrar']
  estado: ['Activo']
  tabla: ['tSales (customer_id)']
  tabla-relacionada: ['tCustomers (customer_id)']
descripcion: El cuadro Administrar relaciones con una fila. El estado es Activo, la tabla es tSales con customer_id y la tabla de búsqueda relacionada es tCustomers con customer_id.
```

Activo (Active) quiere decir que Excel la usa. Pulsa Cerrar (Close) y guarda el libro.

El modelo de datos tiene ya dos tablas y una relación. Las hojas Sales y Customers siguen igual, sin columnas nuevas.

## Comprueba

El pedido 106 es del cliente C1. ¿Cómo llega Excel a su país? ¿Qué columna nueva hay en Sales?

### Respuesta

Toma el C1 del pedido y lo busca en la columna customer_id de tCustomers. Encuentra la fila de Ana, que dice Mexico. En Sales no hay ninguna columna nueva.

## Error frecuente

Encontrar el botón Relaciones apagado, en gris. Pasa cuando el libro no tiene al menos dos tablas de Excel. Un rango con encabezados y colores no cuenta como tabla. Haz clic dentro de los datos, pulsa Ctrl+T y ponle un nombre, como en la ficha «Tablas de Excel».

## Para recordar

Cada dato vive en un solo sitio. Si Ana cambia de país, corriges una celda, no tres.

Antes de unir dos tablas, di en voz alta qué columna comparten.

## Ejercicio

Un gimnasio tiene dos tablas:

```datos
tablas:
  - nombre: 'visitas'
    columnas: ['día', 'socio', 'minutos']
    filas: [['lunes', 3, 45], ['lunes', 8, 30], ['martes', 3, 60], ['jueves', 5, 50]]
  - nombre: 'socios'
    columnas: ['socio', 'plan']
    filas: [[3, 'básico'], [5, 'básico'], [8, 'completo']]
descripcion: Cuatro visitas. Lunes, socio 3, 45 minutos. Lunes, socio 8, 30 minutos. Martes, socio 3, 60 minutos. Jueves, socio 5, 50 minutos. Tres socios. El 3 y el 5 tienen el plan básico y el 8, el completo.
```

1. ¿Qué columna une las dos tablas?
2. ¿Qué tabla eliges arriba en el cuadro Crear relación y cuál abajo?
3. Sigue la relación a mano: ¿cuántos minutos suma cada plan?

### Solución

1. La columna socio.
2. Arriba, visitas, porque el 3 sale dos veces. Abajo, socios, donde cada número está una sola vez.
3. El plan básico suma 155: los 45 y 60 del socio 3 y los 50 del socio 5. El completo suma 30.

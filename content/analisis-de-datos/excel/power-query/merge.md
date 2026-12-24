---
titulo: Combinar consultas
orden: 70
busqueda: [merge, join, combinar consultas, unir por una columna, traer un nombre, externa izquierda]
ensena: combinar-consultas
terminos: [Combinar consultas]
requiere: [analisis-de-datos/excel/power-query/valor-null, analisis-de-datos/excel/xlookup-y-xmatch/definicion]
referencia: https://support.microsoft.com/es-es/excel/merge-queries-power-query
---

## Qué aprenderás

A traer a una consulta columnas que están en otra.

## Para qué sirve

En cada pedido solo está el código del cliente, como C1. Quien reparte necesita un nombre, y los nombres están en otra tabla. Quieres que cada pedido llegue con el nombre puesto, también los de mañana.

## Idea intuitiva

En una tintorería cada bolsa lleva un número. En el cuaderno, junto a cada número, está el nombre. Antes de repartir, buscas el número de cada bolsa en el cuaderno y escribes el nombre en la bolsa. Quien trajo dos bolsas tendrá su nombre en las dos.

```datos
tablas:
  - nombre: 'bolsas'
    columnas: ['número']
    filas: [['C1'], ['C2'], ['C1']]
  - nombre: 'cuaderno'
    columnas: ['número', 'nombre']
    filas: [['C1', 'Ana'], ['C2', 'Luis']]
  - nombre: 'bolsas listas'
    columnas: ['número', 'nombre']
    filas: [['C1', 'Ana'], ['C2', 'Luis'], ['C1', 'Ana']]
    resaltar: {columnas: [nombre]}
descripcion: Hay tres bolsas con los números C1, C2 y C1. El cuaderno dice que C1 es Ana y C2 es Luis. Las bolsas listas llevan Ana, Luis y Ana.
```

## Definición precisa

**Combinar consultas** (Merge Queries) empareja las filas de dos consultas que tienen el mismo valor en una columna, y pone juntas las columnas de las dos.

- La columna común puede llamarse distinto en cada consulta, pero su tipo tiene que ser el mismo.
- Lo que viene de la segunda llega cerrado, en una columna donde cada celda dice Table (tabla). Se abre con el icono de las dos flechas, y ahí eliges qué columnas sacar.
- Al sacar las columnas, una fila con varias parejas sale una vez por cada pareja.
- Si una fila no tiene pareja y eliges conservarla, sale null en las columnas de la otra tabla.

## Ejemplo [1] · Traer nombre de cliente

Vas a unir pedidos con clientes por el código del cliente. En clientes está el nombre de cada código:

```datos
tablas:
  - nombre: 'clientes'
    columnas: ['customer_id', 'name']
    filas: [['C1', 'Ana'], ['C2', 'Luis'], ['C3', 'Marta'], ['C4', 'Leo'], ['C5', 'Eva']]
    resaltar: {columnas: [customer_id]}
descripcion: La consulta clientes. C1 es Ana, C2 Luis, C3 Marta, C4 Leo y C5 Eva. La columna customer_id, resaltada, también está en pedidos.
```

1. En consultas.xlsx, haz doble clic en pedidos, en el panel de consultas.
2. En Inicio, pulsa la flecha ▾ de Combinar consultas y elige Combinar consultas para crear una nueva (Merge Queries as New). Así pedidos no cambia:

```interfaz
app: excel-editor-de-power-query
resaltar: lista
valores:
  cinta: ['Archivo', 'Inicio', 'Transformar', 'Agregar columna', 'Vista']
  boton: 'Combinar consultas ▾'
  lista: ['Combinar consultas', 'Combinar consultas para crear una nueva']
  nombre: 'pedidos'
  pasos: ['Origen', 'Tipo cambiado']
elegir: {cinta: 'Inicio', lista: 'Combinar consultas para crear una nueva'}
vista:
  columnas: {order_id: entero, customer_id: texto, amount: entero}
  filas:
    - [101, 'C1', 200]
    - [102, 'C2', 300]
    - [103, 'C1', 600]
descripcion: El editor con la consulta pedidos. El botón Combinar consultas está abierto y su lista, resaltada, tiene elegido Combinar consultas para crear una nueva.
```

3. En el cuadro, arriba ya está pedidos. Haz clic en el encabezado de su columna customer_id.
4. En la lista de abajo elige clientes y haz clic en el encabezado de su columna customer_id.
5. En Tipo de combinación (Join Kind) elige Externa izquierda (Left Outer), que conserva todas las filas de la tabla de arriba. Pulsa Aceptar:

```interfaz
app: excel-combinar-consultas
resaltar: [primera-tabla, segunda-tabla]
valores:
  primera-tabla: ['pedidos', 'columna elegida: customer_id']
  segunda-tabla: ['clientes', 'columna elegida: customer_id']
  tipo-de-combinacion: 'Externa izquierda'
  coincidencias: '✓ 8 de 8 filas de la primera tabla tienen pareja.'
  botones: ['Aceptar', 'Cancelar']
descripcion: El cuadro Combinar. Arriba está pedidos y abajo clientes, las dos con la columna customer_id elegida. El tipo de combinación es Externa izquierda. Abajo dice que 8 de 8 filas de la primera tabla tienen pareja.
```

6. En Nombre escribe entregas y pulsa Entrar.
7. La última columna se llama clientes y en cada fila dice Table. Pulsa el icono de las dos flechas de su encabezado. Deja marcado solo name (nombre). Quita la marca de Usar el nombre de columna original como prefijo (Use original column name as prefix) y pulsa Aceptar:

```interfaz
app: excel-editor-de-power-query
resaltar: menu
valores:
  cinta: ['Archivo', 'Inicio', 'Transformar', 'Agregar columna', 'Vista']
  menu: ['☐ customer_id', '☑ name', '☐ country', '☐ Usar el nombre de columna original como prefijo', 'Aceptar']
  nombre: 'entregas'
  pasos: ['Origen']
elegir: {cinta: 'Inicio', menu: '☑ name'}
vista:
  columnas: {order_id: entero, customer_id: texto, clientes: tabla}
  filas:
    - [101, 'C1', 'Table']
    - [102, 'C2', 'Table']
    - [103, 'C1', 'Table']
  elegir: 'clientes'
descripcion: El editor con la consulta entregas. La última columna, clientes, dice Table en cada fila. Está abierto su menú, resaltado. Solo name está marcado. customer_id, country y la casilla del prefijo están sin marcar.
```

Con la casilla marcada, la columna se llamaría clientes.name.

### Resultado

```interfaz
app: excel-editor-de-power-query
resaltar: vista-previa
valores:
  cinta: ['Archivo', 'Inicio', 'Transformar', 'Agregar columna', 'Vista']
  boton: 'Cerrar y cargar'
  nombre: 'entregas'
  pasos: ['Origen', 'Se expandió clientes']
  estado: '10 columnas, 8 filas'
elegir: {cinta: 'Inicio', pasos: 'Se expandió clientes'}
vista:
  columnas: {order_id: entero, customer_id: texto, name: texto}
  filas:
    - [101, 'C1', 'Ana']
    - [102, 'C2', 'Luis']
    - [103, 'C1', 'Ana']
    - [104, 'C3', 'Marta']
    - [105, 'C2', 'Luis']
    - [106, 'C1', 'Ana']
    - [107, 'C4', 'Leo']
    - [108, 'C3', 'Marta']
  elegir: 'name'
descripcion: El editor con la consulta entregas. En lugar de clientes está la columna name. 101 C1 Ana, 102 C2 Luis, 103 C1 Ana, 104 C3 Marta, 105 C2 Luis, 106 C1 Ana, 107 C4 Leo y 108 C3 Marta.
```

La figura muestra 3 de las 10 columnas: las nueve de pedidos y name. Cada pedido lleva el nombre de su cliente.

Pulsa Cerrar y cargar. Excel crea la hoja entregas:

```interfaz
app: excel-consultas-y-conexiones
resaltar: lista
valores:
  pestanas-del-panel: ['Consultas', 'Conexiones']
  lista: ['pedidos · 8 filas cargadas.', 'completados · 6 filas cargadas.', 'clientes · 5 filas cargadas.', 'entregas · 8 filas cargadas.']
elegir: {pestanas-del-panel: 'Consultas'}
descripcion: El panel con cuatro consultas. pedidos tiene 8 filas cargadas, completados 6, clientes 5 y entregas 8.
```

## Comprueba

Imagina, sin tocar la hoja, que llegan dos pedidos más: el 109, de C5, y el 110, de C9. En la lista de clientes no hay ningún C9. ¿Qué dirá name en el editor en cada uno? ¿Y en la hoja?

### Respuesta

En el 109, Eva en los dos sitios. En el 110 no hay pareja: el editor dirá null y la hoja mostrará una celda vacía. El pedido no se pierde, porque Externa izquierda conserva todas las filas de pedidos.

## Error frecuente

Que un código esté repetido en la segunda tabla. Si C1 apareciera dos veces en clientes, cada pedido de Ana saldría dos veces:

```datos
tablas:
  - nombre: 'entregas con C1 repetido'
    columnas: ['cuenta', 'antes', 'después']
    filas: [['filas', '8', '11'], ['suma de amount', '2100', '3100']]
    resaltar: {columnas: [después]}
descripcion: Antes hay 8 filas que suman 2100. Si C1 se repite en clientes, salen 11 filas que suman 3100.
```

Compara el número de filas antes y después de combinar. Si crece, busca el código repetido en la segunda consulta. Mira en qué se diferencian esas filas, decide cuál es la buena y deja solo esa.

## Nota

La otra opción de la lista, Combinar consultas, hace lo mismo, pero como un paso más dentro de la consulta abierta.

## Para recordar

La columna que une es la que dice «de quién» o «de qué» es cada fila.

Cuando solo buscas un dato, como el nombre, cada código debe estar una sola vez en la segunda tabla.

## Ejercicio

Una frutería tiene estas dos consultas:

```datos
tablas:
  - nombre: 'ventas'
    columnas: ['fruta', 'kilos']
    filas: [['manzana', 3], ['pera', 2], ['manzana', 1], ['kiwi', 5]]
  - nombre: 'precios'
    columnas: ['fruta', 'precio']
    filas: [['manzana', 2], ['pera', 3], ['uva', 4]]
descripcion: Ventas tiene cuatro filas. Manzana 3 kilos, pera 2, manzana 1 y kiwi 5. Precios tiene tres. Manzana 2, pera 3 y uva 4.
```

Combinas ventas, arriba, con precios, abajo, por la columna fruta. Eliges Externa izquierda y sacas precio.

1. ¿Cuántas filas salen y qué precio tiene cada una?
2. ¿Dónde está la uva?
3. Añades una columna personalizada con `=[kilos]*[precio]`. ¿Qué sale en cada fila?

### Solución

1. Cuatro: manzana 2, pera 3, manzana 2 y kiwi null, porque no está en precios.
2. No aparece. Nadie ha vendido uvas, y solo se conservan todas las filas de ventas.
3. 6, 6, 2 y null. El kiwi se vendió, pero falta apuntar su precio.

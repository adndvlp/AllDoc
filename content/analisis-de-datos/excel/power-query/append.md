---
titulo: Anexar consultas
orden: 80
busqueda: [append, anexar consultas, union all, juntar meses, una tabla debajo de otra]
ensena: anexar-consultas
terminos: [Anexar consultas]
requiere: [analisis-de-datos/excel/power-query/referencia-de-una-consulta, analisis-de-datos/excel/power-query/valor-null, analisis-de-datos/excel/power-query/merge]
referencia: https://support.microsoft.com/es-es/excel/append-queries-power-query
---

## Qué aprenderás

A poner las filas de una consulta debajo de las de otra.

## Para qué sirve

Cada mes tienes una tabla de pedidos. Para sumar el año entero necesitas una sola lista. Copiar y pegar un mes debajo de otro funciona hasta que alguien corrige un pedido viejo.

## Idea intuitiva

Dos hojas de firmas de la misma reunión, una por puerta. Grapas la segunda debajo de la primera y tienes una lista más larga. No hay que emparejar a nadie: son personas distintas, y las dos hojas tienen las mismas columnas.

```datos
tablas:
  - nombre: 'puerta 1'
    columnas: ['nombre', 'firma']
    filas: [['Ana', 'sí'], ['Luis', 'sí']]
  - nombre: 'puerta 2'
    columnas: ['nombre', 'firma']
    filas: [['Marta', 'sí']]
  - nombre: 'juntas'
    columnas: ['nombre', 'firma']
    filas: [['Ana', 'sí'], ['Luis', 'sí'], ['Marta', 'sí']]
    resaltar: {filas: [3]}
descripcion: La hoja de la puerta 1 tiene a Ana y Luis. La de la puerta 2, a Marta. Juntas son una lista con las tres personas y las mismas dos columnas.
```

## Definición precisa

**Anexar consultas** (Append Queries) crea una lista con las filas de la primera consulta y, debajo, las de la segunda.

- Junta las columnas por su nombre. El orden no importa.
- Si una columna solo está en una de las dos, en las filas de la otra sale null.

No es lo mismo que Combinar consultas. Combinar añade columnas al lado, y anexar añade filas debajo.

## Ejemplo [1] · Unir meses

Ya tienes enero. Primero vas a crear febrero y después las vas a juntar.

1. En consultas.xlsx, haz doble clic en pedidos. En la lista de la izquierda, haz clic derecho en pedidos y elige Referencia.
2. En Nombre escribe febrero y pulsa Entrar. En la flecha ▾ de order_date elige Filtros de fecha > Después (After), escribe 31/01/2026, el 31 de enero, y acepta. Quedan 5 pedidos:

```interfaz
app: excel-editor-de-power-query
resaltar: [consultas, vista-previa]
valores:
  cinta: ['Archivo', 'Inicio', 'Transformar', 'Agregar columna', 'Vista']
  consultas: ['pedidos', 'completados', 'clientes', 'entregas', 'enero', 'febrero']
  menu: ['Filtros de fecha ▸', 'Antes…', 'Después…']
  nombre: 'febrero'
  pasos: ['Origen', 'Filas filtradas']
  estado: '9 columnas, 5 filas'
elegir: {cinta: 'Inicio', consultas: 'febrero', menu: 'Después…', pasos: 'Filas filtradas'}
vista:
  columnas: {order_id: entero, order_date: fecha, amount: entero}
  filas:
    - [104, '02/02/2026', 300]
    - [105, '05/02/2026', 100]
    - [106, '05/02/2026', 200]
    - [107, '10/02/2026', 300]
    - [108, '15/02/2026', 100]
  elegir: 'order_date'
descripcion: El editor con la consulta febrero elegida en la lista de la izquierda. Se ven cinco pedidos, del 104 al 108, con fechas del 02/02/2026 al 15/02/2026. Tiene dos pasos, Origen y Filas filtradas.
```

Hoy basta con Después porque no hay pedidos de marzo. Si los hubiera, usarías la condición de dos fechas (Entre, Between), con el primer y el último día de febrero.

3. En Inicio, pulsa Cerrar y cargar. Excel crea la hoja febrero.
4. Haz doble clic en enero, en el panel de consultas. En Inicio, abre Anexar consultas ▾ y elige Anexar consultas para crear una nueva (Append Queries as New).
5. En el cuadro deja Dos tablas (Two tables). La primera es enero. En la segunda elige febrero y pulsa Aceptar:

```interfaz
app: excel-anexar
resaltar: [primera-tabla, segunda-tabla]
valores:
  cantidad: ['◉ Dos tablas', '○ Tres o más tablas']
  primera-tabla: 'enero'
  segunda-tabla: 'febrero'
  botones: ['Aceptar', 'Cancelar']
descripcion: El cuadro Anexar con Dos tablas elegido. La primera tabla es enero y la segunda, febrero.
```

6. En Nombre escribe meses y pulsa Entrar.

### Resultado

```interfaz
app: excel-editor-de-power-query
resaltar: vista-previa
valores:
  cinta: ['Archivo', 'Inicio', 'Transformar', 'Agregar columna', 'Vista']
  boton: 'Cerrar y cargar'
  nombre: 'meses'
  pasos: ['Origen']
  estado: '9 columnas, 8 filas'
elegir: {cinta: 'Inicio'}
vista:
  columnas: {order_id: entero, order_date: fecha, amount: entero}
  filas:
    - [101, '05/01/2026', 200]
    - [102, '10/01/2026', 300]
    - [103, '20/01/2026', 600]
    - [104, '02/02/2026', 300]
    - [105, '05/02/2026', 100]
    - [106, '05/02/2026', 200]
    - [107, '10/02/2026', 300]
    - [108, '15/02/2026', 100]
descripcion: El editor con la consulta meses y sus ocho pedidos, del 101 al 108. Los tres primeros son de enero y los cinco siguientes de febrero.
```

3 + 5 = 8 filas, y siguen siendo 9 columnas. Los importes suman 1100 + 1000 = 2100.

Son los mismos ocho pedidos del principio, y por eso es fácil comprobar que no falta ninguno. En tu trabajo, cada mes vendría de una tabla distinta.

En Inicio, pulsa Cerrar y cargar. Excel crea la hoja meses:

```interfaz
app: excel-consultas-y-conexiones
resaltar: lista
valores:
  pestanas-del-panel: ['Consultas', 'Conexiones']
  lista: ['pedidos · 8 filas cargadas.', 'completados · 6 filas cargadas.', 'clientes · 5 filas cargadas.', 'entregas · 8 filas cargadas.', 'enero · 3 filas cargadas.', 'febrero · 5 filas cargadas.', 'meses · 8 filas cargadas.']
elegir: {pestanas-del-panel: 'Consultas'}
descripcion: El panel con siete consultas. pedidos 8 filas cargadas, completados 6, clientes 5, entregas 8, enero 3, febrero 5 y meses 8.
```

## Comprueba

Llega marzo con 4 pedidos. Tiene todas las columnas menos channel, por donde llegó el pedido. Lo anexas a meses. ¿Cuántas filas y columnas hay? ¿Qué sale en channel en los pedidos de marzo?

### Respuesta

8 + 4 = 12 filas y 9 columnas. En las 4 filas de marzo, channel es null, porque esa tabla no lo tenía.

## Error frecuente

Que el mismo dato tenga otro nombre en una de las tablas. Basta una mayúscula:

```datos
tablas:
  - nombre: 'un mes con Amount'
    columnas: ['order_id', 'amount', 'Amount']
    filas: [['101', '200', 'null'], ['109', 'null', '80']]
    resaltar: {columnas: [amount, Amount]}
descripcion: El pedido 101 tiene 200 en amount y null en Amount. El 109, de otro mes, tiene null en amount y 80 en Amount.
```

Salen dos columnas medio vacías, y al sumar amount faltan los pedidos del otro mes. Si el resultado tiene más columnas que cada tabla, busca un nombre distinto. Cámbialo con doble clic en el encabezado, en la consulta de ese mes.

## Para recordar

Cuenta filas: el resultado tiene que ser la suma.

Con doce meses, elige Tres o más tablas y pásalos todos de una vez.

## Ejercicio

Dos tiendas te mandan lo que vendieron:

```datos
tablas:
  - nombre: 'norte'
    columnas: ['producto', 'cantidad']
    filas: [['pan', 10], ['leche', 6]]
  - nombre: 'sur'
    columnas: ['producto', 'cantidad', 'nota']
    filas: [['pan', 4, 'oferta'], ['queso', 2, 'nuevo']]
descripcion: Norte vendió 10 panes y 6 leches. Sur vendió 4 panes, con la nota oferta, y 2 quesos, con la nota nuevo.
```

1. Anexas norte y sur. ¿Cuántas filas y columnas salen?
2. ¿En qué filas es null la columna nota?
3. Agrupas el resultado por producto y sumas cantidad. ¿Qué sale?

### Solución

1. Cuatro filas y tres columnas: producto, cantidad y nota.
2. En las dos de norte, pan 10 y leche 6, porque esa tienda no manda notas.
3. pan 14, leche 6 y queso 2. En total 22, lo mismo que 10 + 6 + 4 + 2.

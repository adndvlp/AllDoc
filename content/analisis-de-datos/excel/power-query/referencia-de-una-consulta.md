---
titulo: Referencia de una consulta
orden: 78
busqueda: [reference, duplicate, duplicar una consulta, consulta que depende de otra, reutilizar pasos]
ensena: referencia-de-una-consulta
terminos: [referencia de una consulta]
requiere: [analisis-de-datos/excel/power-query/filtrar-y-seleccionar-columnas]
referencia: https://support.microsoft.com/es-es/excel/manage-queries-power-query
---

## Qué aprenderás

A empezar una consulta donde termina otra, sin repetir sus pasos.

## Para qué sirve

Quieres una hoja solo con los pedidos de enero. La consulta pedidos ya arregla los tipos. Si repites esos pasos en otra consulta, tendrás que corregir en dos sitios cada vez que algo cambie.

## Idea intuitiva

La receta de la pizza puede decir «usa la salsa de la página 4» o traer la salsa copiada entera. Un día mejoras la salsa de la página 4. La primera pizza mejora también. La segunda sigue con la salsa vieja.

```datos
tablas:
  - nombre: 'cambias la salsa de la página 4'
    columnas: ['la pizza', 'su salsa']
    filas: [['dice «página 4»', 'nueva'], ['la trae copiada', 'vieja']]
    resaltar: {filas: [1]}
descripcion: Al cambiar la salsa de la página 4, la pizza que dice página 4 lleva la salsa nueva. La que la trae copiada sigue con la vieja.
```

## Definición precisa

Una **referencia de una consulta** (reference) es una consulta nueva cuyo Origen es el resultado de otra. Los cambios en la primera llegan a la segunda.

Duplicar (Duplicate) hace otra cosa: copia todos los pasos. Desde ese momento, cada una va por su lado. En la tabla, la última columna dice si la nueva sigue los cambios que hagas después en la primera:

```datos
tablas:
  - nombre: 'dos maneras de empezar'
    columnas: ['orden', 'pasos', '¿los sigue?']
    filas: [['Referencia', '1', 'sí'], ['Duplicar', 'todos', 'no']]
    resaltar: {filas: [1]}
descripcion: Una referencia nace con un paso y sigue los cambios de la primera. Un duplicado nace con todos los pasos y no los sigue.
```

## Ejemplo [1] · Pedidos de enero

1. En consultas.xlsx, haz doble clic en pedidos, en el panel de consultas.
2. A la izquierda del editor está la lista de consultas. Si está cerrada, pulsa la flecha › para abrirla. Haz clic derecho en pedidos y elige Referencia (Reference):

```interfaz
app: excel-editor-de-power-query
resaltar: [consultas, menu]
valores:
  cinta: ['Archivo', 'Inicio', 'Transformar', 'Agregar columna', 'Vista']
  consultas: ['pedidos', 'completados', 'clientes', 'entregas']
  menu: ['Copiar', 'Eliminar', 'Duplicar', 'Referencia']
  nombre: 'pedidos'
  pasos: ['Origen', 'Tipo cambiado']
elegir: {cinta: 'Inicio', consultas: 'pedidos', menu: 'Referencia'}
vista:
  columnas: {order_id: entero, order_date: fecha, amount: entero}
  filas:
    - [101, '05/01/2026', 200]
    - [102, '10/01/2026', 300]
    - [103, '20/01/2026', 600]
descripcion: El editor con la lista de consultas a la izquierda, con pedidos elegida. Está abierto su menú, resaltado, con Referencia elegido.
```

3. Aparece una consulta nueva con un solo paso, Origen. En Nombre escribe enero y pulsa Entrar.
4. Haz clic en la flecha ▾ de order_date (fecha del pedido) y elige Filtros de fecha (Date Filters) > Antes (Before).
5. En el cuadro, escribe 01/02/2026, el 1 de febrero, con el orden de día y mes de tu computadora. Pulsa Aceptar:

```interfaz
app: excel-filtrar-filas
resaltar: valor
valores:
  columna: 'order_date'
  condicion: 'es anterior a'
  valor: '01/02/2026'
  botones: ['Aceptar', 'Cancelar']
descripcion: El cuadro Filtrar filas, en modo Básico. Conserva las filas donde order_date es anterior a 01/02/2026. El valor está resaltado.
```

6. Comprueba que quedan tres pedidos:

```interfaz
app: excel-editor-de-power-query
resaltar: [vista-previa, pasos]
valores:
  cinta: ['Archivo', 'Inicio', 'Transformar', 'Agregar columna', 'Vista']
  boton: 'Cerrar y cargar'
  consultas: ['pedidos', 'completados', 'clientes', 'entregas', 'enero']
  menu: ['Filtros de fecha ▸', 'Antes…', 'Después…']
  nombre: 'enero'
  pasos: ['Origen', 'Filas filtradas']
  estado: '9 columnas, 3 filas'
elegir: {cinta: 'Inicio', consultas: 'enero', menu: 'Antes…', pasos: 'Filas filtradas'}
vista:
  columnas: {order_id: entero, order_date: fecha, amount: entero}
  filas:
    - [101, '05/01/2026', 200]
    - [102, '10/01/2026', 300]
    - [103, '20/01/2026', 600]
  elegir: 'order_date'
descripcion: El editor con la consulta enero. A la izquierda se añadió enero a la lista. Quedan tres pedidos, 101 del 05/01/2026 con 200, 102 del 10/01/2026 con 300 y 103 del 20/01/2026 con 600. Tiene dos pasos, Origen y Filas filtradas.
```

7. En Inicio, pulsa Cerrar y cargar.

### Resultado

Una hoja nueva, enero, con los pedidos 101, 102 y 103. Sus importes suman 200 + 300 + 600 = 1100. La fecha ya tenía su tipo, porque ese paso está en pedidos.

```interfaz
app: excel-consultas-y-conexiones
resaltar: lista
valores:
  pestanas-del-panel: ['Consultas', 'Conexiones']
  lista: ['pedidos · 8 filas cargadas.', 'completados · 6 filas cargadas.', 'clientes · 5 filas cargadas.', 'entregas · 8 filas cargadas.', 'enero · 3 filas cargadas.']
elegir: {pestanas-del-panel: 'Consultas'}
descripcion: El panel con cinco consultas. pedidos tiene 8 filas cargadas, completados 6, clientes 5, entregas 8 y enero 3.
```

## Comprueba

Imagina que en pedidos añades un paso que quita los pedidos cancelled. ¿Cuántas filas tendrá enero después de actualizar? ¿Y si la hubieras creado con Duplicar?

### Respuesta

Con la referencia, 2: el 103 está cancelado y ya no llega desde pedidos. Con un duplicado seguirían las 3, porque tiene su propia copia de los pasos.

## Error frecuente

Cambiar en pedidos el nombre de una columna que enero necesita. Si order_date pasa a llamarse fecha, el filtro de enero busca order_date, no la encuentra y da Error. Antes de cambiar un nombre, piensa qué consultas salen de esa. Si ya falló, borra ese paso de enero y vuelve a hacer el filtro.

## Para recordar

¿Quieres que siga a la otra? Referencia. ¿Quieres probar algo aparte? Duplicar.

Arregla los datos una vez, en la primera consulta de la cadena.

## Ejercicio

La consulta gastos tiene tres pasos: Origen, Tipo cambiado y Filas filtradas. De ella creas casa, con Referencia, y viajes, con Duplicar.

1. ¿Cuántos pasos tiene cada una al nacer?
2. En gastos añades un paso que quita una columna. ¿A cuál de las dos le falta después?
3. Quieres probar otro filtro en el tercer paso sin tocar gastos. ¿Desde cuál de las dos puedes?

### Solución

1. casa, uno: Origen. viajes, tres, los mismos que gastos.
2. A casa, que recibe el resultado de gastos. viajes no cambia.
3. Desde viajes, que tiene su propia copia de ese paso. En casa el paso no aparece: está en gastos.

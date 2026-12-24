---
titulo: Parámetro de una consulta
orden: 105
busqueda: [query parameter, administrar parámetros, manage parameters, valor actual, consulta con parámetro, límite que cambia]
ensena: parametro-de-una-consulta
terminos: [parámetro de una consulta]
requiere: [analisis-de-datos/excel/power-query/referencia-de-una-consulta, analisis-de-datos/excel/power-query/parametros-y-lenguaje-m]
referencia: https://support.microsoft.com/es-es/excel/create-a-parameter-query-power-query
---

## Qué aprenderás

A guardar en un solo sitio un valor que usan tus consultas.

## Para qué sirve

Este mes llamas grande a un pedido desde 200. Ese 200 está escrito dentro de un paso. El mes que viene serán 300, y tendrás que recordar en qué consultas estaba y cambiarlo en cada una.

## Idea intuitiva

En la entrada de la feria hay un cartel: «altura mínima, 120 cm». En cada atracción miran ese cartel. Si mañana dice 130, cambia para todas, sin avisar a nadie.

```datos
tablas:
  - nombre: 'altura mínima: 120'
    columnas: ['quién', 'mide', '¿sube?']
    filas: [['Ana', 125, 'sí'], ['Luis', 118, 'no']]
  - nombre: 'altura mínima: 130'
    columnas: ['quién', 'mide', '¿sube?']
    filas: [['Ana', 125, 'no'], ['Luis', 118, 'no']]
    resaltar: {filas: [1]}
descripcion: 'Con el cartel en 120, Ana, que mide 125, sube, y Luis, que mide 118, no. Con el cartel en 130, ninguno sube. Ana, resaltada, no ha crecido ni encogido: cambió el cartel.'
```

## Definición precisa

Un **parámetro de una consulta** (query parameter) es un valor con nombre. Se guarda aparte, y los pasos lo piden por su nombre.

- Se crea con Administrar parámetros (Manage Parameters), en la pestaña Inicio del editor.
- Lleva un nombre, un tipo y un valor actual (Current Value).
- Si cambias el valor actual, cambia el resultado de todos los pasos que lo usan.

## Ejemplo [1] · Un mínimo para los pedidos grandes

1. En consultas.xlsx, haz doble clic en pedidos, en el panel de consultas. En Inicio, abre Administrar parámetros ▾ y elige Nuevo parámetro (New Parameter):

```interfaz
app: excel-editor-de-power-query
resaltar: lista
valores:
  cinta: ['Archivo', 'Inicio', 'Transformar', 'Agregar columna', 'Vista']
  boton: 'Administrar parámetros ▾'
  lista: ['Administrar parámetros', 'Editar parámetros', 'Nuevo parámetro']
  nombre: 'pedidos'
elegir: {cinta: 'Inicio', lista: 'Nuevo parámetro'}
vista:
  columnas: {order_id: entero, status: texto, amount: entero}
  filas:
    - [101, 'completed', 200]
    - [102, 'completed', 300]
    - [103, 'cancelled', 600]
descripcion: El editor con la consulta pedidos y el botón Administrar parámetros abierto. En la lista, resaltada, está elegido Nuevo parámetro.
```

2. En Nombre escribe minimo, sin tilde, para escribirlo siempre igual. En Tipo elige Número decimal. amount es Número entero, pero los dos son números y se pueden comparar. En Valor actual escribe 200. Pulsa Aceptar:

```interfaz
app: excel-administrar-parametros
resaltar: [nombre, tipo, valor-actual]
valores:
  lista: ['minimo']
  nombre: 'minimo'
  tipo: 'Número decimal'
  valor-actual: '200'
  botones: ['Aceptar', 'Cancelar']
elegir: {lista: 'minimo'}
descripcion: El cuadro Administrar parámetros. El parámetro se llama minimo, su tipo es Número decimal y su valor actual es 200.
```

3. En la lista de la izquierda, haz clic derecho en pedidos y elige Referencia. En Nombre escribe grandes y pulsa Entrar.
4. En la flecha ▾ de amount (importe) elige Filtros de número (Number Filters) > Mayor o igual que (Greater Than Or Equal To):

```interfaz
app: excel-editor-de-power-query
resaltar: menu
valores:
  cinta: ['Archivo', 'Inicio', 'Transformar', 'Agregar columna', 'Vista']
  menu: ['Filtros de número ▸', 'Es igual a…', 'Mayor que…', 'Mayor o igual que…']
  nombre: 'grandes'
  pasos: ['Origen']
elegir: {cinta: 'Inicio', menu: 'Mayor o igual que…', pasos: 'Origen'}
vista:
  columnas: {order_id: entero, status: texto, amount: entero}
  filas:
    - [101, 'completed', 200]
    - [102, 'completed', 300]
    - [103, 'cancelled', 600]
  elegir: 'amount'
descripcion: El editor con la consulta grandes y el menú de la columna amount abierto. Se ha entrado en Filtros de número y está elegida la condición Mayor o igual que.
```

5. A la izquierda del valor hay un botón. Púlsalo y elige Parámetro (Parameter). Al lado aparece minimo. Pulsa Aceptar:

```interfaz
app: excel-filtrar-filas
resaltar: [clase-de-valor, valor]
valores:
  columna: 'amount'
  condicion: 'es mayor o igual que'
  clase-de-valor: 'Parámetro ▾'
  valor: 'minimo'
  botones: ['Aceptar', 'Cancelar']
descripcion: El cuadro Filtrar filas. Conserva las filas donde amount es mayor o igual que el parámetro minimo. El botón de la izquierda dice Parámetro.
```

### Resultado

```interfaz
app: excel-editor-de-power-query
resaltar: [formula, vista-previa]
valores:
  cinta: ['Archivo', 'Inicio', 'Transformar', 'Agregar columna', 'Vista']
  consultas: ['pedidos', 'minimo', 'grandes']
  formula: '= Table.SelectRows(Origen, each [amount] >= minimo)'
  nombre: 'grandes'
  pasos: ['Origen', 'Filas filtradas']
  estado: '9 columnas, 6 filas'
elegir: {cinta: 'Inicio', consultas: 'grandes', pasos: 'Filas filtradas'}
vista:
  columnas: {order_id: entero, status: texto, amount: entero}
  filas:
    - [101, 'completed', 200]
    - [102, 'completed', 300]
    - [103, 'cancelled', 600]
    - [104, 'completed', 300]
    - [106, 'completed', 200]
    - [107, 'pending', 300]
descripcion: El editor con la consulta grandes y seis pedidos. 101 con 200, 102 con 300, 103 con 600, 104 con 300, 106 con 200 y 107 con 300. En la barra de fórmulas, el filtro dice each [amount] >= minimo.
```

Quedan 6 pedidos. Mira la barra de fórmulas del editor, encima de los datos: el paso no dice 200, dice minimo. Si no ves la barra, márcala en la pestaña Vista (View). La lista de la izquierda tiene más consultas; la figura muestra solo las tres de este ejemplo.

## Comprueba

En la lista de la izquierda, haz clic en minimo, escribe 300 en Valor actual y pulsa Entrar. Antes de volver a grandes, piensa qué pedidos quedarán.

### Respuesta

Cuatro: 102, 103, 104 y 107. El 101 y el 106 son de 200 y ya no llegan. No has tocado ningún paso de grandes.

Cierra el editor con la X y descarta los cambios.

## Error frecuente

Elegir Texto como tipo del parámetro. Entonces 200 es un texto, amount es un número y el filtro da Error, porque no puede decir cuál de los dos es mayor. El parámetro y la columna tienen que ser de la misma clase: números con números, texto con texto y fechas con fechas.

## Nota

- Si cargas las consultas, cambias el valor sin rehacer nada: en el panel, haz doble clic en minimo, escribe el valor nuevo, cierra y carga con el botón de la pestaña Inicio y pulsa Datos > Actualizar todo.
- En LAMBDA también hay parámetros. Allí son los huecos que llenas cada vez que usas la función. Aquí es un valor que se queda guardado.

## Para recordar

¿Vas a escribir el mismo número en dos consultas? Antes de hacerlo, ponle nombre.

Que el nombre diga para qué es: minimo se entiende, valor1 no.

## Ejercicio

Una biblioteca tiene un parámetro limite, de 15 días, y dos consultas. atrasados deja los préstamos con días mayor que limite. a_tiempo deja los que tienen días menor o igual que limite.

```datos
tablas:
  - nombre: 'préstamos'
    columnas: ['libro', 'días']
    filas: [['mapas', 12], ['cuentos', 25], ['poemas', 31], ['recetas', 15]]
descripcion: Cuatro préstamos. Mapas lleva 12 días, cuentos 25, poemas 31 y recetas 15.
```

1. ¿Cuántos libros hay en cada consulta?
2. La biblioteca amplía el plazo a 30 días. ¿Cuántos sitios tienes que cambiar y cuántos libros quedan en cada consulta?
3. ¿Qué podría pasar si el 15 estuviera escrito en los dos pasos y cambiaras solo uno?

### Solución

1. Dos en cada una. Atrasados, cuentos y poemas. A tiempo, mapas y recetas: 15 no es mayor que 15.
2. Uno, el valor actual de limite. En atrasados queda uno, poemas. A tiempo hay tres.
3. Un libro podría salir en las dos listas o en ninguna. Con atrasados en 15 y a_tiempo en 30, cuentos estaría en las dos.

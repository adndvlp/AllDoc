---
titulo: Pasos aplicados
orden: 15
busqueda: [applied steps, deshacer un paso, borrar un paso, editar una consulta, historial de cambios]
ensena: pasos-aplicados
terminos: [paso aplicado, pasos aplicados]
requiere: [analisis-de-datos/excel/power-query/definicion]
referencia: https://learn.microsoft.com/en-us/power-query/applied-steps
---

## Qué aprenderás

A mirar una consulta paso a paso y a quitar un cambio sin perder los demás.

## Para qué sirve

La semana pasada quitaste el precio por unidad de la consulta pedidos. Hoy te hace falta. No quieres empezar de cero solo por ese cambio.

## Idea intuitiva

Dibujas una casa en un papel. Encima pones una hoja transparente con el jardín y, sobre ella, otra con la cerca. Si ya no quieres el jardín, sacas su hoja. La casa y la cerca siguen ahí.

```datos
tablas:
  - nombre: 'cada hoja que pones'
    columnas: ['hoja', 'se ve']
    filas: [['papel', 'casa'], ['jardín', 'casa y jardín'], ['cerca', 'casa, jardín y cerca']]
  - nombre: 'sin la hoja del jardín'
    columnas: ['hoja', 'se ve']
    filas: [['papel', 'casa'], ['cerca', 'casa y cerca']]
    resaltar: {filas: [2]}
descripcion: Con las tres hojas se ven la casa, el jardín y la cerca. Al sacar la hoja del jardín se ven la casa y la cerca, resaltadas.
```

## Definición precisa

Cada cambio que haces en el editor queda en una lista, a la derecha, como un **paso aplicado** (applied step). Excel los hace en orden, de arriba abajo. Cada paso parte de lo que dejó el anterior.

- **Mirar:** al hacer clic en un paso, la vista previa muestra los datos como estaban justo después de él. No se borra nada. Si haces un cambio con ese paso elegido, Excel pregunta si quieres insertar un paso y lo pone justo detrás. Para añadirlo al final, haz clic antes en el último.
- **Quitar:** al pasar el ratón por un paso aparece una X a su izquierda. Al pulsarla, ese cambio desaparece y los demás se quedan.
- **Corregir:** algunos pasos tienen un engranaje a la derecha. Abre otra vez el cuadro donde los configuraste.

## Ejemplo [1] · Recuperar una columna

1. En consultas.xlsx, busca el panel de la derecha. Si no lo ves, pulsa Datos > Consultas y conexiones. Haz doble clic en pedidos y se abre el editor con sus tres pasos:

```interfaz
app: excel-consultas-y-conexiones
resaltar: lista
valores:
  pestanas-del-panel: ['Consultas', 'Conexiones']
  lista: ['pedidos · 8 filas cargadas.']
elegir: {pestanas-del-panel: 'Consultas'}
descripcion: El panel Consultas y conexiones. En la lista, resaltada, está pedidos, con 8 filas cargadas.
```

2. Haz clic en Origen (Source). La tabla vuelve a tener unit_price, y sus encabezados llevan el icono ABC 123, porque en ese momento Excel aún no había elegido los tipos:

```interfaz
app: excel-editor-de-power-query
resaltar: [vista-previa, pasos]
valores:
  cinta: ['Archivo', 'Inicio', 'Transformar', 'Agregar columna', 'Vista']
  nombre: 'pedidos'
  pasos: ['Origen', 'Tipo cambiado', 'Columnas quitadas']
  estado: '9 columnas, 8 filas'
elegir: {cinta: 'Inicio', pasos: 'Origen'}
vista:
  columnas: {quantity: cualquiera, unit_price: cualquiera, status: cualquiera}
  filas:
    - [2, 100, 'completed']
    - [1, 300, 'completed']
    - [2, 300, 'cancelled']
descripcion: El editor con la consulta pedidos y el paso Origen elegido, resaltado en la lista de pasos. La vista previa muestra quantity, unit_price y status con el icono ABC 123, sin tipo elegido. Abajo dice 9 columnas, 8 filas.
```

3. Haz clic en los otros dos pasos, uno tras otro, y mira la cuenta de abajo:

```datos
tablas:
  - nombre: 'pasos de pedidos'
    columnas: ['paso', 'columnas']
    filas: [['Origen', 9], ['Tipo cambiado', 9], ['Columnas quitadas', 8]]
    resaltar: {columnas: [columnas]}
descripcion: Después de Origen hay 9 columnas. Después de Tipo cambiado sigue habiendo 9. Después de Columnas quitadas quedan 8.
```

Solo el último cambia la cuenta, porque quitó unit_price. Tipo cambiado no quita nada: elige los tipos.

4. Pasa el ratón por Columnas quitadas (Removed Columns) y pulsa la X que aparece a su izquierda. La consulta se queda con dos pasos:

```interfaz
app: excel-editor-de-power-query
resaltar: [boton, pasos]
valores:
  cinta: ['Archivo', 'Inicio', 'Transformar', 'Agregar columna', 'Vista']
  boton: 'Cerrar y cargar'
  nombre: 'pedidos'
  pasos: ['Origen', 'Tipo cambiado']
  estado: '9 columnas, 8 filas'
elegir: {cinta: 'Inicio', pasos: 'Tipo cambiado'}
vista:
  columnas: {quantity: entero, unit_price: entero, status: texto}
  filas:
    - [2, 100, 'completed']
    - [1, 300, 'completed']
    - [2, 300, 'cancelled']
descripcion: El editor sin el paso Columnas quitadas. En la lista, resaltada, quedan Origen y Tipo cambiado. La vista previa muestra quantity, unit_price y status. Abajo dice 9 columnas, 8 filas. Arriba está el botón Cerrar y cargar.
```

5. En Inicio, pulsa Cerrar y cargar.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: consultas.xlsx - Excel
  barra-de-formulas: '100'
  pestanas: ['pedidos', 'Sales', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['order_id', 'order_date', 'customer_id', 'product_id', 'quantity', 'unit_price', 'status', 'channel', 'amount']
    - ['101', '05/01/2026', 'C1', 'P1', '2', '100', 'completed', 'Online', '200']
    - ['102', '10/01/2026', 'C2', 'P2', '1', '300', 'completed', 'Store', '300']
    - ['103', '20/01/2026', 'C1', 'P2', '2', '300', 'cancelled', 'Online', '600']
    - ['104', '02/02/2026', 'C3', 'P1', '3', '100', 'completed', 'Online', '300']
    - ['105', '05/02/2026', 'C2', 'P3', '2', '50', 'completed', 'Store', '100']
    - ['106', '05/02/2026', 'C1', 'P3', '4', '50', 'completed', 'Online', '200']
    - ['107', '10/02/2026', 'C4', 'P2', '1', '300', 'pending', 'Store', '300']
    - ['108', '15/02/2026', 'C3', 'P3', '2', '50', 'completed', 'Online', '100']
  pestana: pedidos
  mostrar: F1:H9
  seleccionar: F2
  tabla: A1:I9
descripcion: 'La hoja pedidos con nueve columnas. Se ven unit_price, status y channel: el precio por unidad ha vuelto a la columna F.'
```

La hoja pedidos tiene otra vez 9 columnas y 8 filas. El precio por unidad ha vuelto, y los tipos que eligió Excel siguen puestos. Algunas versiones ponen al final las columnas que vuelven. Si te pasa, no importa: es la misma columna.

## Comprueba

Otra consulta tiene estos pasos, en este orden. ¿Qué columnas faltarán al cargar si borras el tercero?

```datos
tablas:
  - nombre: 'pasos'
    columnas: ['paso', 'qué hace']
    filas: [['Origen', 'lee 9 columnas'], ['Tipo cambiado', 'pone los tipos'], ['Columnas quitadas', 'quita channel'], ['Filas filtradas', 'quita 2 filas'], ['Columnas quitadas1', 'quita status']]
    resaltar: {filas: [3]}
descripcion: Cinco pasos. Origen lee 9 columnas. Tipo cambiado pone los tipos. Columnas quitadas, resaltado, quita channel. Filas filtradas quita 2 filas. Columnas quitadas1 quita status.
```

### Respuesta

Solo status. El paso que quitaba channel ya no está, y los dos siguientes se siguen haciendo. Quedan 9 − 1 = 8 columnas.

## Error frecuente

Borrar un paso del que depende otro. Cambias el nombre de amount a total y en el paso siguiente quitas total. Si borras el cambio de nombre, el paso siguiente busca total y ya no existe. El editor avisa con un error que dice que no encuentra la columna. Borra también ese paso, o repite los dos.

## Nota

El editor no tiene botón de deshacer. La lista hace ese papel: el último cambio se deshace borrando el último paso. A veces Excel junta en un solo paso varios cambios seguidos de la misma clase, como quitar dos columnas. Al borrarlo se deshacen todos.

## Para recordar

Si algo sale raro, recorre los pasos hasta ver dónde se torció.

Se puede volver atrás hoy o dentro de un mes.

## Ejercicio

Una consulta lee 500 filas. Sus pasos son Origen, Tipo cambiado, Filas superiores quitadas, que quita las 3 primeras filas, y Columnas quitadas, que quita una de las 7 columnas.

1. ¿Cuántas filas y columnas se ven con Columnas quitadas elegido?
2. ¿Y con Tipo cambiado elegido?
3. Borras Filas superiores quitadas. ¿Cuántas filas y columnas se cargan?

### Solución

1. 500 − 3 = 497 filas y 7 − 1 = 6 columnas: ya se han hecho los cuatro pasos.
2. 500 filas y 7 columnas. En ese momento aún no se había quitado nada.
3. 500 filas y 6 columnas. Vuelven las 3 filas, y la columna se sigue quitando.

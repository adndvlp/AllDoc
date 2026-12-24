---
titulo: Lenguaje M
orden: 100
busqueda: [M language, applied steps, parameter, editor avanzado, advanced editor, código de una consulta, let in]
ensena: lenguaje-m
terminos: [lenguaje M, Editor avanzado]
requiere: [analisis-de-datos/excel/power-query/pasos-aplicados, analisis-de-datos/excel/power-query/filtrar-y-seleccionar-columnas]
referencia: https://learn.microsoft.com/es-es/powerquery-m/quick-tour-of-the-power-query-m-formula-language
---

## Qué aprenderás

A leer el texto que el editor escribe por ti con cada paso, y a cambiarlo.

## Para qué sirve

Una compañera tiene una consulta que te vendría bien. No puede mandarte sus clics. Puede mandarte nueve líneas de texto que hacen lo mismo.

## Idea intuitiva

Una receta escrita con cuidado le pone nombre a cada cosa que sale. Después usa ese nombre en la línea siguiente. Al final dice qué se lleva a la mesa.

```datos
tablas:
  - nombre: 'receta de pan'
    columnas: ['nombre', 'qué se hace']
    filas: [['Masa', 'mezclar harina y agua'], ['Pan', 'hornear Masa'], ['a la mesa', 'Pan']]
    resaltar: {filas: [2]}
descripcion: La receta tiene dos pasos. Masa es mezclar harina y agua. Pan, resaltado, es hornear Masa. A la mesa se lleva Pan.
```

## Definición precisa

El **lenguaje M** (M language) es la forma en que el editor escribe tus pasos. Cada cambio añade un paso, que puede ocupar varias líneas. El texto completo se ve en el **Editor avanzado** (Advanced Editor), en la pestaña Inicio.

Todas las consultas tienen esta forma:

- `let` abre la lista de pasos.
- Cada paso es un nombre, un signo igual y lo que hace. Suele usar el nombre del paso anterior.
- Los pasos se separan con comas. El último no lleva.
- `in` dice qué paso se entrega.

Los textos van entre comillas y los números no. Las mayúsculas cuentan en todo: también en los nombres de los pasos y de las columnas.

## Ejemplo [1] · Filtrar con M

Vas a escribir una consulta entera que deja los pedidos completados.

1. En consultas.xlsx, pulsa Datos > Obtener datos > Desde otros orígenes (From Other Sources) > Consulta en blanco (Blank Query). Se abre el editor sin datos.

```interfaz
app: excel-menu
resaltar: lista
valores:
  cinta: ['Archivo', 'Inicio', 'Insertar', 'Fórmulas', 'Datos']
  boton: 'Obtener datos ▾'
  lista: ['De un archivo ▸', 'De una base de datos ▸', 'Desde otros orígenes ▸', 'Consulta en blanco']
elegir: {cinta: 'Datos', lista: 'Consulta en blanco'}
descripcion: La pestaña Datos con el botón Obtener datos abierto. En la lista, resaltada, se ha entrado en Desde otros orígenes y está elegida Consulta en blanco.
```

2. En Inicio, pulsa Editor avanzado. Borra lo que haya y escribe esto. También puedes copiarlo y pegarlo:

```powerquery
let
  Origen = Excel.CurrentWorkbook()
    {[Name="tSales"]}[Content],
  Completados = Table.SelectRows(
    Origen,
    each [status] = "completed"
  )
in
  Completados
```

3. Mira abajo. Si dice que no se han detectado errores de sintaxis, pulsa Listo (Done):

```interfaz
app: excel-editor-avanzado
resaltar: [codigo, comprobacion]
valores:
  consulta: 'Consulta1'
  codigo: ['let', '  Origen = Excel.CurrentWorkbook()', '    {[Name="tSales"]}[Content],', '  Completados = Table.SelectRows(', '    Origen,', '    each [status] = "completed"', '  )', 'in', '  Completados']
  comprobacion: '✓ No se han detectado errores de sintaxis.'
  botones: ['Listo', 'Cancelar']
descripcion: El Editor avanzado con las nueve líneas del código, de let a Completados. Abajo dice que no se han detectado errores de sintaxis, y está el botón Listo.
```

### Resultado

```interfaz
app: excel-editor-de-power-query
resaltar: [vista-previa, pasos]
valores:
  cinta: ['Archivo', 'Inicio', 'Transformar', 'Agregar columna', 'Vista']
  nombre: 'Consulta1'
  pasos: ['Origen', 'Completados']
  estado: '9 columnas, 6 filas'
elegir: {cinta: 'Inicio', pasos: 'Completados'}
vista:
  columnas: {order_id: cualquiera, status: cualquiera, amount: cualquiera}
  filas:
    - [101, 'completed', 200]
    - [102, 'completed', 300]
    - [104, 'completed', 300]
    - [105, 'completed', 100]
    - [106, 'completed', 200]
    - [108, 'completed', 100]
descripcion: El editor con seis pedidos, todos completed. 101, 102, 104, 105, 106 y 108. Los pasos son Origen y Completados, los nombres que hay en el código. Las columnas llevan el icono ABC 123.
```

Los mismos seis pedidos que sacaste con el menú de filtro. En la lista de pasos están los dos nombres que escribiste. Línea por línea:

- `Origen` toma de este libro la tabla que se llama tSales. `[Content]` pide lo que hay dentro de ella. En un libro sin una tabla con ese nombre, da Error.
- `Completados` usa `Table.SelectRows`, que deja pasar las filas que cumplen una condición. Dentro del paréntesis recibe dos cosas, la tabla y la condición. La coma que va detrás de ese `Origen` separa esas dos cosas, no dos pasos.
- `each` quiere decir «en cada fila»: en cada fila, ¿status es igual a completed?
- Después de `in` va `Completados`, y eso es lo que ves.

Las columnas no tienen tipo, porque ningún paso se lo pone.

Cierra el editor con la X y descarta los cambios.

## Comprueba

¿Qué cambiarías en el código para quedarte con los pedidos de 300 o más, sea cual sea su estado? El signo `>=` significa lo mismo que en la hoja. ¿Cuántas filas saldrían?

### Respuesta

La condición: `each [amount] >= 300`, sin comillas, porque es un número. Salen 4 filas: 102, 103, 104 y 107. Convendría cambiar también el nombre Completados, en los dos sitios donde aparece.

## Error frecuente

Olvidar la coma al añadir un paso en medio. El cuadro avisa abajo de que hay un error. La línea que señala suele ser la siguiente a la que falla, así que mira también la de arriba.

## Nota

Haz doble clic en completados y abre su Editor avanzado: ahí está lo que hiciste con clics. Si el nombre de un paso tiene espacios, en el código lleva # y comillas:

```datos
tablas:
  - nombre: 'un paso de completados'
    columnas: ['dónde', 'cómo se ve']
    filas: [['lista de pasos', 'Filas filtradas'], ['código', '#"Filas filtradas"']]
descripcion: El mismo paso escrito de dos maneras. En la lista de pasos, Filas filtradas. En el código, almohadilla y el nombre entre comillas.
```

Pulsa Cancelar y después cierra el editor con la X. Así no cambias nada.

## Para recordar

Para entender una consulta ajena, empieza por la última línea y sube.

Casi todo se puede hacer con clics. Leer M te sirve para saber qué hizo otra persona con los suyos.

## Ejercicio

La tabla tGastos tiene cuatro filas, y alguien te manda este código:

```datos
tablas:
  - nombre: 'tGastos'
    columnas: ['gasto', 'importe']
    filas: [['luz', 60], ['agua', 35], ['gas', 50], ['renta', 400]]
descripcion: La tabla tGastos. Luz 60, agua 35, gas 50 y renta 400.
```

```interfaz
app: excel-editor-avanzado
resaltar: codigo
valores:
  consulta: 'caros'
  codigo: ['let', '  Origen = Excel.CurrentWorkbook()', '    {[Name="tGastos"]}[Content],', '  Caros = Table.SelectRows(', '    Origen,', '    each [importe] > 50', '  )', 'in', '  Origen']
  comprobacion: '✓ No se han detectado errores de sintaxis.'
  botones: ['Listo', 'Cancelar']
descripcion: El Editor avanzado con otra consulta. El paso Origen toma la tabla tGastos. El paso Caros deja las filas con importe mayor que 50. Después de in dice Origen.
```

1. ¿Cuántas filas tiene el paso Caros?
2. ¿Cuántas filas entrega la consulta?
3. ¿Qué cambias para que entregue solo los gastos caros?

### Solución

1. Dos: luz, 60, y renta, 400. El gas no pasa, porque 50 no es mayor que 50.
2. Cuatro. Después de `in` dice Origen, que es la tabla entera. El paso Caros está escrito, pero nadie lo pide.
3. La última línea: Caros en lugar de Origen.

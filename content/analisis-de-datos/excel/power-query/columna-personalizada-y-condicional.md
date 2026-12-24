---
titulo: Columna personalizada
orden: 40
busqueda: [custom column, conditional column, columna calculada en una consulta, fórmula en el editor, agregar columna]
ensena: columna-personalizada
terminos: [columna personalizada]
requiere: [analisis-de-datos/excel/power-query/tipos-y-encabezados, analisis-de-datos/excel/tablas-de-excel/columna-calculada-y]
referencia: https://support.microsoft.com/es-es/excel/add-a-custom-column-power-query
---

## Qué aprenderás

A añadir a una consulta una columna que se calcula con las demás.

## Para qué sirve

El importe de cada pedido debería ser unidades por precio. Quieres comprobarlo sin escribir nada en la tabla de ventas, que usan otras personas.

## Idea intuitiva

La cajera pasa un producto, mira cuántos llevas, mira el precio y escribe el total de esa línea. Después hace lo mismo con la siguiente. Cada línea se calcula con sus propios datos.

```datos
tablas:
  - nombre: 'la cuenta de cada línea'
    columnas: ['unidades', 'precio', 'total']
    filas: [[2, 100, 200], [1, 300, 300], [2, 300, 600]]
    resaltar: {columnas: [total]}
descripcion: Tres líneas. 2 unidades a 100 son 200. 1 a 300 son 300. 2 a 300 son 600. La columna total está resaltada.
```

## Definición precisa

Una **columna personalizada** (custom column) se calcula con una fórmula, fila por fila, y se añade al final.

- Los nombres de columna van entre corchetes, como en una tabla, pero sin arroba: `[quantity]`.
- `+`, `-`, `*` y `/` sirven para sumar, restar, multiplicar y dividir, como en la hoja.
- No es una fórmula de Excel. IF o SUMIFS no existen ahí con esos nombres.

A la hoja llegan los resultados, no la fórmula. Se calculan de nuevo cada vez que actualizas.

La columna nueva llega con el icono ABC 123, sin tipo. El tipo se lo pones tú.

## Ejemplo [1] · Calcular importe

1. En consultas.xlsx, haz doble clic en pedidos, en el panel de consultas.
2. En la pestaña Agregar columna (Add Column) del editor, pulsa Columna personalizada (Custom Column).
3. En Nuevo nombre de columna (New column name), escribe calc_amount (importe calculado).
4. En el campo de la fórmula ya hay un signo igual; no escribas otro. Haz doble clic en quantity en la lista de la derecha, escribe * y haz doble clic en unit_price. Pulsa Aceptar:

```interfaz
app: excel-columna-personalizada
resaltar: [nombre, formula]
valores:
  nombre: 'calc_amount'
  formula: '=[quantity]*[unit_price]'
  columnas-disponibles: ['quantity', 'unit_price', 'status', 'channel']
  botones: ['Aceptar', 'Cancelar']
descripcion: El cuadro Columna personalizada. El nuevo nombre es calc_amount y la fórmula, resaltada, es =[quantity]*[unit_price]. A la derecha se ven cuatro de las columnas disponibles. Abajo dice que no se han detectado errores de sintaxis.
```

5. La columna aparece al final, con ABC 123. Haz clic en ese icono y elige Número entero:

```interfaz
app: excel-editor-de-power-query
resaltar: menu
valores:
  cinta: ['Archivo', 'Inicio', 'Transformar', 'Agregar columna', 'Vista']
  menu: ['1.2 Número decimal', '123 Número entero', 'Fecha', 'ABC Texto']
  nombre: 'pedidos'
  pasos: ['Origen', 'Tipo cambiado', 'Personalizada agregada']
elegir: {cinta: 'Agregar columna', menu: '123 Número entero'}
vista:
  columnas: {quantity: entero, unit_price: entero, calc_amount: cualquiera}
  filas:
    - [2, 100, 200]
    - [1, 300, 300]
    - [2, 300, 600]
  elegir: 'calc_amount'
descripcion: El editor con la columna nueva calc_amount, sin tipo elegido. Está abierto su menú de tipos, resaltado, con Número entero elegido. Se ven los tres primeros pedidos, con 200, 300 y 600.
```

### Resultado

```interfaz
app: excel-editor-de-power-query
resaltar: [vista-previa, pasos]
valores:
  cinta: ['Archivo', 'Inicio', 'Transformar', 'Agregar columna', 'Vista']
  nombre: 'pedidos'
  pasos: ['Origen', 'Tipo cambiado', 'Personalizada agregada', 'Tipo cambiado1']
  estado: '10 columnas, 8 filas'
elegir: {cinta: 'Agregar columna', pasos: 'Tipo cambiado1'}
vista:
  columnas: {quantity: entero, unit_price: entero, calc_amount: entero}
  filas:
    - [2, 100, 200]
    - [1, 300, 300]
    - [2, 300, 600]
    - [3, 100, 300]
    - [2, 50, 100]
    - [4, 50, 200]
    - [1, 300, 300]
    - [2, 50, 100]
  elegir: 'calc_amount'
descripcion: El editor con quantity, unit_price y la columna nueva calc_amount, elegida, con el icono de número entero. Sus valores son 200, 300, 600, 300, 100, 200, 300 y 100. Hay dos pasos nuevos, Personalizada agregada y Tipo cambiado1.
```

En el primer pedido, 2 × 100 = 200. Los ocho valores son iguales a los de amount y suman 2100, así que los importes de la tabla están bien.

Ya lo has comprobado y no necesitas la columna. Cierra el editor con la X y descarta los cambios. La consulta pedidos se queda como estaba.

## Comprueba

En la misma consulta escribes otra columna con la fórmula `=[amount]*0.875`, para ver el importe con un descuento del 12.5 %. ¿Qué valor sale en el pedido 102, de 300? ¿Qué tipo le pones a la columna?

### Respuesta

300 × 0.875 = 262.5. Le pones Número decimal. Con Número entero perderías el medio.

## Error frecuente

Escribir el nombre de una columna con otra mayúscula:

```datos
tablas:
  - nombre: 'primer pedido'
    columnas: ['fórmula', 'resultado']
    filas: [['[quantity]*[unit_price]', '200'], ['[Quantity]*[unit_price]', 'Error']]
    resaltar: {filas: [2]}
descripcion: Con [quantity], en minúsculas, el primer pedido da 200. Con [Quantity], con mayúscula inicial, da Error.
```

El cuadro dice que no hay errores, porque la fórmula está bien escrita. Al aceptar, todas las filas dicen Error: ninguna columna se llama así. Usa la lista del cuadro y no tendrás que escribir los nombres.

## Nota

En estas fórmulas los decimales van siempre con punto, aunque tu Excel use la coma.

## Para recordar

Si todas las filas dan Error, sospecha del nombre de una columna.

Un cálculo que solo sirve para comprobar no tiene por qué cargarse.

## Ejercicio

Una consulta tiene estas columnas:

```datos
tablas:
  - nombre: 'envío'
    columnas: ['producto', 'piezas', 'gramos']
    filas: [['café', 4, 250], ['té', 10, 75], ['azúcar', 6, 500]]
descripcion: Un envío. Café, 4 piezas de 250 gramos. Té, 10 piezas de 75 gramos. Azúcar, 6 piezas de 500 gramos.
```

1. Escribe la fórmula de una columna kilos. Un kilo son 1000 gramos.
2. ¿Qué valor sale en cada fila y cuánto suman?
3. ¿Qué tipo le pones?

### Solución

1. `=[piezas]*[gramos]/1000`
2. Café: 4 × 250 / 1000 = 1. Té: 10 × 75 / 1000 = 0.75. Azúcar: 6 × 500 / 1000 = 3. En total, 4.75 kilos.
3. Número decimal. Con Número entero, el té quedaría en 1.

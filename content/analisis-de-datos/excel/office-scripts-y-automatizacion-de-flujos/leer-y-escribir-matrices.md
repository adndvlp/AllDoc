---
titulo: Leer y escribir matrices
orden: 20
busqueda: [ExcelScript, getValues, setValues, copiar un rango con un script, varias celdas a la vez, two-dimensional array]
ensena: matriz-de-un-rango
terminos: [getValues, setValues, matriz de un rango]
requiere: [analisis-de-datos/excel/office-scripts-y-automatizacion-de-flujos/codigo-de-un-script]
referencia: https://learn.microsoft.com/es-es/office/dev/scripts/develop/scripting-fundamentals
---

## Qué aprenderás

A copiar muchas celdas de una hoja a otra con dos instrucciones, y a pedir una de ellas por su posición.

## Para qué sirve

En Informe quieres el código y el nombre de cada cliente. Con lo que sabes, serían diez instrucciones, una por celda, y tendrías que escribir los nombres a mano en el código. Si alguien corrige un nombre en Customers, el script seguiría poniendo el viejo.

## Idea intuitiva

Quieres pasar la lista de la pizarra a una cartulina que está en otro salón. No vas y vienes por cada palabra. Copias la lista entera en un papel, caminas una vez y la pasas completa.

```diagrama
tipo: flujo
nodos:
  - {id: pizarra, rotulo: 'La pizarra'}
  - {id: papel, rotulo: 'Un papel con la lista'}
  - {id: cartulina, rotulo: 'La cartulina'}
flechas:
  - [pizarra, papel, 'copias todo']
  - [papel, cartulina, 'pasas todo']
descripcion: Tres recuadros unidos por flechas. De la pizarra a un papel con la lista, copias todo. Del papel a la cartulina, pasas todo.
```

## Definición precisa

- `getValues()` lee de una vez todas las celdas de un rango. Lo que entrega es la **matriz de un rango**: sus valores, en filas y columnas, fuera de la hoja.
- `setValues()` hace lo contrario. Escribe esos valores en otro rango.

El papel de antes es la matriz. En el código se escribe con corchetes, `[ ]`. Cada fila lleva los suyos, y otros las encierran a todas. Aquí, C1 y C2 son códigos de clientes, no celdas:

```typescript
[["C1", "Ana"], ["C2", "Luis"]]
```

Para tomar un solo valor se dice su fila y su columna, contando desde 0. Si la matriz se llama datos, `datos[0][1]` es Ana: la primera fila y la segunda columna.

```datos
tablas:
  - nombre: 'la matriz datos'
    columnas: ['fila', 'columna 0', 'columna 1']
    filas: [['0', 'C1', 'Ana'], ['1', 'C2', 'Luis']]
    resaltar: {celdas: [[1, 'columna 1']]}
descripcion: La matriz datos. La fila 0 tiene C1 en la columna 0 y Ana en la columna 1. La fila 1 tiene C2 y Luis. Está resaltada Ana, en la fila 0 y la columna 1.
```

Dos cuidados:

- El rango donde escribes debe tener las mismas filas y las mismas columnas que la matriz.
- Solo viajan los valores. De una fórmula llega el resultado, y de una fecha, el número con el que Excel la guarda. Los colores y la negrita se quedan donde estaban.

## Ejemplo [1] · Copiar clientes

En Customers, los códigos y los nombres están en A2:B6: cinco filas y dos columnas. Los quieres en Informe, a partir de A3.

1. Abre ventas-nube. En la cinta, pulsa Automatizar > Crear nuevo script y elige En el Editor de código (Create in Code Editor).

```interfaz
app: excel-menu
resaltar: lista
valores:
  cinta: ['Archivo', 'Inicio', 'Insertar', 'Fórmulas', 'Datos', 'Automatizar']
  boton: 'Crear nuevo script'
  lista: ['A partir de grabación', 'En el Editor de código']
elegir: {cinta: 'Automatizar', lista: 'En el Editor de código'}
descripcion: 'En la cinta está elegida la pestaña Automatizar. El botón Crear nuevo script tiene su lista abierta: A partir de grabación y En el Editor de código, que está elegida.'
```

2. El editor trae un código de muestra. Bórralo entero y escribe este:

```typescript
function main(workbook: ExcelScript.Workbook) {
  let clientes = workbook.getWorksheet("Customers");
  let informe = workbook.getWorksheet("Informe");
  let datos = clientes.getRange("A2:B6").getValues();
  informe.getRange("A3:B7").setValues(datos);
}
```

3. Revisa los rangos antes de seguir. De la fila 2 a la 6 hay cinco filas; de la 3 a la 7, también cinco. En los dos casos, las columnas son A y B.
4. Haz clic en el nombre del script, arriba del editor, y escribe Copiar clientes. Guárdalo (Guardar script, Save script) y pulsa Ejecutar.

Las líneas 2 y 3 guardan las dos hojas en las variables clientes e informe. La 4 lee las diez celdas y llama datos a la matriz. La 5 la escribe en Informe.

### Resultado

Haz clic en la pestaña Informe:

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas-nube.xlsx - Excel
  cinta: ['Archivo', 'Inicio', 'Insertar', 'Fórmulas', 'Datos', 'Automatizar']
  barra-de-formulas: 'Ventas'
  pestanas: ['Sales', 'Informe', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['Ventas', '']
    - ['', '']
    - ['C1', 'Ana']
    - ['C2', 'Luis']
    - ['C3', 'Marta']
    - ['C4', 'Leo']
    - ['C5', 'Eva']
  pestana: Informe
  mostrar: A1:B7
  seleccionar: A1
  letra: {negrita: [A1]}
descripcion: 'La hoja Informe de ventas-nube.xlsx. En A1 dice Ventas, en negrita, y la fila 2 está vacía. De la fila 3 a la 7 están los cinco clientes: C1 Ana, C2 Luis, C3 Marta, C4 Leo y C5 Eva. A1 está seleccionada.'
```

La primera fila de la matriz quedó en la fila 3, donde empieza el rango: `datos[0][0]`, en A3, y `datos[0][1]`, en B3. Customers no cambió. Si corriges un nombre ahí, ejecuta el script otra vez y aparecerá corregido en Informe.

## Comprueba

En ese mismo script, ¿qué valor es `datos[4][1]`? ¿Y cómo pides el código C3?

### Respuesta

Eva. La fila 4 es la quinta, porque se cuenta desde 0, y la columna 1 es la de los nombres.

C3 está en la tercera fila y la primera columna: `datos[2][0]`.

## Error frecuente

Escribir la matriz en un rango de otro tamaño. Contaste mal y pusiste A3:B8 en la línea 5. Al ejecutar, Informe se queda como estaba, y en la pestaña Salida aparece esto:

```interfaz
app: excel-editor-de-codigo
resaltar: mensaje
valores:
  nombre: 'Copiar clientes'
  codigo: ['function main(workbook: ExcelScript.Workbook) {', '  let clientes = workbook.getWorksheet("Customers");', '  let informe = workbook.getWorksheet("Informe");', '  let datos = clientes.getRange("A2:B6").getValues();', '  informe.getRange("A3:B8").setValues(datos);', '}']
  pestanas-del-editor: ['Problemas', 'Salida']
  mensaje: 'Line 5: Range setValues: The number of rows or columns in the input array doesn''t match the size or dimensions of the range.'
elegir: {pestanas-del-editor: 'Salida'}
descripcion: 'El Editor de código con el script Copiar clientes. La quinta línea escribe en A3:B8. Debajo está elegida la pestaña Salida, y el mensaje, resaltado, dice en inglés: Line 5: Range setValues: The number of rows or columns in the input array doesn''t match the size or dimensions of the range.'
```

Dice que las filas o las columnas de la matriz no coinciden con las del rango. De la 3 a la 8 hay seis filas, y la matriz tiene cinco. Excel no recorta ni rellena: no escribe nada.

Resta la primera fila de la última y suma 1: 8 − 3 + 1 = 6. Aquí el rango correcto termina en la 7.

## Para recordar

Si la lista crece, los rangos del código no crecen con ella. Revísalos cada vez que añadas filas.

## Ejercicio

En la hoja Turnos de una cafetería, el rango C4:E5 contiene esto. En E5 hay una fórmula, `=7*2`.

```datos
tablas:
  - nombre: 'Turnos, desde C4'
    columnas: ['C', 'D', 'E']
    filas: [['Lun', 'Rosa', 9], ['Mar', 'Iván', 14]]
descripcion: 'El rango C4:E5 de la hoja Turnos. En la fila 4: Lun, Rosa y 9. En la fila 5: Mar, Iván y 14.'
```

Un script lee ese rango con `getValues()` y llama datos a la matriz. Contesta en papel:

1. Escribe la matriz con sus corchetes.
2. ¿Qué valor es `datos[1][2]`? ¿Y cómo pides Rosa?
3. ¿En cuáles de estos rangos se puede escribir esa matriz: A1:C2, A1:B3, G10:I11 o D4:F6?

### Solución

1. `[["Lun", "Rosa", 9], ["Mar", "Iván", 14]]`. En lugar de la fórmula llega su resultado, 14. Los números van sin comillas.
2. Es 14: segunda fila, tercera columna. Rosa es `datos[0][1]`.
3. En A1:C2 y en G10:I11, que tienen dos filas y tres columnas. A1:B3 tiene tres filas y dos columnas: también son seis celdas, pero con otra forma. D4:F6 tiene una fila de más.

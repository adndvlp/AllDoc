---
titulo: Objetos y propiedades
orden: 30
busqueda: [Range, Cells, Dim, object model, ThisWorkbook, Worksheets, subíndice fuera del intervalo, error 9]
ensena: objeto-y-propiedad
terminos: [propiedad de un objeto, propiedades de un objeto, ThisWorkbook, Worksheets]
requiere: [analisis-de-datos/excel/macros-y-vba/editor-vba-y-procedimientos, analisis-de-datos/excel/agregaciones/sum]
referencia: https://learn.microsoft.com/es-es/office/vba/language/concepts/getting-started/understanding-objects-properties-methods-and-events
---

## Qué aprenderás

A decirle a una macro en qué libro, en qué hoja y en qué celda debe trabajar.

## Para qué sirve

EscribirIndicador escribe en la hoja que esté delante. Si un día la ejecutas con Sales delante, escribe Total y 2100 en la fila 3 de Sales, encima del número y la fecha del pedido 102, y no se puede deshacer. La macro debería escribir en Panel, estés donde estés.

## Idea intuitiva

«Pinta la puerta de rojo», te dicen por teléfono. ¿Qué puerta? Pintarías la que tienes delante. «Pinta de rojo la puerta de la casa 5 de la calle Luna» no deja dudas, estés en la calle que estés.

```diagrama
tipo: contenedor
nodos:
  - {id: calle, rotulo: 'calle Luna'}
  - {id: casa, rotulo: 'casa 5', dentro: calle}
  - {id: puerta, rotulo: 'puerta', dentro: casa}
  - {id: color, rotulo: 'color: rojo', dentro: puerta}
descripcion: Cuatro cajas, una dentro de otra. Dentro de la calle Luna está la casa 5. Dentro de la casa está la puerta. Dentro de la puerta está su color, que es rojo.
```

## Definición precisa

- Un objeto (object) es cada cosa de Excel que el código puede nombrar: un libro, una hoja, un rango, el tipo de letra de una celda. Unos están dentro de otros, como la puerta en la casa.
- Una **propiedad de un objeto** (property) es un dato suyo que se puede leer o cambiar: el contenido de una celda, la negrita de un tipo de letra.

En VBA se escriben de fuera hacia dentro, unidos por puntos. La propiedad va al final:

```datos
tablas:
  - nombre: 'una dirección completa'
    columnas: ['código', 'significa']
    filas: [['ThisWorkbook', 'este libro'], ['.Worksheets("Panel")', 'hoja Panel'], ['.Range("B3")', 'celda B3'], ['.Value', 'contenido']]
descripcion: Las cuatro piezas de una dirección completa. ThisWorkbook es el libro que contiene el código. .Worksheets("Panel") es su hoja Panel. .Range("B3") es la celda B3 de esa hoja. .Value es el contenido de esa celda.
```

ThisWorkbook es siempre el libro donde está escrito el código, aunque haya otro libro delante. Sin las dos primeras piezas, `Range("B3")` es la celda B3 de la hoja que esté delante.

En una línea que da un valor, cambia lo que está a la izquierda del signo igual. Lo de la derecha se lee y se queda como estaba.

Después de un punto también puede ir una acción, como la de seleccionar (Select), que viste en la macro grabada. En la ayuda de Excel, a esas acciones las llaman métodos (methods).

## Ejemplo [1] · Copiar total

Hasta ahora el 2100 de Panel lo escribiste tú. Esta macro lo calcula con los importes de Sales y lo copia en Panel.

1. En ventas-macros, borra el 2100 de B3 de Panel. Después haz clic en la pestaña Sales, para que Panel no esté delante.
2. Abre el editor (Alt+F11) y haz doble clic en Módulo2. Borra el procedimiento que hay, de Sub a End Sub: ya no hace falta, y con otra hoja delante estropearía datos. En su lugar escribe:

```vba
Sub CopiarTotal()
    ThisWorkbook.Worksheets("Panel").Range("B3").Value = Application.WorksheetFunction.Sum(ThisWorkbook.Worksheets("Sales").Range("I2:I9"))
End Sub
```

La línea del medio es una sola, aunque aquí se vea partida. Tiene dos lados:

```datos
tablas:
  - nombre: 'la línea del medio'
    columnas: ['lado', 'qué dice']
    filas: [['izquierda', 'B3, en Panel'], ['derecha', 'suma de I2:I9, en Sales']]
descripcion: A la izquierda del signo igual está el contenido de B3, en la hoja Panel. A la derecha, la suma de I2:I9, en la hoja Sales.
```

La función SUM también se escribe con su dirección:

```datos
tablas:
  - nombre: 'SUM desde una macro'
    columnas: ['código', 'qué es']
    filas: [['Application', 'Excel'], ['.WorksheetFunction', 'sus funciones'], ['.Sum( )', 'SUM, la suma']]
descripcion: Application es Excel. .WorksheetFunction son sus funciones. .Sum es SUM, la suma, y entre los paréntesis va lo que se suma.
```

En VBA los nombres de las funciones van siempre en inglés, aunque tu Excel esté en español. Entre los paréntesis va el rango que se suma, también con su dirección completa.

3. Con el cursor dentro de CopiarTotal, pulsa F5. Vuelve a Excel y haz clic en la pestaña Panel.

### Resultado

```interfaz
app: excel
resaltar: [cuadricula, barra-de-formulas]
valores:
  barra-de-titulo: ventas-macros.xlsm - Excel
  cinta: ['Archivo', 'Inicio', 'Insertar', 'Fórmulas', 'Datos', 'Vista']
  barra-de-formulas: '2100'
  pestanas: ['Sales', 'Panel', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['Ventas', '']
    - ['', '']
    - ['Total', '2100']
    - ['', '']
    - ['', '']
  pestana: Panel
  mostrar: A1:B5
  seleccionar: B3
  letra: {negrita: [A1]}
descripcion: La hoja Panel. A3 dice Total y B3 tiene 2100. B3 está seleccionada, y la barra de fórmulas muestra 2100, sin fórmula.
```

La macro escribió en Panel aunque delante estaba Sales, donde no cambió nada. Mira la barra de fórmulas: hay un número, no una fórmula. La macro sumó una vez y dejó el resultado. Si cambia un importe, hay que ejecutarla de nuevo. Guarda el libro.

## Comprueba

Lee esta línea. ¿Qué celda cambia, y con qué contenido? ¿Importa qué hoja esté delante?

```vba
ThisWorkbook.Worksheets("Panel").Range("C3").Value = ThisWorkbook.Worksheets("Panel").Range("B3").Value
```

### Respuesta

Cambia C3 de Panel, que recibe el contenido de B3, 2100. B3 está a la derecha del signo igual: solo se lee.

No importa. Las dos direcciones están completas.

## Error frecuente

Escribir el nombre de una hoja que no existe. El libro se llama ventas-macros, así que escribes `Worksheets("Ventas")`. El editor no protesta, pero al ejecutar sale esto:

```interfaz
app: excel-aviso
resaltar: mensaje
valores:
  barra-de-titulo: 'Microsoft Visual Basic'
  mensaje: 'Se ha producido el error ''9'' en tiempo de ejecución: Subíndice fuera del intervalo'
  botones: ['Continuar', 'Finalizar', 'Depurar', 'Ayuda']
apagar: {botones: ['Continuar']}
descripcion: 'Un aviso de Microsoft Visual Basic. Dice: Se ha producido el error 9 en tiempo de ejecución, subíndice fuera del intervalo. Tiene cuatro botones: Continuar, que está apagado, Finalizar, Depurar y Ayuda.'
```

«En tiempo de ejecución» quiere decir que el código está bien escrito, pero algo falló al hacerlo. El subíndice es lo que va entre los paréntesis de Worksheets, y «fuera del intervalo» significa que ninguna hoja se llama así. La hoja se llama Sales.

Pulsa Depurar (Debug). El editor marca en amarillo la línea que falló:

```interfaz
app: excel-editor-de-vba
resaltar: codigo
valores:
  barra-de-titulo: 'Microsoft Visual Basic para Aplicaciones - ventas-macros.xlsm'
  ventana: 'Módulo2 (Código)'
  codigo: ['Sub CopiarTotal()', '    ThisWorkbook.Worksheets("Panel").Range("B3").Value = Application.WorksheetFunction.Sum(ThisWorkbook.Worksheets("Ventas").Range("I2:I9"))', 'End Sub']
elegir: {codigo: '    ThisWorkbook.Worksheets("Panel").Range("B3").Value = Application.WorksheetFunction.Sum(ThisWorkbook.Worksheets("Ventas").Range("I2:I9"))'}
descripcion: El módulo Módulo2 con el procedimiento CopiarTotal. La línea del medio está marcada. En ella dice Worksheets("Ventas") en lugar de Worksheets("Sales").
```

Sal de esa pausa (Ejecutar > Restablecer; en inglés, Run > Reset). Copia el nombre tal como está en la pestaña, con sus espacios, y ejecuta otra vez.

## Para recordar

Si una línea no dice la hoja, pregúntate cuál estará delante el día que se ejecute.

## Ejercicio

El libro de una tienda tiene dos hojas: Caja, vacía, y Ventas. En Ventas, C2:C5 tiene 20, 35, 15 y 30. El código está en ese mismo libro. Contesta en papel.

```datos
tablas:
  - nombre: 'Ventas, la columna C'
    columnas: ['celda', 'contenido']
    filas: [['C1', 'importe'], ['C2', '20'], ['C3', '35'], ['C4', '15'], ['C5', '30']]
descripcion: La columna C de la hoja Ventas. C1 dice importe. C2 tiene 20; C3, 35; C4, 15 y C5, 30.
```

1. ¿Qué celda cambia esta línea, y qué número deja?

```vba
ThisWorkbook.Worksheets("Caja").Range("B1").Value = Application.WorksheetFunction.Max(ThisWorkbook.Worksheets("Ventas").Range("C2:C5"))
```

2. Con Ventas delante ejecutan `Range("C1").Value = 0`. ¿Qué se pierde? Escribe la línea para que ese 0 vaya siempre a la hoja Caja.
3. Escribe una línea que copie en B2 de Caja el contenido de C5 de Ventas.

### Solución

1. B1 de Caja recibe 35, el mayor de los cuatro.
2. El título importe, porque la hoja que está delante es Ventas. La línea correcta es:

```vba
ThisWorkbook.Worksheets("Caja").Range("C1").Value = 0
```

3. Caja va a la izquierda, porque es lo que cambia. Quedará un 30:

```vba
ThisWorkbook.Worksheets("Caja").Range("B2").Value = ThisWorkbook.Worksheets("Ventas").Range("C5").Value
```

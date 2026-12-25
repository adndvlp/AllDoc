---
titulo: Eventos
orden: 50
busqueda: [Workbook_Open, Worksheet_Change, UserForm, macro al abrir el libro, macro automática, ejecutar una macro sola]
ensena: evento
terminos: [evento, eventos, Workbook_Open, Worksheet_Change]
requiere: [analisis-de-datos/excel/macros-y-vba/condiciones-y-bucles, analisis-de-datos/excel/fechas-y-horas/today-y-now]
referencia: https://learn.microsoft.com/es-es/office/vba/api/excel.workbook.open
---

## Qué aprenderás

A hacer que un procedimiento se ponga en marcha por su cuenta cuando pasa algo en el libro.

## Para qué sirve

Quieres que en Panel se vea cuándo se abrió el libro por última vez. Podrías hacer una macro que escriba la hora, pero habría que acordarse de ejecutarla cada vez. Justo lo que se olvida.

## Idea intuitiva

La luz del refrigerador se enciende sola al abrir la puerta. Nadie pulsa un interruptor: lo tiene la propia puerta, en el marco. Si el interruptor estuviera en otra pared, abrir la puerta no encendería nada.

```diagrama
tipo: flujo
nodos:
  - {id: abre, rotulo: 'Abres la puerta'}
  - {id: marco, rotulo: 'El interruptor del marco lo nota'}
  - {id: luz, rotulo: 'Se enciende la luz'}
flechas:
  - [abre, marco]
  - [marco, luz]
descripcion: 'Tres pasos unidos por flechas: abres la puerta, el interruptor del marco lo nota y se enciende la luz.'
```

## Definición precisa

Un **evento** (event) es algo que ocurre en Excel y que puede poner en marcha un procedimiento: abrir un libro, cambiar una celda, pulsar un botón. El procedimiento se ejecuta sin que nadie lo pida.

Para que funcione, tiene que cumplir dos cosas:

- Llevar el nombre exacto que Excel espera.
- Estar en el lugar de aquello que se vigila, no en un módulo como Módulo2.

```datos
tablas:
  - nombre: 'dos eventos'
    columnas: ['procedimiento', 'cuándo', 'dónde']
    filas: [['Workbook_Open', 'apertura', 'libro'], ['Worksheet_Change', 'cambio', 'hoja']]
descripcion: Workbook_Open se ejecuta al abrir el libro, y se escribe en el lugar del libro. Worksheet_Change se ejecuta al cambiar una celda, y se escribe en el lugar de esa hoja.
```

El libro y cada hoja tienen su lugar en el editor, en la lista de la izquierda, dentro de Microsoft Excel Objetos (Microsoft Excel Objects). El del libro se llama ThisWorkbook (en algunos Excel en español, EsteLibro).

Estos procedimientos empiezan con Private, una palabra que los deja fuera de la lista de macros. No hace falta elegirlos ahí, porque nadie tiene que ejecutarlos.

## Ejemplo [1] · Registrar apertura

1. En ventas-macros, abre el editor (Alt+F11). A la izquierda, dentro de Microsoft Excel Objetos, haz doble clic en ThisWorkbook. A la derecha se abre una página en blanco: es el lugar del libro. Si ya trae alguna línea, escribe debajo.
2. Encima de esa página hay dos listas. En la de la izquierda, donde dice (General), elige Workbook. El editor escribe por su cuenta la primera línea y la última.
3. Entre las dos, escribe las líneas que faltan. Debe quedar así:

```vba
Private Sub Workbook_Open()
    ThisWorkbook.Worksheets("Panel").Range("A7").Value = "Abierto"
    ThisWorkbook.Worksheets("Panel").Range("B7").Value = Now
End Sub
```

`Now` es la función NOW, en la versión de VBA: da la fecha y la hora de ese momento. Se escribe sola, sin paréntesis y sin nada delante. Como aquí se escribe el valor y no una fórmula, no cambiará hasta la próxima apertura.

```interfaz
app: excel-editor-de-vba
resaltar: [proyecto, objeto, procedimiento]
valores:
  barra-de-titulo: 'Microsoft Visual Basic para Aplicaciones - ventas-macros.xlsm'
  proyecto: ['VBAProject (ventas-macros.xlsm)', '  Microsoft Excel Objetos', '    Hoja1 (Sales)', '    Hoja10 (Panel)', '    ThisWorkbook', '  Módulos', '    Módulo1', '    Módulo2']
  ventana: 'ThisWorkbook (Código)'
  objeto: 'Workbook'
  procedimiento: 'Open'
  codigo: ['Private Sub Workbook_Open()', '    ThisWorkbook.Worksheets("Panel").Range("A7").Value = "Abierto"', '    ThisWorkbook.Worksheets("Panel").Range("B7").Value = Now', 'End Sub']
elegir: {proyecto: '    ThisWorkbook'}
descripcion: 'El Editor de Visual Basic. A la izquierda está elegido ThisWorkbook, dentro de Microsoft Excel Objetos, donde también están las hojas. Encima del código hay dos listas: la de la izquierda dice Workbook, y la de la derecha, Open. El código es el procedimiento Workbook_Open.'
```

4. Todavía no ha pasado nada en Panel. Guarda el libro, ciérralo y ábrelo otra vez. Si sale la barra amarilla, pulsa Habilitar contenido. Haz clic en la pestaña Panel y después en B7.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas-macros.xlsm - Excel
  cinta: ['Archivo', 'Inicio', 'Insertar', 'Fórmulas', 'Datos', 'Vista']
  barra-de-formulas: '2/16/2026 9:05'
  pestanas: ['Sales', 'Panel', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['Ventas', '']
    - ['', '']
    - ['Total', '2100']
    - ['Valor medio', '262.5']
    - ['Meta', 'cumplida']
    - ['Completados', '6']
    - ['Abierto', '2/16/2026 9:05']
  pestana: Panel
  mostrar: A1:B7
  seleccionar: B7
  letra: {negrita: [A1]}
descripcion: La hoja Panel. Total, 2100. Valor medio, 262.5. Meta, cumplida. Completados, 6. Abierto, 2/16/2026 9:05. B7 está seleccionada.
```

Nadie ejecutó la macro: la puso en marcha abrir el libro. En tu hoja verás la fecha y la hora de hoy; según tu computadora, el día puede ir antes que el mes. Si solo ves signos #, ensancha la columna B, arrastrando la línea que la separa de la C. Guarda el libro.

Desde ahora, al cerrar, Excel te preguntará si quieres guardar aunque no hayas tocado nada: abrir el libro ya cambió B7.

## Comprueba

Le mandas el libro a una compañera. Lo abre, sale la barra amarilla y no pulsa Habilitar contenido. ¿Qué dice B7? Otro día lo abres tú a las 9:00 y otra vez a las 11:00, guardando las dos veces. ¿Qué dice?

### Respuesta

Dice la hora de la última vez que se abrió con las macros habilitadas y se guardó. Con las macros apagadas, el procedimiento no se ejecuta.

Dice las 11:00. Siempre se escribe en la misma celda, encima de lo anterior.

## Error frecuente

Escribir Workbook_Open en Módulo2, junto a las demás macros. El editor no protesta. Pero al abrir el libro, B7 no cambia, y ningún aviso dice por qué.

```interfaz
app: excel-editor-de-vba
resaltar: [proyecto, ventana]
valores:
  barra-de-titulo: 'Microsoft Visual Basic para Aplicaciones - ventas-macros.xlsm'
  proyecto: ['VBAProject (ventas-macros.xlsm)', '  Microsoft Excel Objetos', '    Hoja1 (Sales)', '    Hoja10 (Panel)', '    ThisWorkbook', '  Módulos', '    Módulo1', '    Módulo2']
  ventana: 'Módulo2 (Código)'
  codigo: ['Private Sub Workbook_Open()', '    ThisWorkbook.Worksheets("Panel").Range("A7").Value = "Abierto"', '    ThisWorkbook.Worksheets("Panel").Range("B7").Value = Now', 'End Sub']
elegir: {proyecto: '    Módulo2'}
descripcion: 'El código de Workbook_Open escrito en un lugar equivocado: a la izquierda está elegido Módulo2, dentro de Módulos.'
```

Es el interruptor puesto en otra pared. En un módulo, Workbook_Open es un procedimiento cualquiera que nadie llama. Al abrir el libro, Excel busca Workbook_Open solo en ThisWorkbook.

Corta el procedimiento de Módulo2 y pégalo en ThisWorkbook.

## Nota

Worksheet_Change se escribe en el lugar de la hoja que quieres vigilar. Ten cuidado si su código escribe en esa misma hoja: esa escritura también es un cambio, así que lo vuelve a poner en marcha, una vez y otra. Para evitarlo, se apagan los eventos mientras escribe y se encienden al terminar:

```vba
Application.EnableEvents = False
' aquí, la línea que escribe
Application.EnableEvents = True
```

Si el código falla entre las dos líneas, los eventos se quedan apagados en todos los libros. Cierra Excel por completo y ábrelo otra vez.

## Para recordar

Si compartes un libro con eventos, cuenta qué hacen: quien lo abre no los ve trabajar.

## Ejercicio

El dueño de un taller quiere tres cosas en su libro. Contesta en papel.

```datos
tablas:
  - nombre: 'lo que quiere el dueño'
    columnas: ['letra', 'deseo']
    filas: [['A', 'al abrir, ver la hoja Citas'], ['B', 'avisar si cambia un precio'], ['C', 'borrar las citas viejas']]
descripcion: Tres deseos. A, al abrir el libro, ver la hoja Citas. B, que algo avise cuando cambie un precio en la hoja Precios. C, borrar las citas del mes pasado.
```

1. Para A y B, ¿qué evento sirve, y en qué lugar se escribe? Los precios están en la hoja Precios.
2. ¿Por qué C no debería ser un evento de apertura?
3. Escribe el procedimiento de A. Para pasar a una hoja se usa la misma acción que para seleccionar una celda (Select).

### Solución

1. A: Workbook_Open, en ThisWorkbook. B: Worksheet_Change, en el lugar de la hoja Precios.
2. Porque borraría cada vez que alguien abre el libro, sin preguntar, y lo que hace una macro no se deshace. Es mejor un procedimiento normal, que se ejecuta cuando uno decide.
3. Queda así:

```vba
Private Sub Workbook_Open()
    ThisWorkbook.Worksheets("Citas").Select
End Sub
```

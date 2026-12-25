---
titulo: El código de una macro
orden: 17
busqueda: [ver el código de una macro, modificar una macro, editar macro, Visual Basic para Aplicaciones, Alt+F11, línea en rojo]
ensena: vba
terminos: [VBA, Editor de Visual Basic, código de la macro, Sub, End Sub, range, "True", "False"]
requiere: [analisis-de-datos/excel/macros-y-vba/habilitar-contenido]
referencia: https://learn.microsoft.com/es-es/office/vba/library-reference/concepts/getting-started-with-vba-in-office
---

## Qué aprenderás

A leer lo que Excel escribió al grabar una macro, y a corregir una línea sin grabarla otra vez.

## Para qué sirve

FormatearTitulo pone negrita y cursiva. Ahora quieres solo la negrita. Podrías borrar la macro y grabar otra. Con tres pasos no cuesta nada. Con treinta, volver a grabar por una sola letra inclinada es mucho trabajo.

## Idea intuitiva

El piano que grabó tu canción también puede imprimir la partitura: cada renglón dice qué nota tocar. Si en el tercero hay un fa y querías un mi, corriges ese renglón. No tocas la canción de nuevo.

```datos
tablas:
  - nombre: 'la partitura'
    columnas: ['renglón', 'grabado', 'corregido']
    filas: [['1', 'do', 'do'], ['2', 're', 're'], ['3', 'fa', 'mi']]
    resaltar: {filas: [3]}
descripcion: Una partitura con tres renglones. El 1 dice do y el 2, re, y no cambian. El 3, resaltado, decía fa y ahora dice mi.
```

## Definición precisa

**VBA** (Visual Basic for Applications, Visual Basic para Aplicaciones) es el lenguaje en que Excel escribe los pasos de una macro. Lo escrito en ese lenguaje es el **código de la macro**, y se lee y se cambia en una ventana aparte: el **Editor de Visual Basic** (Visual Basic Editor).

El código se lee así:

- De arriba abajo, una instrucción en cada línea.
- Empieza en la línea con la palabra Sub y el nombre de la macro, seguido de dos paréntesis que por ahora van vacíos. Termina en la línea End Sub.
- Una línea que empieza con un apóstrofo, `'`, es una nota para las personas. Excel se la salta.
- `Range` (rango) nombra una celda o un grupo de celdas. Su dirección va entre paréntesis y comillas.
- El punto une una cosa con algo suyo, y se puede leer de derecha a izquierda diciendo «de».
- En estas líneas, el signo igual da un valor: lo de la izquierda pasa a ser lo que dice a la derecha. True es sí y False es no.

```datos
tablas:
  - nombre: 'de VBA al español'
    columnas: ['código', 'significa']
    filas: [['Range("A1")', 'la celda A1'], ['.Select', 'seleccionar'], ['Selection', 'lo seleccionado'], ['.Font', 'su tipo de letra'], ['.Bold = True', 'negrita: sí'], ['.Italic = True', 'cursiva: sí'], ['.Italic = False', 'cursiva: no']]
descripcion: Siete trozos de código y su significado. Range("A1") es la celda A1. .Select es seleccionar. Selection es lo que está seleccionado. .Font es su tipo de letra. .Bold = True significa negrita, sí. .Italic = True, cursiva, sí. .Italic = False, cursiva, no.
```

Así, `Selection.Font.Bold = True` se lee: la negrita del tipo de letra de lo seleccionado, sí.

## Ejemplo [1] · Quitar la cursiva sin volver a grabar

1. En ventas-macros, abre el cuadro de las macros (Vista > Macros > Ver macros). Elige FormatearTitulo y pulsa Modificar (Edit).

```interfaz
app: excel-macro
resaltar: [botones]
valores:
  nombre: 'FormatearTitulo'
  lista: ['FormatearTitulo']
elegir: {lista: 'FormatearTitulo'}
descripcion: El cuadro Macro. En la lista está elegida FormatearTitulo. A su lado están los botones Ejecutar, Paso a paso, Modificar, Crear, Eliminar y Opciones.
```

2. Se abre el Editor de Visual Basic. El teclado también lo abre (Alt+F11; en Mac, Opción+F11). En algunas laptops hay que mantener pulsada además otra tecla (Fn). A la izquierda está la lista de lo que contiene el libro. Debajo de Módulos (Modules) está Módulo1 (Module1), donde Excel guardó la macro. A la derecha está el código:

```interfaz
app: excel-editor-de-vba
resaltar: codigo
valores:
  barra-de-titulo: 'Microsoft Visual Basic para Aplicaciones - ventas-macros.xlsm'
  proyecto: ['VBAProject (ventas-macros.xlsm)', '  Microsoft Excel Objetos', '  Módulos', '    Módulo1']
  ventana: 'Módulo1 (Código)'
  codigo: ['Sub FormatearTitulo()', '''', ''' FormatearTitulo Macro', '''', ' ', '''', '    Range("A1").Select', '    Selection.Font.Bold = True', '    Selection.Font.Italic = True', 'End Sub']
elegir: {proyecto: '    Módulo1'}
descripcion: El Editor de Visual Basic. A la izquierda, el proyecto ventas-macros.xlsm tiene dos carpetas, Microsoft Excel Objetos y Módulos, y Módulo1 está elegido. A la derecha está el código, resaltado. Empieza con Sub FormatearTitulo(). Siguen cinco líneas de notas y espacios. Después, Range("A1").Select, Selection.Font.Bold = True y Selection.Font.Italic = True. Termina con End Sub.
```

Si no ves la lista de la izquierda, ábrela desde el menú (Ver > Explorador de proyectos; en inglés, View > Project Explorer). Si hay varios libros abiertos, usa la parte que dice ventas-macros.xlsm. Si no ves Módulo1, pulsa el signo más que está junto a Módulos.

3. Busca tus tres clics. Son las tres líneas que están justo antes de End Sub: selecciona A1, pone la negrita y pone la cursiva. Las líneas con apóstrofo son notas que Excel añadió. Si tienes alguna línea de más, diste algún clic de más mientras grababas.
4. En la línea que termina en `Italic = True`, borra True y escribe False. En la hoja no pasa nada: el código solo actúa cuando se ejecuta.
5. Vuelve a la ventana de Excel (otra vez Alt+F11). Guarda el libro y ejecuta FormatearTitulo.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas-macros.xlsm - Excel
  cinta: ['Archivo', 'Inicio', 'Insertar', 'Fórmulas', 'Datos', 'Vista']
  barra-de-formulas: 'Ventas'
  pestanas: ['Sales', 'Panel', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['Ventas', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
  pestana: Panel
  mostrar: A1:B5
  seleccionar: A1
  letra: {negrita: [A1]}
descripcion: La hoja Panel. En A1 dice Ventas, en negrita y sin cursiva. A1 está seleccionada.
```

La cursiva se quitó. Esa línea no significa «pulsa el botón de la cursiva», sino «cursiva: no». Por eso da igual cómo estuviera antes el título: después de ejecutar la macro, siempre queda en negrita y sin cursiva.

La macro completa, con la corrección, quedó así:

```vba
Sub FormatearTitulo()
'
' FormatearTitulo Macro
'

'
    Range("A1").Select
    Selection.Font.Bold = True
    Selection.Font.Italic = False
End Sub
```

Guarda el libro.

## Comprueba

¿Qué línea cambiarías para que la macro le diera formato a B1 en lugar de A1? ¿Qué pasaría si pusieras un apóstrofo delante de `Selection.Font.Bold = True`?

### Respuesta

La que dice `Range("A1").Select`. Quedaría `Range("B1").Select`. Las otras dos hablan de lo seleccionado, así que siguen a la primera.

Con el apóstrofo, esa línea pasa a ser una nota, y la macro ya no toca la negrita: si la celda la tenía, la conserva; si no, sigue sin ella. Quitas un paso sin borrarlo.

## Error frecuente

Borrar un signo al corregir. Cambias A1 por B1 y, sin querer, te llevas el paréntesis: `Range("B1".Select`. Al pasar a otra línea, esa se pone roja y sale un aviso como este:

```interfaz
app: excel-aviso
resaltar: mensaje
valores:
  barra-de-titulo: 'Microsoft Visual Basic para Aplicaciones'
  mensaje: 'Error de compilación: Se esperaba: separador de lista o )'
  botones: ['Aceptar', 'Ayuda']
descripcion: 'Un aviso de Microsoft Visual Basic para Aplicaciones. Dice: Error de compilación. Se esperaba: separador de lista o paréntesis de cierre. Abajo están los botones Aceptar y Ayuda.'
```

Compilar es revisar que el código esté bien escrito antes de ejecutarlo. En VBA, los paréntesis y las comillas van siempre en pareja: si se abre uno, hay que cerrarlo. El aviso dice qué signo falta. Sus palabras pueden cambiar un poco según tu versión.

Pulsa Aceptar, escribe el paréntesis que falta, `Range("B1").Select`, y pasa a otra línea. El rojo desaparece.

## Para recordar

Lee una macro ajena antes de ejecutarla. Si no entiendes una línea, pregunta a quien la escribió.

## Ejercicio

En una tienda usan esta macro. Contesta en papel.

```vba
Sub MarcarTotal()
' Se usa al cerrar la caja
    Range("D10").Select
    Selection.Font.Bold = True
    Range("D11").Select
    Selection.Font.Italic = True
End Sub
```

1. ¿Qué formato queda en D10 y cuál en D11?
2. La dueña quiere D11 en cursiva y también en negrita. ¿Qué línea añades, y dónde?
3. Alguien pone un apóstrofo delante de `Range("D11").Select`. ¿Qué pasa con cada celda al ejecutar la macro?

### Solución

1. D10 queda en negrita y D11, en cursiva.
2. `Selection.Font.Bold = True`, en cualquier línea después de la que selecciona D11 y antes de End Sub. Más arriba, lo seleccionado sería otra celda.
3. D11 ya no se selecciona, así que lo seleccionado sigue siendo D10. D10 queda en negrita y cursiva, y D11 no cambia.

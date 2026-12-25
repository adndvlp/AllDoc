---
titulo: Variables con Dim y Option Explicit
orden: 35
busqueda: [Dim, variables VBA, declarar variables, As Double, As Long, Option Explicit, no se ha definido la variable]
ensena: variable-vba
terminos: [Dim, Option Explicit, As Double, As Long]
requiere: [analisis-de-datos/excel/macros-y-vba/objetos-rangos-y-variables, analisis-de-datos/excel/agregaciones/counta-y-countblank]
referencia: https://learn.microsoft.com/es-es/office/vba/language/concepts/getting-started/declaring-variables
---

## Qué aprenderás

A guardar un valor con un nombre para usarlo varias veces en el mismo procedimiento.

## Para qué sirve

En Panel quieres el total y, debajo, el valor medio por pedido: el total entre los pedidos. El total hace falta dos veces. Podrías escribir dos veces la línea larga que suma. Si después corriges el rango en una y olvidas la otra, los dos números dejan de cuadrar.

## Idea intuitiva

Preparas una cena. Cuentas a los invitados una sola vez y lo anotas en un papelito: «invitados: 6». Miras el papelito para saber cuántos platos poner y otra vez para saber cuántos panes comprar, dos por persona. Al terminar la cena, tiras el papelito.

```datos
tablas:
  - nombre: 'con el papelito delante'
    columnas: ['qué', 'cuenta', 'cuántos']
    filas: [['platos', 'invitados', '6'], ['panes', 'invitados × 2', '12']]
descripcion: Con el papelito que dice invitados, 6. Platos, uno por invitado, son 6. Panes, invitados por 2, son 12.
```

## Definición precisa

Una variable (variable) es un nombre que guarda un valor mientras se ejecuta el procedimiento. Al llegar a End Sub, el valor se olvida.

- **Dim** crea la variable, y As dice qué va a guardar. `Dim total As Double` crea una que se llama total y guarda un número, con decimales o sin ellos. Con **As Long** guarda un número entero. Con As String, un texto.
- El signo igual guarda un valor en ella: `total = 2100`. Si guardas otro, sustituye al anterior.
- Su nombre va sin comillas. En el código, `total` es el valor guardado, 2100; `"total"` sería solo esa palabra.
- Una variable no es una fórmula. Guarda el valor de ese momento y no cambia aunque después cambie la celda de donde salió.

**Option Explicit** es una línea que se escribe arriba del todo en el módulo. Con ella, VBA solo acepta las variables creadas con Dim. Si te equivocas en una letra, te avisa.

```interfaz
app: excel-editor-de-vba
resaltar: codigo
valores:
  barra-de-titulo: 'Microsoft Visual Basic para Aplicaciones - ventas-macros.xlsm'
  ventana: 'Módulo2 (Código)'
  codigo: ['Option Explicit', ' ', 'Sub Ejemplo()', '    Dim total As Double', '    Dim nombre As String', '    total = 2100', 'End Sub']
descripcion: Un módulo. Arriba del todo está la línea Option Explicit. Debajo, entre Sub Ejemplo() y End Sub, están Dim total As Double, Dim nombre As String y total = 2100.
```

## Ejemplo [1] · Calcular el valor medio por pedido

1. En ventas-macros, abre el editor (Alt+F11) y haz doble clic en Módulo2. Haz clic delante de la primera línea, escribe Option Explicit y pulsa Entrar. Si el módulo ya empieza con esa línea, no la repitas.
2. Ve al final del módulo y, debajo del último End Sub, escribe:

```vba
Sub EscribirValorMedio()
    Dim total As Double
    Dim pedidos As Long
    total = Application.WorksheetFunction.Sum(ThisWorkbook.Worksheets("Sales").Range("I2:I9"))
    pedidos = Application.WorksheetFunction.CountA(ThisWorkbook.Worksheets("Sales").Range("A2:A9"))
    ThisWorkbook.Worksheets("Panel").Range("B3").Value = total
    ThisWorkbook.Worksheets("Panel").Range("A4").Value = "Valor medio"
    ThisWorkbook.Worksheets("Panel").Range("B4").Value = total / pedidos
End Sub
```

En la línea de los pedidos está la función COUNTA (`CountA`), que cuenta las celdas con algo escrito. En la columna A de Sales hay un número por pedido.

3. Con el cursor dentro, pulsa F5. En la hoja Panel, haz clic en B4. Si algún rótulo sale cortado, ensancha la columna A: arrastra hacia la derecha la línea que separa las letras A y B.

Esto guarda cada variable a medida que avanzan las líneas:

```datos
tablas:
  - nombre: 'después de cada línea'
    columnas: ['línea', 'total', 'pedidos']
    filas: [['las dos Dim', '0', '0'], ['total = …', '2100', '0'], ['pedidos = …', '2100', '8'], ['End Sub', 'se olvida', 'se olvida']]
descripcion: Después de las dos líneas Dim, total y pedidos valen 0. Después de guardar el total, total vale 2100. Después de contar, pedidos vale 8. Al llegar a End Sub, las dos se olvidan.
```

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas-macros.xlsm - Excel
  cinta: ['Archivo', 'Inicio', 'Insertar', 'Fórmulas', 'Datos', 'Vista']
  barra-de-formulas: '262.5'
  pestanas: ['Sales', 'Panel', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['Ventas', '']
    - ['', '']
    - ['Total', '2100']
    - ['Valor medio', '262.5']
    - ['', '']
    - ['', '']
  pestana: Panel
  mostrar: A1:B6
  seleccionar: B4
  letra: {negrita: [A1]}
descripcion: La hoja Panel. Total, 2100. Valor medio, 262.5. B4 está seleccionada.
```

2100 entre 8 son 262.5. El total se sumó una sola vez y se usó dos: para escribirlo en B3 y para dividirlo. Guarda el libro.

## Comprueba

Las líneas Dim de precio y copia ya están escritas más arriba. ¿Cuánto vale copia después de estas tres líneas?

```vba
    precio = 5
    copia = precio
    precio = 7
```

Ahora, con celdas: A1 tiene un 5 y B1, la fórmula `=A1`. Escribes 7 en A1. ¿Qué muestra B1?

### Respuesta

Vale 5. En la segunda línea, precio valía 5, y ese valor se quedó en copia.

B1 muestra 7. La fórmula se calcula de nuevo cuando cambia A1; la variable, no.

## Error frecuente

Escribir mal el nombre de una variable en un módulo sin Option Explicit. En la línea que escribe en B4, en vez de total dice totl:

```interfaz
app: excel-editor-de-vba
resaltar: codigo
valores:
  barra-de-titulo: 'Microsoft Visual Basic para Aplicaciones - ventas-macros.xlsm'
  ventana: 'Módulo2 (Código)'
  codigo: ['    ThisWorkbook.Worksheets("Panel").Range("B4").Value = totl / pedidos']
elegir: {codigo: '    ThisWorkbook.Worksheets("Panel").Range("B4").Value = totl / pedidos'}
descripcion: 'La línea que escribe en B4, con un error: dice totl / pedidos en lugar de total / pedidos.'
```

La macro termina sin avisar, y el valor medio es 0. VBA no conocía totl, así que creó otra variable, vacía. En una división, vacía cuenta como 0, y 0 entre 8 es 0.

Con Option Explicit arriba del módulo no llega a ejecutarse nada. Sale este aviso, y el editor marca la palabra totl:

```interfaz
app: excel-aviso
resaltar: mensaje
valores:
  barra-de-titulo: 'Microsoft Visual Basic para Aplicaciones'
  mensaje: 'Error de compilación: No se ha definido la variable'
  botones: ['Aceptar', 'Ayuda']
descripcion: 'Un aviso de Microsoft Visual Basic para Aplicaciones. Dice: Error de compilación, no se ha definido la variable. Abajo están los botones Aceptar y Ayuda.'
```

Corrige el nombre. Si lo que falta es la línea Dim, añádela.

## Para recordar

Elige nombres que digan qué guardan: total, no t.

## Ejercicio

En una hoja, B1 tiene el precio, 25, y B2 tiene la cantidad, 4. Ejecutan este procedimiento. Contesta en papel. Si prefieres probarlo, cierra antes ventas-macros y hazlo en un libro nuevo, con su propio módulo.

```vba
Sub CalcularCuenta()
    Dim precio As Double
    Dim cantidad As Long
    Dim cuenta As Double
    precio = Range("B1").Value
    cantidad = Range("B2").Value
    cuenta = precio * cantidad
    precio = 30
    Range("B3").Value = cuenta
End Sub
```

1. ¿Qué número queda en B3?
2. El precio nuevo es 30. ¿A qué lugar moverías la línea `precio = 30` para que B3 diga 120?
3. En la línea de la cuenta, alguien escribe cantidda en lugar de cantidad. ¿Qué queda en B3 si el módulo no tiene Option Explicit? ¿Y si lo tiene?

```datos
tablas:
  - nombre: 'las celdas'
    columnas: ['celda', 'qué es', 'contenido']
    filas: [['B1', 'precio', '25'], ['B2', 'cantidad', '4'], ['B3', 'cuenta', '(vacío)']]
descripcion: B1 es el precio, 25. B2 es la cantidad, 4. B3 es la cuenta y está vacía.
```

### Solución

1. Queda 100. Cuando se hizo la cuenta, precio valía 25. El 30 llegó después y ya no la cambia.
2. Encima de la línea que multiplica, y debajo de la que lee B1. Así 30 × 4 = 120. Si la pones antes de leer B1, el 25 de la celda la sustituye.
3. Sin Option Explicit, 0, porque cantidda es una variable nueva y vacía: 25 × 0 = 0. Con Option Explicit sale un aviso, no se ejecuta nada, y B3 sigue vacía.

---
titulo: Decidir con If
orden: 37
busqueda: [VBA If, If Then Else, End If, condición en una macro, bloque If sin End If]
ensena: if-vba
terminos: [End If]
requiere: [analisis-de-datos/excel/macros-y-vba/variables, analisis-de-datos/excel/funciones-logicas/if, analisis-de-datos/excel/formulas-y-operadores/comparaciones]
referencia: https://learn.microsoft.com/es-es/office/vba/language/reference/user-interface-help/ifthenelse-statement
---

## Qué aprenderás

A hacer que una macro siga unas líneas u otras según un dato.

## Para qué sirve

La meta de ventas es 2000. En Panel quieres leer «cumplida» o «por cumplir», según el total. Una macro que siempre hace lo mismo no puede contestar eso: tiene que mirar el total y elegir.

## Idea intuitiva

En la entrada del metro acercas la tarjeta. Si tiene saldo, la puerta se abre. Si no, se enciende una luz roja. Pasa una cosa o la otra, nunca las dos.

```diagrama
tipo: arbol
nodos:
  - {id: saldo, rotulo: '¿La tarjeta tiene saldo?'}
  - {id: si, rotulo: 'Sí: se abre la puerta', dentro: saldo}
  - {id: no, rotulo: 'No: luz roja', dentro: saldo}
descripcion: Un árbol con una pregunta arriba, ¿la tarjeta tiene saldo?, y dos ramas. Si la respuesta es sí, se abre la puerta. Si es no, se enciende la luz roja.
```

## Definición precisa

**If** revisa una condición y elige qué líneas se siguen. Se escribe en varias líneas, siempre en este orden:

```datos
tablas:
  - nombre: 'las piezas de If'
    columnas: ['código', 'significa']
    filas: [['If (condición) Then', 'si se cumple…'], ['(unas líneas)', '…haz esto'], ['Else', 'si no…'], ['(otras líneas)', '…haz esto'], ['End If', 'fin']]
descripcion: 'If, una condición y Then significan: si se cumple, haz esto. Siguen las líneas que se hacen en ese caso. Else significa: si no se cumple, haz esto otro. Siguen las otras líneas. End If marca dónde acaba la elección.'
```

Lo que está después de **End If** se hace siempre.

- Las condiciones usan los signos que ya conoces de las fórmulas: `=`, `<>`, `>`, `<`, `>=` y `<=`.
- Entre If y Then, el signo `=` no da ningún valor: pregunta si los dos lados son iguales. `If Range("A1").Value = "sí" Then` se lee «si A1 dice sí, entonces», y A1 no cambia.
- Else (si no) y sus líneas se pueden quitar. Entonces, si la condición no se cumple, no se hace nada.

No es la función IF. La función da un valor, en su celda. El If de VBA elige entre líneas de código, y esas líneas pueden escribir en varias celdas, cambiar un formato o cualquier otra cosa.

## Ejemplo [1] · Comparar el total con la meta

1. En ventas-macros, abre el editor (Alt+F11) y haz doble clic en Módulo2. Debajo del último End Sub, escribe:

```vba
Sub EscribirMeta()
    Dim total As Double
    total = ThisWorkbook.Worksheets("Panel").Range("B3").Value
    ThisWorkbook.Worksheets("Panel").Range("A5").Value = "Meta"
    If total >= 2000 Then
        ThisWorkbook.Worksheets("Panel").Range("B5").Value = "cumplida"
    Else
        ThisWorkbook.Worksheets("Panel").Range("B5").Value = "por cumplir"
    End If
End Sub
```

La macro lee en B3 el total que dejó la macro anterior, la del valor medio, y lo guarda en una variable. Después compara. Si cambian las ventas, ejecuta antes la del valor medio, porque B3 no se actualiza sola. Las líneas de dentro del If llevan una sangría más, es decir, más espacios al principio, para ver cuáles dependen de él.

2. Con el cursor dentro, pulsa F5. En la hoja Panel, haz clic en B5.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas-macros.xlsm - Excel
  cinta: ['Archivo', 'Inicio', 'Insertar', 'Fórmulas', 'Datos', 'Vista']
  barra-de-formulas: 'cumplida'
  pestanas: ['Sales', 'Panel', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['Ventas', '']
    - ['', '']
    - ['Total', '2100']
    - ['Valor medio', '262.5']
    - ['Meta', 'cumplida']
    - ['', '']
  pestana: Panel
  mostrar: A1:B6
  seleccionar: B5
  letra: {negrita: [A1]}
descripcion: La hoja Panel. Total, 2100. Valor medio, 262.5. Meta, cumplida. B5 está seleccionada.
```

2100 es mayor que 2000, así que se siguió la línea de «cumplida» y se saltó la de «por cumplir». La línea que escribe Meta está antes del If, y se hace en los dos casos.

Prueba ahora el otro camino. En el código cambia 2000 por 2500 y ejecuta otra vez: B5 dice «por cumplir». Vuelve a escribir 2000, ejecuta de nuevo y guarda el libro.

## Comprueba

¿Qué escribiría la macro si el total fuera exactamente 2000? ¿Y si la condición dijera `total > 2000`?

### Respuesta

Con `>=` escribe «cumplida», porque 2000 es igual a 2000. Con `>` escribe «por cumplir», porque 2000 no es mayor que 2000.

## Error frecuente

Olvidar End If. Escribes las líneas del If y pasas directo a End Sub:

```interfaz
app: excel-editor-de-vba
resaltar: codigo
valores:
  barra-de-titulo: 'Microsoft Visual Basic para Aplicaciones - ventas-macros.xlsm'
  ventana: 'Módulo2 (Código)'
  codigo: ['    If total >= 2000 Then', '        ThisWorkbook.Worksheets("Panel").Range("B5").Value = "cumplida"', 'End Sub']
descripcion: El final de un procedimiento. Hay una línea If total >= 2000 Then y otra que escribe cumplida en B5. Después viene End Sub, sin End If.
```

Al ejecutar sale este aviso:

```interfaz
app: excel-aviso
resaltar: mensaje
valores:
  barra-de-titulo: 'Microsoft Visual Basic para Aplicaciones'
  mensaje: 'Error de compilación: Bloque If sin End If'
  botones: ['Aceptar', 'Ayuda']
descripcion: 'Un aviso de Microsoft Visual Basic para Aplicaciones. Dice: Error de compilación, bloque If sin End If. Abajo están los botones Aceptar y Ayuda.'
```

Sin End If, VBA no sabe qué líneas dependen de la condición y cuáles se hacen siempre. Pulsa Aceptar y escribe End If donde termina la elección, antes de End Sub.

## Para recordar

Al escribir If, escribe enseguida su End If y rellena después lo de en medio.

## Ejercicio

Una tienda calcula el costo de un envío. El peso del paquete, en kilos, está en B1. Contesta en papel.

```vba
Sub CalcularEnvio()
    Dim peso As Double
    Dim costo As Double
    peso = Range("B1").Value
    If peso > 5 Then
        costo = 12
    Else
        costo = 7
    End If
    Range("B2").Value = costo
    Range("B3").Value = costo + 1
End Sub
```

1. ¿Qué dicen B2 y B3 con un peso de 5? ¿Y con uno de 8?
2. Alguien mueve la línea de B3 dentro del Else, debajo de `costo = 7`. Antes de ejecutar, B3 está vacía. ¿Qué hay en ella después, con un peso de 8?
3. Escribe un If sin Else: si A1 dice vidrio, B4 debe decir frágil.

```datos
tablas:
  - nombre: 'las celdas'
    columnas: ['celda', 'qué es']
    filas: [['B1', 'peso, en kilos'], ['B2', 'costo'], ['B3', 'costo + 1, por la caja']]
descripcion: B1 es el peso en kilos. B2 es el costo. B3 es el costo más 1, por la caja.
```

### Solución

1. Con 5: B2 dice 7 y B3, 8, porque 5 no es mayor que 5. Con 8: B2 dice 12 y B3, 13.
2. Sigue vacía. Con 8 se hacen las líneas de arriba del Else, y esa ya no está ahí.
3. Los textos van entre comillas:

```vba
If Range("A1").Value = "vidrio" Then
    Range("B4").Value = "frágil"
End If
```

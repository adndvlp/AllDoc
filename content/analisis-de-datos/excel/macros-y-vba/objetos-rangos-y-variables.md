---
titulo: Objetos, rangos y variables
orden: 30
busqueda:
  - Range
  - Cells
  - Dim
  - object model
plantilla: curso
---

## Explicación

VBA manipula objetos como Workbook, Worksheet y Range mediante propiedades y métodos.

## Ejemplo [1] · Copiar total

```vba
Sub CopiarTotal()
    Dim total As Double
    total = Application.WorksheetFunction.Sum(ThisWorkbook.Worksheets("Sales").Range("I2:I9"))
    ThisWorkbook.Worksheets("Scratch").Range("B1").Value = total
End Sub
```

Califica los rangos con su hoja. Practica este ejemplo en Excel con las funciones indicadas en la ficha.

### Resultado

Scratch!B1 contiene 2100.

## Para recordar

Califica los rangos con su hoja.

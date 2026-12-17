---
titulo: Condiciones y bucles
orden: 40
busqueda:
  - VBA If
  - For Each
  - loop
plantilla: curso
---

## Explicación

If y For permiten decisiones y repetición sobre rangos.

## Ejemplo [1] · Contar completados

```vba
Sub ContarCompletados()
    Dim celda As Range, n As Long
    For Each celda In ThisWorkbook.Worksheets("Sales").Range("G2:G9")
        If celda.Value = "completed" Then n = n + 1
    Next celda
    ThisWorkbook.Worksheets("Scratch").Range("B2").Value = n
End Sub
```

Para grandes rangos conviene trabajar con matrices en memoria. Practica este ejemplo en Excel con las funciones indicadas en la ficha.

### Resultado

Scratch!B2 contiene 6.

## Para recordar

Para grandes rangos conviene trabajar con matrices en memoria.

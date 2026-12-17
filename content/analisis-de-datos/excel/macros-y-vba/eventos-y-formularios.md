---
titulo: Eventos y formularios
orden: 50
busqueda:
  - Workbook_Open
  - Worksheet_Change
  - UserForm
plantilla: curso
---

## Explicación

Los eventos responden a acciones de Excel y los formularios ofrecen interfaces de captura.

## Ejemplo [1] · Registrar apertura

```vba
Private Sub Workbook_Open()
    Me.Worksheets("Scratch").Range("A1").Value = "Abierto"
End Sub
```

Evita eventos que se disparen a sí mismos; los controles compatibles varían por plataforma. Practica este ejemplo en Excel con las funciones indicadas en la ficha.

### Resultado

Al reabrir el .xlsm con macros habilitadas, Scratch!A1 contiene Abierto.

## Para recordar

Evita eventos que se disparen a sí mismos; los controles compatibles varían por plataforma.

## Nota

Coloca el código en ThisWorkbook, no en un módulo estándar. No uses este evento en archivos ajenos.

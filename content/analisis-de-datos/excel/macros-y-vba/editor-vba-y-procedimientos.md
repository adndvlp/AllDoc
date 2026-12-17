---
titulo: Editor VBA y procedimientos
orden: 20
busqueda:
  - VBE
  - Sub
  - módulo
plantilla: curso
---

## Explicación

Un procedimiento Sub agrupa instrucciones ejecutables desde un módulo.

## Ejemplo [1] · Escribir indicador

```vba
Sub EscribirIndicador()
    ThisWorkbook.Worksheets("Scratch").Range("A1").Value = "Ventas"
End Sub
```

Especifica libro y hoja para no modificar la hoja activa por accidente. Practica este ejemplo en Excel con las funciones indicadas en la ficha.

### Resultado

Scratch!A1 contiene Ventas.

## Para recordar

Especifica libro y hoja para no modificar la hoja activa por accidente.

## Nota

Inserta un módulo estándar en el libro de prueba y ejecuta el procedimiento.

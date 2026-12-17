---
titulo: move_sheet()
orden: 70
busqueda:
  - orden de pestañas
  - move_sheet
plantilla: curso
---

## Explicación

Mueve una hoja un número de posiciones respecto de su ubicación.

## Ejemplo [1] · Mover Resumen a la primera posición

```python probar
wb.move_sheet(resumen, offset=-1)
print(wb.sheetnames)
```

### Resultado

['Resumen', 'Ventas'].

## Para recordar

offset negativo mueve a la izquierda.

---
titulo: Formato de celdas
orden: 10
busqueda:
  - formato excel
  - estilos
  - presentación
plantilla: curso
---

## Explicación

Los estilos cambian la presentación de celdas sin cambiar su valor.

## Ejemplo [1] · Dar formato a una cabecera

```python probar
from openpyxl.styles import Font
ws['A1'].font = Font(bold=True)
print(ws['A1'].font.bold, ws['A1'].value)
```

### Resultado

True ID.

## Para recordar

Asigna objetos de estilo a cada celda; los estilos asignados se tratan como inmutables.

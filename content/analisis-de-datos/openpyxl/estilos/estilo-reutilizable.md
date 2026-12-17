---
titulo: NamedStyle()
orden: 70
busqueda:
  - estilo nombrado
  - plantilla de formato
plantilla: curso
---

## Explicación

Registra un estilo con nombre y aplícalo a múltiples celdas.

## Ejemplo [1] · Aplicar un estilo a todas las cabeceras

```python probar
from openpyxl.styles import NamedStyle, Font
estilo = NamedStyle(name='encabezado',font=Font(bold=True))
wb.add_named_style(estilo)
for c in ws[1]:
    c.style = 'encabezado'
print(ws['G1'].font.bold)
```

### Resultado

True.

## Para recordar

Cambiar el NamedStyle después de asignarlo no modifica retroactivamente las celdas.

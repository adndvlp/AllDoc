---
titulo: PatternFill() y GradientFill()
orden: 30
busqueda:
  - color de fondo
  - relleno
  - degradado
plantilla: curso
---

## Explicación

PatternFill aplica un relleno sólido o patrón; GradientFill aplica una transición de colores.

## Ejemplo [1] · Crear un fondo sólido y un degradado

```python probar
from openpyxl.styles import PatternFill, GradientFill
ws['A1'].fill = PatternFill(fill_type='solid',fgColor='FF24527A')
ws['B1'].fill = GradientFill(stop=('FFFFFFFF','FFB7D5EB'))
print(ws['A1'].fill.fgColor.rgb, ws['B1'].fill.type)
```

### Resultado

FF24527A linear.

## Para recordar

Para fondo sólido especifica fill_type='solid'.

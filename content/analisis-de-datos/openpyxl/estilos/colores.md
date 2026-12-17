---
titulo: Colores ARGB, tema e índice
orden: 90
busqueda:
  - Color
  - rgb
  - theme
  - indexed
  - tint
plantilla: curso
---

## Explicación

Color admite rgb, indexed y theme; tint aclara u oscurece un color de tema.

## Ejemplo [1] · Comparar tres modos de especificar color

```python probar
from openpyxl.styles import Font, Color
ws['A1'].font = Font(color=Color(rgb='FF112233'))
ws['B1'].font = Font(color=Color(theme=1,tint=0.2))
ws['C1'].font = Font(color=Color(indexed=10))
print(ws['A1'].font.color.type, ws['B1'].font.color.type, ws['C1'].font.color.type)
```

### Resultado

rgb theme indexed.

## Para recordar

Los colores de tema dependen del libro; no garantizan un RGB fijo.

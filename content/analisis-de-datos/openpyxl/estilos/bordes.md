---
titulo: Border() y Side()
orden: 40
busqueda:
  - bordes
  - líneas
  - separador
plantilla: curso
---

## Explicación

Border define los lados de una celda; Side define su línea y color.

## Ejemplo [1] · Dibujar un borde inferior

```python probar
from openpyxl.styles import Border, Side
ws['A1'].border = Border(bottom=Side(style='thin',color='FF444444'))
print(ws['A1'].border.bottom.style)
```

### Resultado

thin.

## Para recordar

Sin estilo de línea, un color por sí solo no dibuja el borde.

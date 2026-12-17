---
titulo: Font()
orden: 20
busqueda:
  - negrita
  - font
  - tipografía
plantilla: curso
---

## Explicación

Controla negrita, cursiva, tamaño, nombre y color de texto.

## Ejemplo [1] · Poner una cabecera en negrita

```python probar
from openpyxl.styles import Font
ws['A1'].font = Font(name='Calibri', size=12, bold=True, color='FFFFFFFF')
print(ws['A1'].font.bold, ws['A1'].font.color.rgb)
```

### Resultado

True FFFFFFFF.

## Para recordar

El color puede expresarse en ARGB de ocho dígitos.

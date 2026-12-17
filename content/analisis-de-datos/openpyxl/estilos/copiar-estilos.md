---
titulo: Copiar estilos
orden: 80
busqueda:
  - copy
  - reutilizar formato
  - StyleProxy
plantilla: curso
---

## Explicación

copy() duplica un objeto de estilo para asignarlo o cambiarlo sin mutar el estilo de origen.

## Ejemplo [1] · Reutilizar la tipografía de una cabecera

```python probar
from copy import copy
from openpyxl.styles import Font
ws['A1'].font = Font(bold=True,color='FF0000FF')
ws['B1'].font = copy(ws['A1'].font)
print(ws['B1'].font.bold)
```

### Resultado

True.

## Para recordar

Copia los componentes necesarios; no confíes en propiedades privadas.

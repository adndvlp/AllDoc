---
titulo: Márgenes
orden: 40
busqueda:
  - page_margins
  - PageMargins
plantilla: curso
---

## Explicación

page_margins configura márgenes en pulgadas.

## Ejemplo [1] · Configurar márgenes

```python probar
from openpyxl.worksheet.page import PageMargins
ws.page_margins = PageMargins(left=0.3,right=0.3,top=0.5,bottom=0.5)
print(ws.page_margins.left)
```

### Resultado

0.3 pulgadas.

## Para recordar

Los márgenes no cambian dimensiones de las celdas.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.

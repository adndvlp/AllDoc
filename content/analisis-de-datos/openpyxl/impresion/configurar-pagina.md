---
titulo: Orientación, papel y escala
orden: 20
busqueda:
  - landscape
  - A4
  - fitToWidth
  - fitToHeight
plantilla: curso
---

## Explicación

page_setup define orientación y papel; PageSetupProperties habilita ajustar a páginas.

## Ejemplo [1] · Ajustar el reporte a papel A4 horizontal

```python probar
from openpyxl.worksheet.properties import PageSetupProperties
ws.sheet_properties.pageSetUpPr = PageSetupProperties(fitToPage=True)
ws.page_setup.orientation = 'landscape'
ws.page_setup.paperSize = ws.PAPERSIZE_A4
ws.page_setup.fitToWidth = 1
ws.page_setup.fitToHeight = 0
print(ws.page_setup.orientation,ws.page_setup.fitToWidth)
```

### Resultado

landscape 1; A4 horizontal y ajuste a una página de ancho.

## Para recordar

Ajustar a una página de ancho no implica una sola página de alto.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.

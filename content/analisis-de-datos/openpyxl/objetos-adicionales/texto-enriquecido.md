---
titulo: Texto enriquecido
orden: 50
busqueda:
  - CellRichText
  - TextBlock
  - InlineFont
  - rich_text
plantilla: curso
---

## Explicación

CellRichText permite combinar fragmentos con estilos distintos dentro de una misma celda.

## Ejemplo [1] · Dar formato a una parte del texto

```python probar
from openpyxl.cell.rich_text import CellRichText, TextBlock
from openpyxl.cell.text import InlineFont
ws['I1'] = CellRichText('Estado: ',TextBlock(InlineFont(b=True,color='FF008000'),'OK'))
wb.save('rich.xlsx')
print(str(load_workbook('rich.xlsx',rich_text=True)['Ventas']['I1'].value))
```

### Resultado

Estado: OK; el fragmento OK conserva negrita y color verde.

## Para recordar

Usa load_workbook(rich_text=True) para conservar texto enriquecido existente.

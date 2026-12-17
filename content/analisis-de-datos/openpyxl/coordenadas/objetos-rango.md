---
titulo: CellRange y MultiCellRange
orden: 60
busqueda:
  - intersección
  - unión
  - desplazamiento
  - rangos múltiples
plantilla: curso
---

## Explicación

Representan rectángulos y conjuntos de rectángulos; permiten operaciones sobre referencias.

## Ejemplo [1] · Intersectar y desplazar rangos

```python probar
from openpyxl.worksheet.cell_range import CellRange, MultiCellRange
a = CellRange('A1:C3')
b = CellRange('B2:D4')
print(a.intersection(b), a.union(b))
a.shift(col_shift=1,row_shift=1)
print(a, 'F2' in MultiCellRange('A1:B2 F1:F3'))
```

### Resultado

B2:C3 A1:D4; B2:D4 True.

## Para recordar

La unión de CellRange es el rectángulo envolvente; no mueve datos.

---
titulo: CellIsRule()
orden: 20
busqueda:
  - mayor que
  - menor que
  - CellIsRule
plantilla: curso
---

## Explicación

Aplica una regla basada en una comparación con el valor de cada celda.

## Ejemplo [1] · Destacar unidades desde 3

```python probar
from openpyxl.formatting.rule import CellIsRule
from openpyxl.styles import Font
ws.conditional_formatting.add('D2:D6',CellIsRule(operator='greaterThanOrEqual',formula=['3'],font=Font(bold=True)))
```

### Resultado

D3 y D5 se mostrarían en negrita.

## Para recordar

formula recibe una lista de expresiones como texto.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.

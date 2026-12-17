---
titulo: Formato condicional
orden: 10
busqueda:
  - conditional_formatting
  - destacar valores
plantilla: curso
---

## Explicación

El formato condicional aplica estilos visuales en Excel si se cumple una regla.

## Ejemplo [1] · Resaltar precios mayores de 100

```python probar
from openpyxl.formatting.rule import CellIsRule
from openpyxl.styles import PatternFill
ws.conditional_formatting.add('E2:E6',CellIsRule(operator='greaterThan',formula=['100'],fill=PatternFill('solid',fgColor='FFFFD966')))
print(len(ws.conditional_formatting))
```

### Resultado

1 rango con regla; E2 y E4 se resaltarían en Excel.

## Para recordar

openpyxl almacena la regla; no evalúa el color final de cada celda.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.

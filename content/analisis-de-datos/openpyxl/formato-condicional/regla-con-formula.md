---
titulo: FormulaRule()
orden: 30
busqueda:
  - resaltar fila
  - FormulaRule
  - referencia mixta
plantilla: curso
---

## Explicación

Evalúa una fórmula relativa a la primera celda del rango para decidir el formato.

## Ejemplo [1] · Resaltar pedidos cancelados

```python probar
from openpyxl.formatting.rule import FormulaRule
from openpyxl.styles import PatternFill
ws.conditional_formatting.add('A2:G6',FormulaRule(formula=['$G2="Cancelado"'],fill=PatternFill('solid',fgColor='FFFFC7CE')))
```

### Resultado

La fila 6 se resaltaría.

## Para recordar

Fija la columna con $ cuando la regla se aplica a toda la fila.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.

---
titulo: Tokenizer
orden: 70
busqueda:
  - analizar fórmula
  - Tokenizer
plantilla: curso
---

## Explicación

Divide una expresión en tokens para inspeccionar sus componentes.

## Ejemplo [1] · Inspeccionar los tokens de una expresión

```python probar
from openpyxl.formula import Tokenizer
print([t.value for t in Tokenizer('=D2*E2').items])
```

### Resultado

['D2', '*', 'E2'].

## Para recordar

Analizar sintaxis no equivale a calcular el resultado.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.

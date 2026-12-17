---
titulo: Translator()
orden: 60
busqueda:
  - copiar fórmula
  - Translator
plantilla: curso
---

## Explicación

Desplaza referencias relativas desde una celda de origen a otra de destino.

## Ejemplo [1] · Trasladar una fórmula una fila

```python probar
from openpyxl.formula.translate import Translator
print(Translator('=D2*$E$2',origin='H2').translate_formula('H3'))
```

### Resultado

=D3*$E$2.

## Para recordar

No actualiza todas las dependencias ni traduce nombres definidos.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.

---
titulo: ColorScaleRule()
orden: 50
busqueda:
  - escala de color
  - mínimo máximo
plantilla: curso
---

## Explicación

Asigna colores según la posición de cada valor en una escala.

## Ejemplo [1] · Asignar colores a los precios

```python probar
from openpyxl.formatting.rule import ColorScaleRule
ws.conditional_formatting.add('E2:E6',ColorScaleRule(start_type='min',start_color='FFF8696B',end_type='max',end_color='FF63BE7B'))
```

### Resultado

Los precios de 20 y 800 recibirían los colores de los extremos.

## Para recordar

No cambia los números almacenados.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.

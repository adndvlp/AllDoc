---
titulo: IconSetRule()
orden: 70
busqueda:
  - semáforos
  - iconos
  - IconSetRule
plantilla: curso
---

## Explicación

Asigna iconos según umbrales de valor o porcentaje.

## Ejemplo [1] · Clasificar unidades mediante iconos

```python probar
from openpyxl.formatting.rule import IconSetRule
ws.conditional_formatting.add('D2:D6',IconSetRule('3TrafficLights1','num',[0,2,4]))
```

### Resultado

Los iconos separarían los valores inferiores a 2, de 2 a menos de 4 y desde 4.

## Para recordar

Los umbrales tienen el significado de type; percent no es percentile.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.

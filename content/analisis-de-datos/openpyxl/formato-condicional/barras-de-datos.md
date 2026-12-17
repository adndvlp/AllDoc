---
titulo: DataBarRule()
orden: 60
busqueda:
  - data bars
  - barras de datos
plantilla: curso
---

## Explicación

Representa magnitudes mediante barras dentro de las celdas.

## Ejemplo [1] · Comparar unidades con barras

```python probar
from openpyxl.formatting.rule import DataBarRule
ws.conditional_formatting.add('D2:D6',DataBarRule(start_type='min',end_type='max',color='FF638EC6'))
```

### Resultado

La barra de 5 unidades sería la más larga.

## Para recordar

Las barras se dibujan al visualizar el archivo.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.

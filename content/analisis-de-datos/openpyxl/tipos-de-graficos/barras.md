---
titulo: BarChart()
orden: 20
busqueda:
  - barras
  - columnas
  - bar
  - col
plantilla: curso
---

## Explicación

Compara magnitudes por categorías mediante columnas o barras horizontales.

## Ejemplo [1] · Comparar unidades con barras horizontales

```python probar
from openpyxl.chart import BarChart, Reference
graf = BarChart()
graf.type = 'bar'
graf.add_data(Reference(ws,min_col=4,min_row=1,max_row=6),titles_from_data=True)
graf.set_categories(Reference(ws,min_col=1,min_row=2,max_row=6))
ws.add_chart(graf,'I2')
```

### Resultado

Cinco barras horizontales de 2, 5, 1, 3 y 2 unidades.

## Para recordar

type='bar' horizontal; type='col' vertical.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.

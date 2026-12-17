---
titulo: ScatterChart()
orden: 50
busqueda:
  - scatter
  - correlación
  - Series
plantilla: curso
---

## Explicación

Representa pares numéricos X e Y mediante una serie explícita.

## Ejemplo [1] · Relacionar precio y unidades

```python probar
from openpyxl.chart import ScatterChart, Reference, Series
graf = ScatterChart()
x = Reference(ws,min_col=4,min_row=2,max_row=6)
y = Reference(ws,min_col=5,min_row=2,max_row=6)
graf.series.append(Series(y,x,title='Precio y unidades'))
ws.add_chart(graf,'I2')
```

### Resultado

Puntos (2,800), (5,20), (1,800), (3,50), (2,20).

## Para recordar

No uses set_categories como sustituto de los valores X de una dispersión.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.

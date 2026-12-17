---
titulo: Escalas y tendencias
orden: 40
busqueda:
  - min
  - max
  - logBase
  - Trendline
plantilla: curso
---

## Explicación

scaling ajusta el dominio de los ejes y Trendline añade una tendencia configurada.

## Ejemplo [1] · Limitar el eje y agregar tendencia

```python probar
from openpyxl.chart import ScatterChart, Reference, Series
from openpyxl.chart.trendline import Trendline
graf = ScatterChart()
s = Series(Reference(ws,min_col=5,min_row=2,max_row=6),Reference(ws,min_col=4,min_row=2,max_row=6))
s.trendline = Trendline(trendlineType='linear')
graf.series.append(s)
graf.y_axis.scaling.min = 0
graf.y_axis.scaling.max = 1000
ws.add_chart(graf,'I2')
```

### Resultado

Dispersión con eje Y de 0 a 1000 y tendencia lineal que Excel calcularía.

## Para recordar

Elige límites que no oculten datos relevantes; openpyxl no calcula la regresión.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.

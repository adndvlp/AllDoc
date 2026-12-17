---
titulo: Títulos, ejes y leyenda
orden: 40
busqueda:
  - title
  - x_axis
  - y_axis
  - legend
plantilla: curso
---

## Explicación

Personaliza el título del gráfico, los títulos de ejes y la ubicación de la leyenda.

## Ejemplo [1] · Identificar ejes y ocultar leyenda

```python probar
from openpyxl.chart import BarChart, Reference
graf = BarChart()
graf.add_data(Reference(ws,min_col=4,min_row=1,max_row=6),titles_from_data=True)
graf.title = 'Unidades por venta'
graf.x_axis.title = 'Venta'
graf.y_axis.title = 'Unidades'
graf.legend = None
ws.add_chart(graf,'I2')
```

### Resultado

Gráfico con título, ejes identificados y sin leyenda.

## Para recordar

No todos los tipos de gráfico tienen ambos ejes.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.

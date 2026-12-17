---
titulo: Etiquetas de datos
orden: 60
busqueda:
  - DataLabelList
  - showVal
  - etiquetas
plantilla: curso
---

## Explicación

DataLabelList permite mostrar valores o etiquetas de puntos.

## Ejemplo [1] · Mostrar valores sobre las barras

```python probar
from openpyxl.chart import BarChart, Reference
from openpyxl.chart.label import DataLabelList
graf = BarChart()
graf.add_data(Reference(ws,min_col=4,min_row=1,max_row=6),titles_from_data=True)
graf.dLbls = DataLabelList(showVal=True)
ws.add_chart(graf,'I2')
```

### Resultado

Las barras mostrarían 2, 5, 1, 3 y 2.

## Para recordar

La disponibilidad de etiquetas depende del tipo de gráfico y de Excel.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.

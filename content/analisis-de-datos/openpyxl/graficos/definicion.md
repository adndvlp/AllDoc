---
titulo: "Gráficos: datos y series"
orden: 10
busqueda:
  - chart
  - Reference
  - add_chart
plantilla: curso
---

## Explicación

Un gráfico nativo de Excel se construye con un objeto Chart y referencias a los datos de una hoja.

## Ejemplo [1] · Graficar las unidades

```python probar
from openpyxl.chart import BarChart, Reference
graf = BarChart()
graf.add_data(Reference(ws,min_col=4,min_row=1,max_row=6),titles_from_data=True)
ws.add_chart(graf,'I2')
```

### Resultado

Un gráfico con una serie Unidades, anclado en I2.

## Para recordar

openpyxl guarda gráficos editables; no los renderiza como imágenes.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.

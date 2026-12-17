---
titulo: Histograma por frecuencias
orden: 90
busqueda:
  - histograma
  - bins
  - frecuencia
plantilla: curso
---

## Explicación

Calcula frecuencias por intervalos en Python y represéntalas con un BarChart.

## Ejemplo [1] · Graficar las frecuencias de precio

```python probar
from openpyxl.chart import BarChart, Reference
precios = [r[4] for r in ws.iter_rows(min_row=2,values_only=True)]
h = wb.create_sheet('Frecuencias')
h.append(['Intervalo','Frecuencia'])
for a,b in [(0,100),(100,500),(500,1000)]:
    h.append([f'{a}-{b}',sum(a<=v<b for v in precios)])
graf = BarChart()
graf.add_data(Reference(h,min_col=2,min_row=1,max_row=4),titles_from_data=True)
graf.set_categories(Reference(h,min_col=1,min_row=2,max_row=4))
graf.gapWidth = 0
h.add_chart(graf,'D2')
```

### Resultado

Frecuencias 3, 0 y 2.

## Para recordar

Este procedimiento produce un gráfico de barras de frecuencias, no el tipo moderno nativo Histogram de Excel.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.

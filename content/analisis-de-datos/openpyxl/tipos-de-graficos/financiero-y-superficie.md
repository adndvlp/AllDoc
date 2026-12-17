---
titulo: StockChart() y SurfaceChart()
orden: 80
busqueda:
  - stock
  - superficie
  - OHLC
plantilla: curso
---

## Explicación

StockChart muestra series financieras compatibles; SurfaceChart representa una matriz de valores.

## Ejemplo [1] · Crear un gráfico financiero y una superficie

```python probar
from openpyxl.chart import StockChart, SurfaceChart, Reference
h = wb.create_sheet("Mercado")
for r in [("Dia","Apertura","Maximo","Minimo","Cierre"),(1,100,110,95,105),(2,105,115,100,112)]:
    h.append(r)
graf = StockChart()
graf.add_data(Reference(h,min_col=2,max_col=5,min_row=1,max_row=3),titles_from_data=True)
graf.set_categories(Reference(h,min_col=1,min_row=2,max_row=3))
from openpyxl.chart.updown_bars import UpDownBars
from openpyxl.chart.axis import ChartLines
graf.upDownBars = UpDownBars()
graf.hiLowLines = ChartLines()
h.add_chart(graf,"G2")
m = wb.create_sheet("Matriz")
for r in [("Mes","Norte","Sur"),("Agosto",10,20),("Septiembre",15,25)]:
    m.append(r)
s = SurfaceChart()
s.add_data(Reference(m,min_col=2,max_col=3,min_row=1,max_row=3),titles_from_data=True)
s.set_categories(Reference(m,min_col=1,min_row=2,max_row=3))
m.add_chart(s,"E2")
```

### Resultado

Dos gráficos guardables: OHLC con dos sesiones y una superficie con matriz 2 × 2. La representación final del gráfico financiero depende de Excel.

## Para recordar

El orden de series financieras importa; no basta convertir cualquier gráfico a StockChart.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.

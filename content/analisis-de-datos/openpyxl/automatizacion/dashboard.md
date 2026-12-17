---
titulo: Dashboard sencillo
orden: 60
busqueda:
  - dashboard Excel
  - reporte KPI
  - gráfico
plantilla: curso
---

## Explicación

Combina indicadores, tabla de resumen y gráfico nativo en una hoja de presentación.

## Ejemplo [1] · Crear un dashboard de ventas completadas

```python probar
from collections import defaultdict
from openpyxl.styles import Font
from openpyxl.chart import BarChart, Reference
totales = defaultdict(int)
for r in ws.iter_rows(min_row=2,values_only=True):
    if r[6]=='Completado':
        totales[r[1]] += r[3]*r[4]
h = wb.create_sheet('Dashboard')
h.append(['Producto','Ventas completadas'])
for nombre,total in sorted(totales.items()):
    h.append([nombre,total])
for c in h[1]:
    c.font = Font(bold=True)
for (c,) in h.iter_rows(min_row=2,min_col=2,max_col=2):
    c.number_format = '#,##0.00'
graf = BarChart()
graf.add_data(Reference(h,min_col=2,min_row=1,max_row=h.max_row),titles_from_data=True)
graf.set_categories(Reference(h,min_col=1,min_row=2,max_row=h.max_row))
h.add_chart(graf,'D2')
h.freeze_panes = 'A2'
wb.save('dashboard.xlsx')
```

### Resultado

Tabla Laptop 1600, Mouse 100, Teclado 150; gráfico de tres barras y cabecera inmovilizada.

## Para recordar

Calcula métricas con Python si necesitas valores correctos sin depender del recálculo de Excel.

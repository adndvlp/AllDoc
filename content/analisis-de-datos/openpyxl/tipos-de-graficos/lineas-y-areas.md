---
titulo: LineChart() y AreaChart()
orden: 30
busqueda:
  - línea
  - área
  - tendencia
plantilla: curso
---

## Explicación

LineChart muestra evolución; AreaChart rellena el área bajo una serie.

## Ejemplo [1] · Mostrar la evolución de unidades

```python probar
from openpyxl.chart import LineChart, AreaChart, Reference
for clase,ancla in [(LineChart,'I2'),(AreaChart,'I18')]:
    graf = clase()
    graf.add_data(Reference(ws,min_col=4,min_row=1,max_row=6),titles_from_data=True)
    graf.set_categories(Reference(ws,min_col=6,min_row=2,max_row=6))
    ws.add_chart(graf,ancla)
```

### Resultado

Dos gráficos de evolución de unidades entre el 1 y el 5 de agosto.

## Para recordar

Ordena los datos cronológicamente y usa fechas reales cuando corresponda.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.

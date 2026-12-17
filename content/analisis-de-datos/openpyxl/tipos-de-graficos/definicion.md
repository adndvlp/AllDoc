---
titulo: Tipos de gráficos
orden: 10
busqueda:
  - BarChart
  - LineChart
  - PieChart
  - ScatterChart
plantilla: curso
---

## Explicación

Selecciona la clase de gráfico según la pregunta: comparar categorías, mostrar evolución, proporciones o relaciones.

## Ejemplo [1] · Representar las unidades con líneas

```python probar
from openpyxl.chart import LineChart, Reference
graf = LineChart()
graf.add_data(Reference(ws,min_col=4,min_row=1,max_row=6),titles_from_data=True)
ws.add_chart(graf,'I2')
```

### Resultado

Gráfico de líneas de unidades.

## Para recordar

La clase determina las opciones de series, ejes y presentación.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.

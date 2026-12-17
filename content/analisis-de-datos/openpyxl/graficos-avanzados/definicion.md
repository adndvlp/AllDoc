---
titulo: Gráficos avanzados
orden: 10
busqueda:
  - gráfico avanzado
  - series
  - ejes
plantilla: curso
---

## Explicación

Los gráficos pueden combinar series, modificar sus propiedades y usar ejes adicionales.

## Ejemplo [1] · Personalizar una serie

```python probar
from openpyxl.chart import BarChart, Reference
graf = BarChart()
graf.add_data(Reference(ws,min_col=4,min_row=1,max_row=6),titles_from_data=True)
graf.series[0].graphicalProperties.solidFill = '4472C4'
ws.add_chart(graf,'I2')
```

### Resultado

Barras azules.

## Para recordar

Verifica que las series tengan sentido en la misma escala.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.

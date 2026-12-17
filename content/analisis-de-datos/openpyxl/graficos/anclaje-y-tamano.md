---
titulo: Anclaje, tamaño y estilos
orden: 50
busqueda:
  - add_chart
  - width
  - height
  - style
plantilla: curso
---

## Explicación

add_chart coloca el gráfico en una celda; width y height especifican su tamaño en centímetros.

## Ejemplo [1] · Ajustar tamaño y posición

```python probar
from openpyxl.chart import BarChart, Reference
graf = BarChart()
graf.add_data(Reference(ws,min_col=4,min_row=1,max_row=6),titles_from_data=True)
graf.width = 18
graf.height = 9
graf.style = 10
ws.add_chart(graf,'I2')
```

### Resultado

Gráfico de 18 × 9 cm anclado en I2 con estilo 10.

## Para recordar

El gráfico se superpone a la cuadrícula, no ocupa celdas como un valor.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.

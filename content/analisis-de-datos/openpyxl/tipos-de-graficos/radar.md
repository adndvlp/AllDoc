---
titulo: RadarChart()
orden: 70
busqueda:
  - radar
  - perfiles
  - métricas comparables
plantilla: curso
---

## Explicación

Compara perfiles de varias métricas sobre ejes radiales.

## Ejemplo [1] · Comparar métricas de servicio

```python probar
from openpyxl.chart import RadarChart, Reference
resumen.append(['Calidad',80])
resumen.append(['Servicio',90])
resumen.append(['Velocidad',70])
graf = RadarChart()
graf.add_data(Reference(resumen,min_col=2,min_row=3,max_row=5))
graf.set_categories(Reference(resumen,min_col=1,min_row=3,max_row=5))
resumen.add_chart(graf,'D2')
```

### Resultado

Perfil de tres métricas: 80, 90 y 70.

## Para recordar

Usa magnitudes comparables para evitar distorsiones.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.

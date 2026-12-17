---
titulo: Personalización de grids
orden: 70
busqueda:
  - Personalización de grids
  - Titular facetas
plantilla: curso
---

## Explicación

Los objetos de cuadrícula permiten definir títulos, etiquetas y acceder a sus Axes.

## Ejemplo [1] · Titular facetas

```python probar
g = sns.relplot(data=ventas, x="fecha", y="ingresos", col="region", kind="line", errorbar=None)
g.set_axis_labels("Fecha", "Ingresos medios")
g.set_titles("Región: {col_name}")
```

Se actualizan textos en todos los paneles.

### Resultado

Títulos Región: Norte y Región: Sur.

## Para recordar

Usa `g.figure` para la figura y `g.axes` para paneles.

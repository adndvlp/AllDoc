---
titulo: map_dataframe
orden: 60
busqueda:
  - map_dataframe
  - Aplicar dispersión por región
plantilla: curso
---

## Explicación

Pasa a la función el DataFrame de cada faceta mediante `data`.

## Ejemplo [1] · Aplicar dispersión por región

```python probar
g = sns.FacetGrid(ventas, col="region", hue="canal")
g.map_dataframe(sns.scatterplot, x="inversion", y="ingresos")
g.add_legend()
```

Se mantienen los nombres de columnas y la semántica de canal.

### Resultado

Dos paneles y leyenda de canales.

## Para recordar

Es adecuado para funciones con parámetros de nombres de columnas.

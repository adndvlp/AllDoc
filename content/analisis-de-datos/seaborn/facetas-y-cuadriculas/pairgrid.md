---
titulo: PairGrid
orden: 80
busqueda:
  - PairGrid
  - Construir una matriz personalizada
plantilla: curso
---

## Explicación

Permite elegir una función diferente para la diagonal y para cada triángulo de una matriz de relaciones.

## Ejemplo [1] · Construir una matriz personalizada

```python probar
g = sns.PairGrid(ventas, vars=["ingresos", "inversion", "pedidos"])
g.map_diag(sns.histplot, color="steelblue")
g.map_upper(sns.scatterplot)
g.map_lower(sns.kdeplot, color="steelblue")
```

Se combina distribución, dispersión y densidad conjunta.

### Resultado

Cuadrícula con tres tipos de gráficos.

## Para recordar

`map_diag`, `map_upper` y `map_lower` controlan las zonas por separado.

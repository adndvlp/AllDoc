---
titulo: JointGrid
orden: 90
busqueda:
  - JointGrid
  - Combinar dispersión y densidades
plantilla: curso
---

## Explicación

Permite configurar por separado el gráfico conjunto y las distribuciones marginales.

## Ejemplo [1] · Combinar dispersión y densidades

```python probar
g = sns.JointGrid(data=ventas, x="inversion", y="ingresos")
g.plot_joint(sns.scatterplot)
g.plot_marginals(sns.kdeplot, color="steelblue")
```

Cada zona recibe una función independiente.

### Resultado

Dispersión con dos curvas marginales.

## Para recordar

Usa `plot_joint` y `plot_marginals` para controlar las capas.

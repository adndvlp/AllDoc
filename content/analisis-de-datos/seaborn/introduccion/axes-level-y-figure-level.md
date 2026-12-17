---
titulo: Axes-level y figure-level
orden: 50
busqueda:
  - Axes-level y figure-level
  - Comparar las interfaces
plantilla: curso
---

## Explicación

Las funciones axes-level devuelven un Axes; las figure-level gestionan su propia figura y suelen devolver un objeto de cuadrícula.

## Ejemplo [1] · Comparar las interfaces

```python probar
ax = sns.scatterplot(data=ventas, x="inversion", y="ingresos")
plt.show()
g = sns.relplot(data=ventas, x="inversion", y="ingresos")
print(type(ax).__name__, type(g).__name__)
```

Las dos interfaces producen gráficos similares, pero se personalizan de forma distinta.

### Resultado

`Axes FacetGrid`.

## Para recordar

`scatterplot` acepta `ax`; `relplot` crea su propia figura.

## Nota

No pases `ax` a funciones figure-level.

---
titulo: Visualización no engañosa
orden: 60
busqueda:
  - Visualización no engañosa
  - Comparar totales con una base común
plantilla: curso
---

## Explicación

Ejes truncados, intervalos inconsistentes y agregaciones incorrectas pueden distorsionar la interpretación.

## Ejemplo [1] · Comparar totales con una base común

```python probar
ax = sns.barplot(data=ventas, x="canal", y="ingresos", estimator="sum", errorbar=None, color="steelblue")
ax.set_ylim(0, 1300)
ax.set_ylabel("Ingresos totales")
```

El origen y la unidad quedan definidos.

### Resultado

Comparación proporcional entre 1120 y 960.

## Para recordar

En barras de magnitud conserva una base cero y especifica qué se mide.

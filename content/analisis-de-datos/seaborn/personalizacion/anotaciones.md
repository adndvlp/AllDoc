---
titulo: Anotaciones
orden: 70
busqueda:
  - Anotaciones
  - Etiquetar totales
plantilla: curso
---

## Explicación

`annotate` añade texto asociado a una coordenada; `bar_label` etiqueta las barras.

## Ejemplo [1] · Etiquetar totales

```python probar
ax = sns.barplot(data=ventas, x="canal", y="ingresos", estimator="sum", errorbar=None, color="steelblue")
ax.bar_label(ax.containers[0], fmt="%.0f")
ax.set_ylim(0, 1300)
```

Se muestran valores sobre las barras.

### Resultado

Etiquetas 1120 y 960.

## Para recordar

Anota el dato relevante, no todas las observaciones si dificulta leer el gráfico.

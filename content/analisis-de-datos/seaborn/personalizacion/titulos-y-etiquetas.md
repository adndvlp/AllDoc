---
titulo: Títulos y etiquetas
orden: 30
busqueda:
  - Títulos y etiquetas
  - Etiquetar ingresos y región
plantilla: curso
---

## Explicación

`set_title`, `set_xlabel` y `set_ylabel` cambian los textos; las funciones `plt.title`, `plt.xlabel` y `plt.ylabel` actúan sobre el Axes actual.

## Ejemplo [1] · Etiquetar ingresos y región

```python probar
ax = sns.barplot(data=ventas, x="region", y="ingresos", estimator="sum", errorbar=None, color="steelblue")
ax.set(title="Ingresos por región", xlabel="Región", ylabel="Ingresos (unidades monetarias)")
```

Se documenta qué representa cada barra.

### Resultado

Gráfico con título y etiquetas descriptivas.

## Para recordar

Incluye unidades en las etiquetas cuando importan.

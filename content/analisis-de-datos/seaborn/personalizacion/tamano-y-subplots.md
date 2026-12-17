---
titulo: Tamaño y subplots
orden: 20
busqueda:
  - Tamaño y subplots
  - Crear dos vistas complementarias
plantilla: curso
---

## Explicación

`plt.figure(figsize=...)` configura una figura; `plt.subplots()` crea figura y uno o más Axes.

## Ejemplo [1] · Crear dos vistas complementarias

```python probar
fig, axs = plt.subplots(1, 2, figsize=(9, 4))
sns.countplot(data=ventas, x="canal", ax=axs[0], color="steelblue")
sns.boxplot(data=ventas, x="canal", y="ingresos", ax=axs[1])
fig.tight_layout()
```

Cada función recibe su propio Axes.

### Resultado

Dos gráficos en una misma figura.

## Para recordar

En funciones figure-level el tamaño se configura con `height` y `aspect`.

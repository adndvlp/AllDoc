---
titulo: Personalización con Matplotlib
orden: 10
busqueda:
  - Personalización con Matplotlib
  - Titular un gráfico
plantilla: curso
---

## Explicación

Seaborn devuelve objetos que se pueden ajustar con Matplotlib para controlar títulos, etiquetas, escalas y detalles.

## Ejemplo [1] · Titular un gráfico

```python probar
ax = sns.countplot(data=ventas, x="canal", color="steelblue")
ax.set_title("Registros por canal")
```

Se modifica el Axes devuelto.

### Resultado

Gráfico con título Registros por canal.

## Para recordar

Usa métodos del Axes para gráficos axes-level y del grid para figure-level.

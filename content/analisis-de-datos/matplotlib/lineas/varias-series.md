---
titulo: Varias series
orden: 20
busqueda:
  - dos líneas
  - comparar series
  - varias curvas
plantilla: curso
---

## Explicación

Cada llamada a `plot()` añade una serie al mismo `Axes`.

## Ejemplo [1] · Comparar ventas y meta

```python probar
fig, ax = plt.subplots()
ax.plot(meses, ventas, label='Ventas')
ax.plot(meses, metas, label='Meta')
ax.legend()
```

`label` identifica cada serie en la leyenda.

### Resultado

Dos líneas, una de ventas y otra de metas.

## Para recordar

Cada serie tiene sus propios valores y puede tener una etiqueta.

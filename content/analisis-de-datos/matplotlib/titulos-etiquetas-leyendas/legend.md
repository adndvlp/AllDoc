---
titulo: legend, label y loc
orden: 40
busqueda:
  - legend
  - label
  - loc
  - leyenda
plantilla: curso
---

## Explicación

`label` identifica un elemento y `legend()` muestra las etiquetas. `loc` determina la ubicación de la leyenda.

## Ejemplo [1] · Distinguir ventas de metas

```python probar
fig, ax = plt.subplots()
ax.plot(meses, ventas, label='Real')
ax.plot(meses, metas, label='Meta')
ax.legend(loc='upper left')
```

La leyenda usa los elementos etiquetados.

### Resultado

Dos entradas en la esquina superior izquierda.

## Para recordar

Declara las etiquetas antes de llamar a `legend()`.

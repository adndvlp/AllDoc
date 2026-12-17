---
titulo: cmap, center, vmin y vmax
orden: 40
busqueda:
  - cmap, center, vmin y vmax
  - Usar colores comparables
plantilla: curso
---

## Explicación

`cmap` elige la escala de color; `center` fija un punto central y `vmin` y `vmax` fijan los extremos.

## Ejemplo [1] · Usar colores comparables

```python probar
sns.heatmap(matriz, cmap="crest", vmin=0, vmax=700)
```

Todas las celdas se colorean dentro de la misma escala.

### Resultado

Barra de color desde 0 hasta 700.

## Para recordar

Para correlación conviene usar límites -1 y 1.

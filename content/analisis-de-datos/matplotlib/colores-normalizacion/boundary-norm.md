---
titulo: BoundaryNorm
orden: 40
busqueda:
  - BoundaryNorm
  - clases
  - intervalos
  - colores
plantilla: curso
---

## Explicación

`BoundaryNorm` asigna valores a intervalos discretos delimitados por bordes.

## Ejemplo [1] · Clasificar ventas por umbrales

```python probar
fig, ax = plt.subplots()
cmap = colors.ListedColormap(['#4575b4','#ffffbf','#d73027'])
norm = colors.BoundaryNorm([0,50,75,101], cmap.N)
im = ax.imshow(matriz,cmap=cmap,norm=norm)
fig.colorbar(im, ax=ax)
```

Los intervalos son [0,50), [50,75) y [75,101).

### Resultado

Tres colores discretos para los niveles de ventas.

## Para recordar

Define límites y cantidad de colores compatibles.

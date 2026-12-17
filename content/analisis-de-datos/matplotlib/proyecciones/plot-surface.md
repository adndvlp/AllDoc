---
titulo: plot_surface
orden: 20
busqueda:
  - plot_surface
  - mplot3d
  - superficie
plantilla: curso
---

## Explicación

`plot_surface()` dibuja una superficie a partir de matrices X, Y y Z compatibles en un Axes 3D.

## Ejemplo [1] · Representar una superficie de intensidad

```python probar
fig, ax = plt.subplots(subplot_kw={'projection':'3d'})
ax.plot_surface(X,Y,Z,cmap='viridis')
```

Z representa la altura para cada posición de X e Y.

### Resultado

Superficie con forma de cuenco.

## Para recordar

Las tres matrices deben tener dimensiones compatibles.

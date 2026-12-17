---
titulo: ListedColormap y LinearSegmentedColormap
orden: 30
busqueda:
  - ListedColormap
  - LinearSegmentedColormap
  - paleta
plantilla: curso
---

## Explicación

`ListedColormap` crea una lista de colores; `LinearSegmentedColormap.from_list()` interpola una secuencia de colores.

## Ejemplo [1] · Mostrar tres clases de riesgo

```python probar
fig, ax = plt.subplots()
cmap = colors.ListedColormap(['#2166ac','#f7f7f7','#b2182b'])
ax.imshow([[0,1,2]], cmap=cmap, vmin=0,vmax=2)
```

Los códigos 0, 1 y 2 reciben colores distintos.

### Resultado

Tres celdas azul, clara y roja.

## Ejemplo [2] · Crear un gradiente personalizado

```python probar
fig, ax = plt.subplots()
cmap = colors.LinearSegmentedColormap.from_list('ventas',['white','navy'])
im = ax.imshow(matriz,cmap=cmap)
fig.colorbar(im, ax=ax)
```

La intensidad pasa gradualmente de blanco a azul oscuro.

### Resultado

Mapa de calor con gradiente personalizado.

## Para recordar

Usa una lista discreta para clases y un gradiente para magnitudes continuas.

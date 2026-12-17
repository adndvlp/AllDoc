---
titulo: pcolormesh
orden: 30
busqueda:
  - pcolormesh
  - rejilla
  - celdas
plantilla: curso
---

## Explicación

`pcolormesh()` colorea celdas de una cuadrícula, que puede tener bordes no uniformes.

## Ejemplo [1] · Representar intervalos desiguales

```python probar
fig, ax = plt.subplots()
p = ax.pcolormesh([0, 1, 3, 6], [0, 1, 2, 3], matriz, shading='flat')
fig.colorbar(p, ax=ax)
```

Las tres columnas tienen anchuras 1, 2 y 3.

### Resultado

Nueve celdas con anchuras distintas.

## Para recordar

Con `shading='flat'` los bordes tienen una posición más que las celdas.

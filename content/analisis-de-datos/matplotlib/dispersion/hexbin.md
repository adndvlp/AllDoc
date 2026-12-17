---
titulo: hexbin
orden: 40
busqueda:
  - hexbin
  - densidad
  - muchos puntos
plantilla: curso
---

## Explicación

`hexbin()` agrupa observaciones en celdas hexagonales y colorea su frecuencia u otra medida agregada.

## Ejemplo [1] · Mostrar densidad de observaciones

```python probar
fig, ax = plt.subplots()
h = ax.hexbin(publicidad, ventas, gridsize=4, mincnt=1)
fig.colorbar(h, ax=ax)
```

El color expresa cuántas observaciones caen en cada hexágono.

### Resultado

Hexágonos ocupados por los seis pares de datos.

## Para recordar

Usa `mincnt=1` para ocultar celdas vacías en conteos.

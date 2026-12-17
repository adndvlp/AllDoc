---
titulo: colorbar
orden: 40
busqueda:
  - colorbar
  - leyenda de colores
  - escala
plantilla: curso
---

## Explicación

`colorbar()` muestra la correspondencia entre valores y colores de un objeto mapeado.

## Ejemplo [1] · Etiquetar la escala de ventas

```python probar
fig, ax = plt.subplots()
im = ax.imshow(matriz, vmin=0, vmax=100)
fig.colorbar(im, ax=ax, label='Ventas')
```

`vmin` y `vmax` fijan los límites de la escala.

### Resultado

Una barra de color etiquetada Ventas entre 0 y 100.

## Para recordar

Pasa el objeto devuelto por la gráfica para que la escala sea coherente.

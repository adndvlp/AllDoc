---
titulo: Mapas de calor e imágenes
orden: 10
busqueda:
  - heatmap
  - matriz
  - imshow
  - colorbar
plantilla: curso
---

## Explicación

Un mapa de calor asigna colores a una matriz numérica. Permite comparar magnitudes en dos dimensiones.

## Ejemplo [1] · Comparar ventas por región y mes

```python probar
fig, ax = plt.subplots()
im = ax.imshow(matriz, cmap='viridis')
ax.set_xticks(range(3), meses[:3])
ax.set_yticks(range(3), regiones)
fig.colorbar(im, ax=ax)
```

Cada celda representa ventas de una región en un mes.

### Resultado

Una matriz 3 × 3 y una barra de color.

## Para recordar

Etiqueta filas, columnas y escala de color.

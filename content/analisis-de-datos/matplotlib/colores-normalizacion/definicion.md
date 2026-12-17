---
titulo: Colores y normalización
orden: 10
busqueda:
  - cmap
  - colormap
  - normalize
  - mapa de colores
plantilla: curso
---

## Explicación

Un `cmap` transforma valores normalizados en colores. Una normalización define cómo los datos se convierten a la escala del mapa.

## Ejemplo [1] · Colorear ventas con una escala común

```python probar
fig, ax = plt.subplots()
im = ax.imshow(matriz, cmap='viridis', vmin=0, vmax=100)
fig.colorbar(im, ax=ax)
```

Los límites determinan qué color corresponde a cada valor.

### Resultado

Mapa de calor con una escala de 0 a 100.

## Para recordar

Usa el mismo mapa y los mismos límites para comparar magnitudes entre paneles.

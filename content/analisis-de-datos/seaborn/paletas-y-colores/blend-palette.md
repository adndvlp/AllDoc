---
titulo: blend_palette
orden: 80
busqueda:
  - blend_palette
  - Crear un gradiente propio
plantilla: curso
---

## Explicación

`blend_palette` interpola colores de una lista para generar una paleta o mapa de color.

## Ejemplo [1] · Crear un gradiente propio

```python probar
sns.heatmap(matriz, cmap=sns.blend_palette(["white", "#2975A8"], as_cmap=True), annot=True, fmt=".0f")
```

El color varía del blanco al azul.

### Resultado

Mapa de calor con gradiente personalizado.

## Para recordar

Usa una transición que preserve la interpretación de magnitudes.

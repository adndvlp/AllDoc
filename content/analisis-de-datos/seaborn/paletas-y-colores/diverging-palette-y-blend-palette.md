---
titulo: diverging_palette y blend_palette
orden: 60
busqueda:
  - diverging_palette y blend_palette
  - Construir un mapa divergente
plantilla: curso
---

## Explicación

`diverging_palette` construye un gradiente de dos tonos; `blend_palette` interpola una lista de colores.

## Ejemplo [1] · Construir un mapa divergente

```python probar
cmap = sns.diverging_palette(240, 15, as_cmap=True)
sns.heatmap(matriz - 500, cmap=cmap, center=0, annot=True, fmt=".0f")
```

Se separan visualmente desviaciones negativas y positivas.

### Resultado

Matriz de dos familias de color.

## Para recordar

Usa colores con contraste suficiente y una escala coherente.

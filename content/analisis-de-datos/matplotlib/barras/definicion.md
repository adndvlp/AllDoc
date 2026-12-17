---
titulo: Gráficas de barras
orden: 10
busqueda:
  - bar
  - barh
  - barras
  - categorías
plantilla: curso
---

## Explicación

`bar()` compara magnitudes entre categorías mediante barras verticales. `barh()` las representa horizontalmente.

## Ejemplo [1] · Comparar ventas por región

```python probar
fig, ax = plt.subplots()
ax.bar(regiones, ventas_region)
```

Cada categoría tiene una barra.

### Resultado

Norte 240, Centro 180 y Sur 120.

## Para recordar

La longitud de la barra representa su valor; usa una base cero para comparar magnitudes.

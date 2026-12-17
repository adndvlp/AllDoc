---
titulo: Mapas de calor y correlación
orden: 10
busqueda:
  - Mapas de calor y correlación
  - Mostrar ingresos por región y canal
plantilla: curso
---

## Explicación

Un mapa de calor representa una matriz de valores mediante colores.

## Ejemplo [1] · Mostrar ingresos por región y canal

```python probar
sns.heatmap(matriz, annot=True, fmt=".0f", cmap="Blues")
```

El color representa el total de cada combinación.

### Resultado

Cuatro celdas etiquetadas: 520, 440, 600 y 520.

## Para recordar

La matriz puede contener correlaciones, totales o cualquier medida comparable.

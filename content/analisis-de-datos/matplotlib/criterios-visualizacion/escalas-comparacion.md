---
titulo: Escalas y comparaciones honestas
orden: 40
busqueda:
  - eje truncado
  - escala engañosa
  - base cero
  - comparación
plantilla: curso
---

## Explicación

Los límites, unidades, proporciones y escalas influyen en la percepción de diferencias.

## Ejemplo [1] · Comparar indicadores con base común

```python probar
fig, ax = plt.subplots()
ax.bar(['A','B'],[95,100])
ax.set_ylim(0,110)
ax.bar_label(ax.containers[0])
```

La diferencia de cinco unidades mantiene su proporción visual.

### Resultado

Barras de alturas 95 y 100, con diferencia pequeña.

## Para recordar

En barras de magnitudes usa base cero; en líneas un rango acotado puede ser útil si se identifica claramente.

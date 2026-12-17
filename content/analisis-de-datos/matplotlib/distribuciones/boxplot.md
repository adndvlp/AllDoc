---
titulo: boxplot
orden: 40
busqueda:
  - boxplot
  - caja
  - IQR
  - cuartiles
  - outliers
plantilla: curso
---

## Explicación

`boxplot()` resume mediana, cuartiles y valores potencialmente atípicos.

## Ejemplo [1] · Detectar importes extremos

```python probar
fig, ax = plt.subplots()
ax.boxplot([10, 12, 13, 14, 15, 16, 80])
```

El 80 queda fuera de los bigotes con la regla predeterminada.

### Resultado

Una caja con mediana 14 y un punto atípico en 80.

## Para recordar

Por defecto los bigotes llegan a observaciones dentro de 1.5 IQR desde los cuartiles.

---
titulo: Estadísticas por intervalos
orden: 50
busqueda:
  - binned_statistic
  - bins
  - mean
  - count
plantilla: curso
---

## Explicación

Agrupa una variable numérica en intervalos y calcula una estadística de otra variable.

## Ejemplo [1] · Obtener importe medio por rango

```python probar
r = stats.binned_statistic(ventas, ventas, statistic='mean', bins=[0, 150, 300])
print(r.statistic)
```

Se calcula la media dentro de cada rango.

### Resultado

```text
[120. 220.]
```

## Para recordar

Los intervalos definen los grupos.

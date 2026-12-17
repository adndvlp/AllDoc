---
titulo: Percentiles
orden: 20
busqueda:
  - scoreatpercentile
  - quantile
  - p25
  - p75
plantilla: curso
---

## Explicación

Un percentil devuelve el valor en una posición porcentual de la distribución ordenada.

## Ejemplo [1] · Calcular cuartiles

```python probar
print(stats.scoreatpercentile(ventas, 25))
print(stats.scoreatpercentile(ventas, 75))
```

Se usa interpolación por defecto; NumPy ofrece np.percentile como alternativa.

### Resultado

```text
120.0
140.0
```

## Para recordar

Percentil 50 = mediana.

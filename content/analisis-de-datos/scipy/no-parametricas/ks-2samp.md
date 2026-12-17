---
titulo: Kolmogorov-Smirnov de dos muestras
orden: 60
busqueda:
  - ks_2samp
  - distribuciones
plantilla: curso
---

## Explicación

Compara la mayor distancia entre las CDF empíricas de dos muestras independientes continuas.

## Ejemplo [1] · Comparar distribución de dos canales

```python probar
r = stats.ks_2samp(canal_a, canal_b)
print(round(r.statistic, 4), round(r.pvalue, 4))
```

Con datos discretos o muchos empates, la calibración habitual puede no ser adecuada.

### Resultado

```text
0.375 0.6601
```

## Para recordar

Puede detectar cambios de forma, localización o dispersión.

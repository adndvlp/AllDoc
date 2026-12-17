---
titulo: Kolmogorov-Smirnov de una muestra
orden: 50
busqueda:
  - kstest
  - ks
  - normal
  - cdf
plantilla: curso
---

## Explicación

Compara la CDF empírica con una distribución continua completamente especificada.

## Ejemplo [1] · Contrastar modelo normal predefinido

```python probar
r = stats.kstest(canal_a, stats.norm(loc=115, scale=15).cdf)
print(round(r.statistic, 4), round(r.pvalue, 4))
```

Los parámetros 115 y 15 se tratan como fijados de antemano.

### Resultado

```text
0.1306 0.9957
```

## Para recordar

No uses parámetros estimados de los mismos datos como si fueran conocidos.

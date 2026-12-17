---
titulo: Chi-cuadrado de bondad de ajuste
orden: 30
busqueda:
  - chisquare
  - goodness
  - of
  - fit
plantilla: curso
---

## Explicación

Compara frecuencias observadas con frecuencias esperadas de un modelo.

## Ejemplo [1] · Contrastar reparto uniforme de solicitudes

```python probar
r = stats.chisquare([30, 45, 25], f_exp=[100/3]*3)
print(round(r.statistic, 4), round(r.pvalue, 4))
```

H0 supone la misma probabilidad para las tres categorías.

### Resultado

```text
6.5 0.0388
```

## Para recordar

Los totales observado y esperado deben coincidir por defecto.

---
titulo: Prueba binomial
orden: 50
busqueda:
  - binomtest
  - k
  - n
  - p
  - conversion
plantilla: curso
---

## Explicación

Contrasta la probabilidad de éxito de una muestra frente a una proporción objetivo.

## Ejemplo [1] · Comparar 60 conversiones de 200 con objetivo de 20%

```python probar
r = stats.binomtest(60, n=200, p=0.2, alternative='greater')
print(round(r.statistic, 3), round(r.pvalue, 5))
```

statistic contiene la proporción observada; pvalue evalúa H0.

### Resultado

```text
0.3 0.0005
```

## Para recordar

k éxitos de n ensayos independientes.

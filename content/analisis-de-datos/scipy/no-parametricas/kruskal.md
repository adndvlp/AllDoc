---
titulo: Kruskal-Wallis
orden: 40
busqueda:
  - kruskal
  - anova
  - no
  - parametrica
plantilla: curso
---

## Explicación

Compara rangos de dos o más grupos independientes.

## Ejemplo [1] · Comparar tres canales

```python probar
r = stats.kruskal(canal_a, canal_b, canal_c)
print(round(r.statistic, 4), round(r.pvalue, 4))
```

Contrasta distribuciones; la interpretación como medianas exige formas similares.

### Resultado

```text
9.9315 0.007
```

## Para recordar

Un rechazo no identifica los grupos concretos.

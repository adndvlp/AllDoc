---
titulo: t de Welch
orden: 40
busqueda:
  - ttest_ind
  - equal_var
  - "False"
  - welch
plantilla: curso
---

## Explicación

Compara medias independientes sin asumir varianzas iguales.

## Ejemplo [1] · Comparar canal B contra A

```python probar
r = stats.ttest_ind(canal_b, canal_a, equal_var=False)
print(round(r.statistic, 4), round(r.pvalue, 4))
```

El signo positivo corresponde a una media mayor en B.

### Resultado

```text
2.1309 0.0521
```

## Para recordar

Welch suele ser una opción razonable para grupos independientes.

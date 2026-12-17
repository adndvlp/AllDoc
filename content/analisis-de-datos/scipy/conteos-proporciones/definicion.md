---
titulo: Pruebas para conteos y proporciones
orden: 10
busqueda:
  - chi2_contingency
  - chisquare
  - fisher_exact
  - binomtest
plantilla: curso
---

## Explicación

Estas pruebas evalúan frecuencias observadas, asociaciones entre categorías o proporciones frente a una hipótesis.

## Ejemplo [1] · Evaluar asociación entre grupo y conversión

```python probar
r = stats.chi2_contingency(conversiones)
print(round(r.statistic, 4), round(r.pvalue, 4))
```

H0 es independencia entre grupo y conversión.

### Resultado

```text
4.8133 0.0282
```

## Para recordar

Usa conteos, no porcentajes como entrada de tablas de contingencia.

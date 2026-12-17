---
titulo: Tablas de contingencia y medidas de asociación
orden: 10
busqueda:
  - crosstab
  - expected_freq
  - relative_risk
  - odds_ratio
  - cramér
plantilla: curso
---

## Explicación

Las tablas de contingencia cuentan combinaciones de categorías y permiten calcular asociación o comparar riesgos entre grupos.

## Ejemplo [1] · Obtener frecuencias esperadas

```python probar
print(stats.contingency.expected_freq(conversiones))
```

Los esperados se calculan con marginales suponiendo independencia.

### Resultado

```text
[[ 50. 150.]
 [ 50. 150.]]
```

## Para recordar

Distingue conteos, riesgos y odds.

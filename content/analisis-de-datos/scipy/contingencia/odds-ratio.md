---
titulo: Odds ratio
orden: 50
busqueda:
  - odds_ratio
  - OR
  - conditional
  - sample
plantilla: curso
---

## Explicación

Compara odds de éxito entre grupos; odds es p/(1-p).

## Ejemplo [1] · Calcular odds ratio B frente a A

```python probar
r = stats.contingency.odds_ratio(conversiones[::-1], kind='sample')
print(round(r.statistic, 4))
```

Se pone B en la primera fila para obtener B/A.

### Resultado

```text
1.7143
```

## Para recordar

Odds ratio no es riesgo relativo.

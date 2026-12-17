---
titulo: Mann-Whitney U
orden: 20
busqueda:
  - mannwhitneyu
  - u
  - test
plantilla: curso
---

## Explicación

Compara rangos de dos muestras independientes.

## Ejemplo [1] · Evaluar si B tiende a valores mayores

```python probar
r = stats.mannwhitneyu(canal_b, canal_a, alternative='greater')
print(round(r.statistic, 3), round(r.pvalue, 4))
```

La alternativa se formula para B frente a A.

### Resultado

```text
49.5 0.0368
```

## Para recordar

Una interpretación como desplazamiento requiere distribuciones de forma similar.

---
titulo: Permutaciones
orden: 30
busqueda:
  - permutation_test
  - independent
  - samples
  - pairings
plantilla: curso
---

## Explicación

Reasigna observaciones según una hipótesis de intercambiabilidad para construir una distribución nula.

## Ejemplo [1] · Contrastar diferencia de medias de canales

```python probar
def diferencia(a, b):
    return np.mean(b)-np.mean(a)
r = stats.permutation_test((canal_a, canal_b), diferencia, permutation_type='independent', n_resamples=1999, rng=np.random.default_rng(42))
print(round(r.statistic, 3), round(r.pvalue, 4))
```

Se permutan etiquetas de los grupos independientes.

### Resultado

```text
15.125 0.048
```

## Para recordar

Para datos emparejados elige una permutación apropiada.

---
titulo: Monte Carlo
orden: 40
busqueda:
  - monte_carlo_test
  - rvs
  - simulacion
plantilla: curso
---

## Explicación

Simula muestras bajo un modelo nulo y compara la estadística observada con las simuladas.

## Ejemplo [1] · Contrastar media con modelo normal conocido

```python probar
rng = np.random.default_rng(42)
def rvs(size):
    return rng.normal(100, 20, size=size)
r = stats.monte_carlo_test(canal_a, rvs, np.mean, alternative='greater', n_resamples=1999)
print(round(r.statistic, 3), round(r.pvalue, 4))
```

El modelo nulo fija media 100 y desviación 20.

### Resultado

```text
117.25 0.0075
```

## Para recordar

La calidad de la prueba depende del modelo nulo.

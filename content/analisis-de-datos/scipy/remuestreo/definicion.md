---
titulo: Remuestreo y simulación
orden: 10
busqueda:
  - bootstrap
  - permutation_test
  - monte_carlo_test
plantilla: curso
---

## Explicación

El remuestreo aproxima incertidumbre o distribuciones de referencia mediante muestras repetidas. El método debe respetar la estructura de los datos.

## Ejemplo [1] · Estimar incertidumbre de una media con bootstrap

```python probar
r = stats.bootstrap((ventas,), np.mean, n_resamples=2000, method="percentile", rng=np.random.default_rng(42))
print(round(r.confidence_interval.low, 2), round(r.confidence_interval.high, 2))
```

Se generan muestras con reemplazo del mismo tamaño.

### Resultado

```text
112.0 180.0
```

## Para recordar

Bootstrap remuestrea observaciones; permutación reorganiza etiquetas bajo H0.

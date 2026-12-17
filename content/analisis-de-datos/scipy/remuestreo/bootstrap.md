---
titulo: Bootstrap
orden: 20
busqueda:
  - bootstrap
  - n_resamples
  - BCa
  - percentile
plantilla: curso
---

## Explicación

Remuestrea con reemplazo para aproximar la distribución de una estadística.

## Ejemplo [1] · Estimar IC de la mediana

```python probar
r = stats.bootstrap((ventas,), np.median, n_resamples=3000, method='percentile', rng=np.random.default_rng(42))
print(round(r.confidence_interval.low, 2), round(r.confidence_interval.high, 2))
```

El intervalo percentil es ilustrativo; muestras pequeñas pueden producir intervalos poco fiables.

### Resultado

```text
100.0 220.0
```

## Para recordar

Las unidades remuestreadas deben corresponder al diseño.

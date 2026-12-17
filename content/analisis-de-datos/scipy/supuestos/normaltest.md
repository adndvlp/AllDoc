---
titulo: D’Agostino-Pearson
orden: 30
busqueda:
  - normaltest
  - skew
  - kurtosis
plantilla: curso
---

## Explicación

Combina información de asimetría y curtosis para contrastar normalidad.

## Ejemplo [1] · Evaluar muestra simulada de importes

```python probar
x = np.random.default_rng(42).normal(100, 20, 100)
r = stats.normaltest(x)
print(round(r.statistic, 4), round(r.pvalue, 4))
```

Se usa una muestra de 100 observaciones.

### Resultado

```text
0.4731 0.7893
```

## Para recordar

Necesita al menos ocho observaciones; muestras pequeñas tienen poca potencia.

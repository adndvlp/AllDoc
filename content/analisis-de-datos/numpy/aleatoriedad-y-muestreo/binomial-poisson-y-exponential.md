---
titulo: binomial, poisson y exponential
orden: 70
busqueda:
  - binomial, poisson y exponential
  - simular conversiones, pedidos y esperas.
plantilla: curso
---

## Explicación

Binomial modela éxitos en ensayos, Poisson conteos de eventos y exponencial tiempos de espera bajo sus hipótesis.

## Ejemplo [1] · Simular conversiones, pedidos y esperas

```python probar
r = np.random.default_rng(42)
print(r.binomial(100, 0.2, size=4))
print(r.poisson(5, size=4))
print(r.exponential(2, size=4).round(2))
```

En exponential, scale es la media, no la tasa; en poisson, lam es la media de eventos.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[23 19 24 22]
[5 7 9 6]
[1.28 0.69 0.64 1.76]
```

## Para recordar

En exponential, scale es la media, no la tasa; en poisson, lam es la media de eventos.

## Nota

La salida corresponde a la semilla y al orden de llamadas del ejemplo en NumPy 2.3.5.

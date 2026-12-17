---
titulo: Potencia y tamaño muestral
orden: 100
busqueda:
  - power
  - sample
  - size
  - potencia
  - estadistica
plantilla: curso
---

## Explicación

La potencia es la probabilidad de rechazar H0 bajo una alternativa especificada. Se estima para tamaños y efectos supuestos.

## Ejemplo [1] · Simular potencia para dos tamaños

```python probar
rng = np.random.default_rng(42)
r = stats.power(lambda x, axis: stats.ttest_1samp(x, 0, axis=axis), lambda size: rng.normal(0.5, 1, size=size), n_observations=[20, 50], significance=0.05, n_resamples=2000)
print(np.round(r.power, 3))
```

El modelo simula un efecto de 0.5 desviaciones estándar; para planear n se comparan tamaños hasta alcanzar la potencia deseada.

### Resultado

```text
[0.569 0.932]
```

## Para recordar

Aumentar n suele aumentar potencia para un efecto fijo.

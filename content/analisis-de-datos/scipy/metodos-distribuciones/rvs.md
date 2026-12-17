---
titulo: RVS
orden: 60
busqueda:
  - rvs
  - simulacion
  - random_state
  - size
plantilla: curso
---

## Explicación

Genera observaciones de una distribución con los parámetros indicados.

## Ejemplo [1] · Simular demanda de cuatro días

```python probar
print(stats.poisson.rvs(mu=3, size=4, random_state=np.random.default_rng(7)))
```

Cada salida es un conteo simulado.

### Resultado

```text
[4 1 4 3]
```

## Para recordar

Fija semilla para reproducir.

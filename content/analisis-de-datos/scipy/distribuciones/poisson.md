---
titulo: Poisson
orden: 40
busqueda:
  - poisson
  - conteos
  - tasa
  - mu
plantilla: curso
---

## Explicación

Modela conteos de eventos con una tasa media mu por intervalo, bajo supuestos de independencia y tasa constante.

## Ejemplo [1] · Probabilidad de cero incidencias

```python probar
print(round(stats.poisson.pmf(0, mu=3), 4))
```

Se supone una media de tres incidencias por periodo.

### Resultado

```text
0.0498
```

## Para recordar

mu representa eventos esperados por intervalo.

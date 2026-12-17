---
titulo: Reproducibilidad y rng
orden: 60
busqueda:
  - seed
  - rng
  - random_state
plantilla: curso
---

## Explicación

Un generador aleatorio con semilla permite repetir simulaciones en un entorno fijo.

## Ejemplo [1] · Repetir una muestra simulada

```python probar
a = stats.norm.rvs(size=4, random_state=np.random.default_rng(42))
b = stats.norm.rvs(size=4, random_state=np.random.default_rng(42))
print(np.array_equal(a, b))
```

Los dos generadores comienzan en el mismo estado.

### Resultado

```text
True
```

## Para recordar

Crea un generador nuevo con la misma semilla para repetir.

## Nota

En APIs recientes de remuestreo se usa rng; muchas distribuciones aún usan random_state.

---
titulo: Aleatoriedad y muestreo
orden: 10
busqueda:
  - Aleatoriedad y muestreo
  - reproducir una simulación
  - qué es y cómo se usa.
plantilla: curso
---

## Explicación

Generator genera números pseudoaleatorios y muestras. default_rng crea un generador moderno con una semilla opcional.

## Ejemplo [1] · Reproducir una simulación

```python probar
r1 = np.random.default_rng(42)
r2 = np.random.default_rng(42)
print(np.array_equal(r1.integers(0, 100, 5), r2.integers(0, 100, 5)))
```

Una semilla permite reproducir la secuencia si se conserva el generador, entorno y orden de llamadas.

### Resultado · Ver resultado en NumPy 2.3.5

```text
True
```

## Para recordar

Una semilla permite reproducir la secuencia si se conserva el generador, entorno y orden de llamadas.

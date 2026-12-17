---
titulo: default_rng y semillas
orden: 20
busqueda:
  - default_rng y semillas
  - reproducir una simulación.
plantilla: curso
---

## Explicación

default_rng inicializa el generador; dos generadores con la misma semilla producen la misma secuencia bajo las mismas condiciones.

## Ejemplo [1] · Reproducir una simulación

```python probar
r1 = np.random.default_rng(42)
r2 = np.random.default_rng(42)
print(np.array_equal(r1.integers(0, 100, 5), r2.integers(0, 100, 5)))
```

No reinicies la semilla en cada iteración si quieres muestras diferentes.

### Resultado · Ver resultado en NumPy 2.3.5

```text
True
```

## Para recordar

No reinicies la semilla en cada iteración si quieres muestras diferentes.

## Nota

La salida corresponde a la semilla y al orden de llamadas del ejemplo en NumPy 2.3.5.

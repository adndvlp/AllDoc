---
titulo: Rendimiento y validación
orden: 10
busqueda:
  - Rendimiento y validación
  - comparar una operación python y numpy
  - qué es y cómo se usa.
plantilla: curso
---

## Explicación

La eficiencia de NumPy depende de vectorización, formas, tipos y copias. Antes de optimizar, verifica que las operaciones produzcan resultados equivalentes.

## Ejemplo [1] · Comparar una operación Python y NumPy

```python probar
from timeit import timeit
a = np.arange(1000)
t1 = timeit(lambda: [int(x) * 2 for x in a], number=100)
t2 = timeit(lambda: a * 2, number=100)
print(np.array_equal([int(x) * 2 for x in a], a * 2))
print(t1 >= 0 and t2 >= 0)
```

No afirmes que una operación es más rápida sin medir en tu contexto.

### Resultado · Ver resultado en NumPy 2.3.5

```text
True
True
```

## Para recordar

No afirmes que una operación es más rápida sin medir en tu contexto.

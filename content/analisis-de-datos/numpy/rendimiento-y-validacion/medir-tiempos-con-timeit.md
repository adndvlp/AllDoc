---
titulo: Medir tiempos con timeit
orden: 20
busqueda:
  - Medir tiempos con timeit
  - comparar una operación python y numpy.
plantilla: curso
---

## Explicación

timeit repite una operación y permite comparar tiempos bajo el mismo entorno. Los tiempos dependen del equipo y la carga.

## Ejemplo [1] · Comparar una operación Python y NumPy

```python probar
from timeit import timeit
a = np.arange(1000)
t1 = timeit(lambda: [int(x) * 2 for x in a], number=100)
t2 = timeit(lambda: a * 2, number=100)
print(np.array_equal([int(x) * 2 for x in a], a * 2))
print(t1 >= 0 and t2 >= 0)
```

Compara operaciones equivalentes; no uses un solo tiempo como conclusión general.

### Resultado · Ver resultado en NumPy 2.3.5

```text
True
True
```

## Para recordar

Compara operaciones equivalentes; no uses un solo tiempo como conclusión general.

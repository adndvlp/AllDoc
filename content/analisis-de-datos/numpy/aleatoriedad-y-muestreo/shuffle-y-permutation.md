---
titulo: shuffle y permutation
orden: 60
busqueda:
  - shuffle y permutation
  - reordenar observaciones de forma reproducible.
plantilla: curso
---

## Explicación

shuffle modifica la colección in-place; permutation devuelve una versión permutada.

## Ejemplo [1] · Reordenar observaciones de forma reproducible

```python probar
r = np.random.default_rng(42)
a = importes.copy()
r.shuffle(a)
print(a)
print(r.permutation(importes))
```

Si tienes columnas relacionadas, permuta los índices y aplícalos a todas.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[400 150 200 300 250 100]
[150 300 100 250 400 200]
```

## Para recordar

Si tienes columnas relacionadas, permuta los índices y aplícalos a todas.

## Nota

La salida corresponde a la semilla y al orden de llamadas del ejemplo en NumPy 2.3.5.

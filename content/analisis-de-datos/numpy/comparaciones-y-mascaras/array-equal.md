---
titulo: array_equal
orden: 80
busqueda:
  - array_equal
  - validar que dos reportes coincidan.
plantilla: curso
---

## Explicación

Comprueba igualdad de forma y elementos entre arrays, con opción equal_nan.

## Ejemplo [1] · Validar que dos reportes coincidan

```python probar
print(np.array_equal([1, 2], [1, 2]))
print(np.array_equal([1, 2], [[1, 2]]))
```

No confundir con ==, que devuelve una máscara y permite broadcasting.

### Resultado · Ver resultado en NumPy 2.3.5

```text
True
False
```

## Para recordar

No confundir con ==, que devuelve una máscara y permite broadcasting.

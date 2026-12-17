---
titulo: SVD y QR
orden: 100
busqueda:
  - SVD y QR
  - verificar reconstrucciones matriciales.
plantilla: curso
---

## Explicación

svd descompone A en U, valores singulares y Vh; qr en Q ortogonal y R triangular.

## Ejemplo [1] · Verificar reconstrucciones matriciales

```python probar
a = np.array([[1.0, 2.0], [3.0, 4.0], [5.0, 6.0]])
u, s, vh = np.linalg.svd(a, full_matrices=False)
q, r = np.linalg.qr(a)
print(s.round(3))
print(np.allclose(u * s @ vh, a), np.allclose(q @ r, a))
```

Las descomposiciones se usan en reducción de dimensión y resolución numérica.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[9.526 0.514]
True True
```

## Para recordar

Las descomposiciones se usan en reducción de dimensión y resolución numérica.

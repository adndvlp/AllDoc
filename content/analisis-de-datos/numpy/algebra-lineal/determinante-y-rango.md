---
titulo: Determinante y rango
orden: 80
busqueda:
  - Determinante y rango
  - detectar dependencia lineal.
plantilla: curso
---

## Explicación

det calcula el determinante de una matriz cuadrada; matrix_rank estima su rango numérico.

## Ejemplo [1] · Detectar dependencia lineal

```python probar
a = np.array([[1, 2], [2, 4]])
print(np.linalg.det(a).round(4), np.linalg.matrix_rank(a))
```

Un determinante cercano a cero no basta para diagnosticar estabilidad; usa también rango o condición.

### Resultado · Ver resultado en NumPy 2.3.5

```text
0.0 1
```

## Para recordar

Un determinante cercano a cero no basta para diagnosticar estabilidad; usa también rango o condición.

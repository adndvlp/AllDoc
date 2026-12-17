---
titulo: Álgebra lineal
orden: 10
busqueda:
  - Álgebra lineal
  - calcular ingresos por sucursal a partir de cantidades por producto
  - qué es y cómo se usa.
plantilla: curso
---

## Explicación

Las operaciones matriciales combinan filas y columnas mediante productos y transformaciones lineales. np.linalg agrupa operaciones para resolver sistemas y descomponer matrices.

## Ejemplo [1] · Calcular ingresos por sucursal a partir de cantidades por producto

```python probar
q = np.array([[2, 3], [4, 1]])
p = np.array([10, 20])
print(q @ p)
print(np.matmul(q, p))
print(np.dot(q, p))
```

Distingue multiplicación elemento a elemento de producto matricial.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[80 60]
[80 60]
[80 60]
```

## Para recordar

Distingue multiplicación elemento a elemento de producto matricial.

---
titulo: dot, matmul y @
orden: 20
busqueda:
  - dot, matmul y @
  - calcular ingresos por sucursal a partir de cantidades por producto.
plantilla: curso
---

## Explicación

Para matrices 2D, dot y matmul calculan el producto matricial; @ usa matmul. Para vectores 1D dot da el producto interno.

## Ejemplo [1] · Calcular ingresos por sucursal a partir de cantidades por producto

```python probar
q = np.array([[2, 3], [4, 1]])
p = np.array([10, 20])
print(q @ p)
print(np.matmul(q, p))
print(np.dot(q, p))
```

Para dimensiones superiores dot y matmul tienen reglas distintas.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[80 60]
[80 60]
[80 60]
```

## Para recordar

Para dimensiones superiores dot y matmul tienen reglas distintas.

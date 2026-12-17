---
titulo: solve e inv
orden: 70
busqueda:
  - solve e inv
  - resolver cantidades de dos productos.
plantilla: curso
---

## Explicación

solve obtiene x de Ax=b para una matriz cuadrada no singular; inv calcula la inversa.

## Ejemplo [1] · Resolver cantidades de dos productos

```python probar
a = np.array([[2, 1], [1, 1]])
b = np.array([70, 45])
print(np.linalg.solve(a, b))
print(np.linalg.inv(a).round(2))
```

Para resolver un sistema usa solve en vez de calcular explícitamente la inversa.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[25. 20.]
[[ 1. -1.]
 [-1.  2.]]
```

## Para recordar

Para resolver un sistema usa solve en vez de calcular explícitamente la inversa.

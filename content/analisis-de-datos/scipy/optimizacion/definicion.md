---
titulo: Optimización numérica
orden: 10
busqueda:
  - optimize
  - minimize
  - linprog
  - root
  - curve_fit
  - least_squares
plantilla: curso
---

## Explicación

Busca valores que minimizan una función objetivo o satisfacen restricciones. Para maximizar puede minimizarse el negativo de la función.

## Ejemplo [1] · Minimizar un costo cuadrático

```python probar
from scipy.optimize import minimize
r = minimize(lambda x: (x[0]-4)**2+10, x0=[0])
print(r.success, np.round(r.x, 3), round(r.fun, 3))
```

El costo mínimo ocurre cerca de x=4.

### Resultado

```text
True [4.] 10.0
```

## Para recordar

Define objetivo, variables, restricciones y verifica el resultado.

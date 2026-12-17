---
titulo: Polinomios
orden: 10
busqueda:
  - Polinomios
  - evaluar una función de costo lineal
  - qué es y cómo se usa.
plantilla: curso
---

## Explicación

numpy.polynomial representa polinomios y permite evaluarlos o ajustarlos a observaciones.

## Ejemplo [1] · Evaluar una función de costo lineal

```python probar
from numpy.polynomial import Polynomial
p = Polynomial([100, 20])
print(p(np.array([0, 2, 5])))
```

Polynomial ordena coeficientes de menor a mayor grado; polyfit clásico usa el orden inverso.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[100. 140. 200.]
```

## Para recordar

Polynomial ordena coeficientes de menor a mayor grado; polyfit clásico usa el orden inverso.

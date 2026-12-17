---
titulo: Polynomial y evaluación
orden: 20
busqueda:
  - Polynomial y evaluación
  - evaluar una función de costo lineal.
plantilla: curso
---

## Explicación

Polynomial crea un polinomio con coeficientes constantes, lineales y de grados superiores.

## Ejemplo [1] · Evaluar una función de costo lineal

```python probar
from numpy.polynomial import Polynomial
p = Polynomial([100, 20])
print(p(np.array([0, 2, 5])))
```

Llamar al objeto evalúa el polinomio en los puntos indicados.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[100. 140. 200.]
```

## Para recordar

Llamar al objeto evalúa el polinomio en los puntos indicados.

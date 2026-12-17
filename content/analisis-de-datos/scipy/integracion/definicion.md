---
titulo: Integración y ecuaciones diferenciales
orden: 10
busqueda:
  - integrate
  - quad
  - trapezoid
  - solve_ivp
plantilla: curso
---

## Explicación

Aproxima áreas bajo curvas y soluciones de modelos dinámicos continuos.

## Ejemplo [1] · Integrar una tasa de ingresos

```python probar
from scipy.integrate import quad
r, error = quad(lambda t: 2*t, 0, 3)
print(round(r, 3))
```

El ingreso acumulado es el área bajo la tasa instantánea.

### Resultado

```text
9.0
```

## Para recordar

Distingue integrar una función de integrar datos muestreados.

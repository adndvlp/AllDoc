---
titulo: solve_ivp
orden: 40
busqueda:
  - solve_ivp
  - ODE
  - crecimiento
plantilla: curso
---

## Explicación

Resuelve un problema de valor inicial para una ecuación diferencial ordinaria.

## Ejemplo [1] · Simular crecimiento continuo del 10%

```python probar
from scipy.integrate import solve_ivp
r = solve_ivp(lambda t,y: 0.1*y, (0,2), [100], t_eval=[0,1,2], rtol=1e-9, atol=1e-9)
print(np.round(r.y[0], 2))
```

El modelo aproxima 100*exp(0.1*t).

### Resultado

```text
[100.   110.52 122.14]
```

## Para recordar

Define derivada, tiempo e inicial.

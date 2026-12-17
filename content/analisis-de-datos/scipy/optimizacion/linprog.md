---
titulo: linprog
orden: 30
busqueda:
  - linprog
  - programación
  - lineal
  - presupuesto
plantilla: curso
---

## Explicación

Resuelve optimización lineal con restricciones lineales y límites.

## Ejemplo [1] · Asignar recursos para maximizar beneficio

```python probar
from scipy.optimize import linprog
r = linprog([-3,-2], A_ub=[[1,1],[2,1]], b_ub=[4,6], bounds=[(0,None),(0,None)], method='highs')
print(r.success, np.round(r.x, 3), round(-r.fun, 3))
```

Las variables son continuas; no obliga a cantidades enteras.

### Resultado

```text
True [2. 2.] 10.0
```

## Para recordar

Maximizar beneficio = minimizar su negativo.

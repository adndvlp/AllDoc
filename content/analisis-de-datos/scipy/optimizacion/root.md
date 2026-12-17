---
titulo: root
orden: 40
busqueda:
  - root
  - ecuaciones
  - punto
  - equilibrio
plantilla: curso
---

## Explicación

Busca raíces de una función o sistema, es decir, puntos donde su valor es cero.

## Ejemplo [1] · Encontrar punto de equilibrio

```python probar
from scipy.optimize import root
r = root(lambda x: 30*x-120, x0=[1])
print(r.success, np.round(r.x, 3))
```

El beneficio 30x-120 se hace cero con cuatro unidades.

### Resultado

```text
True [4.]
```

## Para recordar

Comprueba que el residuo sea cercano a cero.

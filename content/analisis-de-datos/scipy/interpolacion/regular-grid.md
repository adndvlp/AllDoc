---
titulo: RegularGridInterpolator
orden: 40
busqueda:
  - RegularGridInterpolator
  - grid
  - 2d
plantilla: curso
---

## Explicación

Interpola valores sobre una cuadrícula rectilínea multidimensional.

## Ejemplo [1] · Estimar demanda entre niveles de precio y publicidad

```python probar
from scipy.interpolate import RegularGridInterpolator
f = RegularGridInterpolator(([10,20],[1,2]), [[100,120],[80,100]])
print(f([[15,1.5]]))
```

Se consulta la mitad de ambos ejes.

### Resultado

```text
[100.]
```

## Para recordar

Las dimensiones de values deben coincidir con los ejes.

---
titulo: SciPy y entorno
orden: 10
busqueda:
  - scipy
  - importar
  - instalar
  - numpy
  - stats
plantilla: curso
---

## Explicación

SciPy amplía NumPy con algoritmos científicos y estadísticos. Se importa el submódulo que contiene la operación necesaria.

## Ejemplo [1] · Importar estadística y obtener el promedio

```python probar
from scipy import stats
print(round(stats.describe(ventas).mean, 2))
```

`stats` es el submódulo de estadística.

### Resultado

```text
140.0
```

## Para recordar

NumPy aporta arreglos; SciPy aporta algoritmos.

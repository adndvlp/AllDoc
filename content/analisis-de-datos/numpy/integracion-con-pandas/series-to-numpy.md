---
titulo: Series.to_numpy
orden: 20
busqueda:
  - Series.to_numpy
  - extraer una columna de importes.
plantilla: curso
---

## Explicación

Convierte una Series a un ndarray. Puede cambiar el dtype o requerir una copia según el tipo original.

## Ejemplo [1] · Extraer una columna de importes

```python probar
import pandas as pd
s = pd.Series(importes)
a = s.to_numpy()
print(a)
print(type(a).__name__)
```

copy=False no garantiza que no haya copia; copy=True solicita independencia de los datos del array.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[100 250 150 400 300 200]
ndarray
```

## Para recordar

copy=False no garantiza que no haya copia; copy=True solicita independencia de los datos del array.

## Nota

Requiere pandas 2.2.3; las opciones de copia y los dtypes pueden variar con el tipo de columna y versión.

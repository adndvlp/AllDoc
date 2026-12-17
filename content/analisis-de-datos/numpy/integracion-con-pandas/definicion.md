---
titulo: Integración con pandas
orden: 10
busqueda:
  - Integración con pandas
  - extraer una columna de importes
  - qué es y cómo se usa.
plantilla: curso
---

## Explicación

Pandas representa datos tabulares con etiquetas y tipos por columna; NumPy aporta arrays y operaciones numéricas. to_numpy permite pasar de pandas a NumPy.

## Ejemplo [1] · Extraer una columna de importes

```python probar
import pandas as pd
s = pd.Series(importes)
a = s.to_numpy()
print(a)
print(type(a).__name__)
```

Al convertir, las etiquetas del índice y columnas no se conservan dentro del ndarray.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[100 250 150 400 300 200]
ndarray
```

## Para recordar

Al convertir, las etiquetas del índice y columnas no se conservan dentro del ndarray.

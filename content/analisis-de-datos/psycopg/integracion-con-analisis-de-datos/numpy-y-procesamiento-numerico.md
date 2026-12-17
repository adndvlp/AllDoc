---
titulo: NumPy y procesamiento numérico
orden: 60
busqueda:
  - NumPy y procesamiento numérico
  - Analizar importes enteros de ejemplo
  - Integración con análisis de datos
plantilla: curso
---

## Explicación

Las filas numéricas pueden transformarse en arrays de NumPy cuando el tipo y la precisión elegidos lo permitan.

## Ejemplo [1] · Analizar importes enteros de ejemplo

```python
import numpy as np
cur.execute("SELECT importe::int FROM pedidos ORDER BY id")
valores = np.array([fila[0] for fila in cur], dtype=np.int64)
print(valores.sum(), valores.max())
```

Un array NumPy no es lo mismo que un ARRAY PostgreSQL.

### Resultado

`2300 800`.

## Para recordar

Un array NumPy no es lo mismo que un ARRAY PostgreSQL.

## Nota

El cast a int se usa solo porque los importes de este dataset son enteros exactos. No aplicarlo a datos monetarios arbitrarios.

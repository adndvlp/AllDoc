---
titulo: pd.json_normalize()
orden: 30
busqueda:
  - json_normalize
  - flatten
  - datos anidados
plantilla: curso
---

## Explicación

`pd.json_normalize` convierte objetos anidados en columnas, usando por defecto un punto para separar niveles de claves.

## Ejemplo [1] · Aplanar el cliente

```python probar
import pandas as pd
df = pd.json_normalize(pedidos)
print(df[["id", "cliente.nombre"]].to_dict(orient="records"))
```

El nombre anidado se convierte en una columna.

### Resultado

Tres filas: `(101, Ana)`, `(102, Luis)`, `(103, Eva)`; columnas `id` y `cliente.nombre`.

## Para recordar

Los arreglos internos requieren elegir si se expanden a filas.

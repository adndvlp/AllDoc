---
titulo: Pandas y JSON
orden: 10
busqueda:
  - pandas
  - dataframe
  - json a tabla
plantilla: curso
---

## Explicación

Pandas permite representar registros JSON como DataFrames y exportarlos. `json` sigue siendo útil para inspeccionar o transformar estructuras antes de tabularlas.

## Ejemplo [1] · Crear un DataFrame de registros planos

```python probar
import pandas as pd
df = pd.DataFrame(resumen)
print(df.to_dict(orient="records"))
```

Cada pedido se convierte en una fila.

### Resultado

Tres registros: `(id, monto)` = `(101, 120.5)`, `(102, 80.0)`, `(103, 50.0)`.

## Para recordar

Una fila por entidad requiere elegir qué nivel de anidamiento tabular.

## Nota

Requiere `pip install pandas`. Las fichas de este grupo usan esa dependencia.

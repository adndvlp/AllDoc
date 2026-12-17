---
titulo: if_exists, dtype y chunksize
orden: 50
busqueda:
  - to_sql append replace fail dtype chunksize
plantilla: curso
---

## Explicación

if_exists controla si falla, añade o reemplaza; dtype especifica tipos y chunksize el tamaño del lote.

## Ejemplo [1] · Añadir métricas en lotes

```python probar
import pandas as pd
df = pd.DataFrame({"meta": [10000, 20000]})
df.to_sql("metas", con, index=False, dtype={"meta": "INTEGER"}, chunksize=1)
df.to_sql("metas", con, index=False, if_exists="append")
print(con.execute("SELECT COUNT(*) FROM metas").fetchone())
```

append conserva las filas existentes.

### Resultado

`(4,)`.

## Para recordar

replace elimina y recrea la tabla, incluidas sus restricciones anteriores.

---
titulo: chunksize en lectura
orden: 50
busqueda:
  - chunksize en lectura
  - Leer pedidos por lotes
plantilla: curso
---

## Explicación

chunksize devuelve un iterador de DataFrames de hasta ese número de filas.

## Ejemplo [1] · Leer pedidos por lotes

```python probar
import pandas as pd
with engine.connect() as conn:
    for lote in pd.read_sql_query(select(pedidos.c.id).order_by(pedidos.c.id),conn,chunksize=3):
        print(lote.id.tolist())
```

Mantén la conexión abierta hasta terminar de iterar.

### Resultado · Ver resultado

```text
[101, 102, 103]
[104, 105, 106]
[107]
```

## Para recordar

Mantén la conexión abierta hasta terminar de iterar.

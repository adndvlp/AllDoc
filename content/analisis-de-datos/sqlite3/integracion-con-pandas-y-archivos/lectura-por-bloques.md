---
titulo: Lectura por bloques
orden: 60
busqueda:
  - pandas chunksize
  - datos grandes
plantilla: curso
---

## Explicación

read_sql_query con chunksize devuelve un iterador de DataFrames.

## Ejemplo [1] · Leer cinco pedidos por bloques de dos

```python probar
import pandas as pd
bloques = pd.read_sql_query("SELECT id FROM pedidos ORDER BY id", con, chunksize=2)
print([len(bloque) for bloque in bloques])
```

No es necesario cargar todo el resultado de una vez.

### Resultado

`[2, 2, 1]`.

## Para recordar

Procesa cada bloque antes de pedir otro.

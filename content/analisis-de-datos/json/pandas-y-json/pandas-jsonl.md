---
titulo: JSONL con pandas
orden: 70
busqueda:
  - read_json lines
  - chunksize
  - ndjson
plantilla: curso
---

## Explicación

Pandas lee y escribe JSONL con `lines=True`; al escribir usa `orient="records"`. `chunksize` permite iterar por bloques.

## Ejemplo [1] · Procesar bloques de dos registros

```python probar
import pandas as pd
for bloque in pd.read_json(ruta_jsonl, lines=True, chunksize=2):
    print(len(bloque))
```

El archivo tiene tres registros.

### Resultado

Dos líneas: `2` y `1`.

## Para recordar

La lectura por bloques necesita `lines=True`.

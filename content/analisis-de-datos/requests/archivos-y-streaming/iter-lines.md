---
titulo: iter_lines y decode_unicode
orden: 40
busqueda:
  - NDJSON
  - streaming API
  - líneas
plantilla: curso
---

## Explicación

iter_lines separa líneas del flujo. decode_unicode=True devuelve texto si está definida una codificación.

## Ejemplo [1] · Procesar registros NDJSON

```python probar
import json
with requests.get(BASE + "/lines", stream=True, timeout=5) as r:
    r.raise_for_status()
    r.encoding = "utf-8"
    for line in r.iter_lines(decode_unicode=True):
        if line:
            print(json.loads(line)["id"])
```

No invoques iter_lines varias veces sobre el mismo flujo.

### Resultado

101 y 102, en líneas separadas.

## Para recordar

No invoques iter_lines varias veces sobre el mismo flujo.

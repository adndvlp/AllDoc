---
titulo: set_json_dumps y set_json_loads
orden: 30
busqueda:
  - set_json_dumps y set_json_loads
  - Leer decimales JSON sin float
  - JSON y otros tipos PostgreSQL
plantilla: curso
---

## Explicación

Permiten personalizar la serialización y la lectura de JSON globalmente o en un contexto de adaptación.

## Ejemplo [1] · Leer decimales JSON sin float

```python
import json
from decimal import Decimal
from functools import partial
from psycopg.types.json import set_json_loads
set_json_loads(partial(json.loads, parse_float=Decimal), cur)
cur.execute("SELECT '{\"importe\":1.25}'::jsonb")
print(cur.fetchone()[0])
```

Limitar los cambios al cursor o conexión si solo los necesita un proceso.

### Resultado

`{'importe': Decimal('1.25')}`.

## Para recordar

Limitar los cambios al cursor o conexión si solo los necesita un proceso.

## Nota

`set_json_dumps(función, cur)` cambia el serializador; la función debe devolver JSON válido.

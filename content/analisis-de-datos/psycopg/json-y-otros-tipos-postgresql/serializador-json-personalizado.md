---
titulo: Serializador JSON personalizado
orden: 90
busqueda:
  - set_json_dumps
  - JSON Decimal
  - serializar objetos
  - conversión personalizada
plantilla: curso
---

## Explicación

`set_json_dumps()` configura cómo se convierte un objeto Python en JSON antes de enviarlo a PostgreSQL.

## Ejemplo [1] · Guardar un Decimal como texto en JSONB

```python
import json
from decimal import Decimal
from functools import partial
from psycopg.types.json import Jsonb, set_json_dumps

set_json_dumps(partial(json.dumps, default=str), cur)
cur.execute("SELECT %s::jsonb", (Jsonb({"importe": Decimal("1.25")}),))
print(cur.fetchone()[0])
```

El serializador convierte el Decimal en una cadena; no lo redondea a float.

### Resultado

`{'importe': '1.25'}`.

## Para recordar

Elegir una representación explícita para tipos que JSON no admite directamente.

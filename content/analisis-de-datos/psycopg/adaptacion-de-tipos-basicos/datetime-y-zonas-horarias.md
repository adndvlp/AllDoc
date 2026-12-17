---
titulo: datetime y zonas horarias
orden: 70
busqueda:
  - datetime y zonas horarias
  - Consultar un instante en UTC
  - Adaptación de tipos básicos
plantilla: curso
---

## Explicación

Un datetime sin tzinfo corresponde a TIMESTAMP; con tzinfo se adapta a TIMESTAMPTZ. La zona de la sesión afecta la representación de TIMESTAMPTZ recuperado.

## Ejemplo [1] · Consultar un instante en UTC

```python
from datetime import datetime, timezone
cur.execute("SET LOCAL TIME ZONE 'UTC'")
cur.execute("SELECT %s::timestamptz", (datetime(2026,1,5,12,tzinfo=timezone.utc),))
print(cur.fetchone()[0].isoformat())
```

Usar fechas conscientes de zona para instantes reales.

### Resultado

`2026-01-05T12:00:00+00:00`.

## Para recordar

Usar fechas conscientes de zona para instantes reales.

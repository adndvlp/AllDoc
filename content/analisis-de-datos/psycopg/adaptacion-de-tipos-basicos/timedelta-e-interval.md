---
titulo: timedelta e INTERVAL
orden: 80
busqueda:
  - timedelta e INTERVAL
  - Sumar tres días a una fecha
  - Adaptación de tipos básicos
plantilla: curso
---

## Explicación

Un timedelta representa una duración y se adapta a INTERVAL.

## Ejemplo [1] · Sumar tres días a una fecha

```python
from datetime import date, timedelta
cur.execute("SELECT (%s::date + %s::interval)::date", (date(2026,1,5), timedelta(days=3)))
print(cur.fetchone()[0])
```

Los intervalos SQL con meses no son equivalentes exactos a duraciones fijas Python.

### Resultado

`2026-01-08`.

## Para recordar

Los intervalos SQL con meses no son equivalentes exactos a duraciones fijas Python.

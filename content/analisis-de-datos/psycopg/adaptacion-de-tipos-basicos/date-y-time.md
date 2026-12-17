---
titulo: date y time
orden: 60
busqueda:
  - date y time
  - Filtrar por fecha con un objeto Python
  - Adaptación de tipos básicos
plantilla: curso
---

## Explicación

Los objetos `date` y `time` se adaptan a tipos de fecha y hora.

## Ejemplo [1] · Filtrar por fecha con un objeto Python

```python
from datetime import date
cur.execute("SELECT id FROM pedidos WHERE fecha=%s ORDER BY id", (date(2026,1,10),))
print(cur.fetchall())
```

No es necesario convertirlos manualmente en cadenas.

### Resultado

`[(102,), (103,)]`.

## Para recordar

No es necesario convertirlos manualmente en cadenas.

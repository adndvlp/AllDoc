---
titulo: RawCursor y RawServerCursor
orden: 80
busqueda:
  - RawCursor y RawServerCursor
  - Usar el marcador nativo
  - Variantes de cursores y resultados grandes
plantilla: curso
---

## Explicación

Utilizan marcadores nativos `$1`, `$2` del protocolo PostgreSQL en lugar del formato `%s`.

## Ejemplo [1] · Usar el marcador nativo

```python
from psycopg import RawCursor, RawServerCursor
with RawCursor(conn) as c:
    print(c.execute("SELECT $1::int", (7,)).fetchone())
with RawServerCursor(conn, "raw_demo") as c:
    c.execute("SELECT $1::int", (8,))
    print(c.fetchone())
```

No mezclar las dos convenciones de parámetros.

### Resultado

`(7,)`, luego `(8,)`.

## Para recordar

No mezclar las dos convenciones de parámetros.

## Nota

Disponibles desde Psycopg 3.2; tienen limitaciones respecto a los cursores normales.

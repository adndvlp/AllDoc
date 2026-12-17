---
titulo: PARSE_DECLTYPES
orden: 50
busqueda:
  - detect_types
  - PARSE_DECLTYPES
plantilla: curso
---

## Explicación

Busca convertidores según el tipo declarado de la columna.

## Ejemplo [1] · Recuperar un importe Decimal

```python probar
from decimal import Decimal
sqlite3.register_converter("DECIMAL_TEXT", lambda b: Decimal(b.decode()))
with closing(sqlite3.connect(":memory:", detect_types=sqlite3.PARSE_DECLTYPES)) as db:
    db.execute("CREATE TABLE importes(valor DECIMAL_TEXT)")
    db.execute("INSERT INTO importes VALUES (?)", ("12.30",))
    print(db.execute("SELECT valor FROM importes").fetchone())
```

DECIMAL_TEXT tiene afinidad TEXT y conserva el texto decimal.

### Resultado

`(Decimal('12.30'),)`.

## Para recordar

El nombre del tipo debe coincidir con el registro.

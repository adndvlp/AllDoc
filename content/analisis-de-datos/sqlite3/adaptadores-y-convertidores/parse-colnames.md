---
titulo: PARSE_COLNAMES
orden: 60
busqueda:
  - PARSE_COLNAMES
  - alias
  - detect_types
plantilla: curso
---

## Explicación

Busca convertidores en alias de la forma nombre [TIPO].

## Ejemplo [1] · Convertir un resultado calculado

```python probar
from datetime import date
sqlite3.register_converter("FECHA_ISO", lambda b: date.fromisoformat(b.decode()))
with closing(sqlite3.connect(":memory:", detect_types=sqlite3.PARSE_COLNAMES | sqlite3.PARSE_DECLTYPES)) as db:
    print(db.execute('SELECT date(\'2026-08-01\') AS "dia [FECHA_ISO]"').fetchone())
```

Si se combinan los flags, el tipo indicado en el alias tiene prioridad.

### Resultado

`(datetime.date(2026, 8, 1),)`.

## Para recordar

Útil para expresiones calculadas.

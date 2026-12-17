---
titulo: register_converter()
orden: 40
busqueda:
  - register_converter
  - conversión
  - bytes
plantilla: curso
---

## Explicación

Registra una función que recibe bytes y devuelve un objeto Python.

## Ejemplo [1] · Reconstruir una fecha

```python probar
from datetime import date
sqlite3.register_converter("FECHA_ISO", lambda b: date.fromisoformat(b.decode()))
with closing(sqlite3.connect(":memory:", detect_types=sqlite3.PARSE_DECLTYPES)) as db:
    db.execute("CREATE TABLE fechas(valor FECHA_ISO)")
    db.execute("INSERT INTO fechas VALUES ('2026-08-01')")
    print(db.execute("SELECT valor FROM fechas").fetchone())
```

El tipo declarado activa el convertidor.

### Resultado

`(datetime.date(2026, 8, 1),)`.

## Para recordar

Activa detect_types para usar convertidores.

## Nota

El registro es global; el flag detect_types se establece al conectar.

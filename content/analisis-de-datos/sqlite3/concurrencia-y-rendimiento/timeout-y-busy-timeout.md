---
titulo: timeout y busy_timeout
orden: 40
busqueda:
  - timeout
  - busy_timeout
  - database locked
plantilla: curso
---

## Explicación

timeout indica segundos de espera ante ciertos bloqueos; PRAGMA busy_timeout usa milisegundos.

## Ejemplo [1] · Configurar la espera

```python probar
with closing(sqlite3.connect(":memory:", timeout=2.0)) as db:
    print(db.execute("PRAGMA busy_timeout").fetchone())
    db.execute("PRAGMA busy_timeout=500")
    print(db.execute("PRAGMA busy_timeout").fetchone())
```

El PRAGMA cambia el manejador de espera de esa conexión.

### Resultado

`(2000,)`, `(500,)`.

## Para recordar

Esperar no elimina la causa del bloqueo.

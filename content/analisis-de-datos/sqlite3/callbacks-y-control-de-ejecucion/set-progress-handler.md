---
titulo: set_progress_handler()
orden: 30
busqueda:
  - progress handler
  - cancelar consulta
plantilla: curso
---

## Explicación

Invoca un callback cada cierto número de instrucciones de la máquina virtual SQLite.

## Ejemplo [1] · Interrumpir una consulta de prueba

```python probar
con.set_progress_handler(lambda: 1, 1)
try:
    con.execute("SELECT COUNT(*) FROM pedidos").fetchone()
except sqlite3.DatabaseError as exc:
    print(exc.sqlite_errorname)
finally:
    con.set_progress_handler(None, 0)
```

La interrupción evita que termine la consulta.

### Resultado

`SQLITE_INTERRUPT`.

## Para recordar

Un retorno distinto de cero interrumpe la operación.

## Nota

El intervalo cuenta instrucciones internas, no filas ni segundos.

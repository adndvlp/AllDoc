---
titulo: check_same_thread y threadsafety
orden: 60
busqueda:
  - threadsafety
  - check_same_thread
  - hilos
plantilla: curso
---

## Explicación

Por defecto la conexión solo se usa en el hilo que la creó; threadsafety informa el nivel DB-API soportado por la compilación.

## Ejemplo [1] · Inspeccionar el nivel de seguridad

```python probar
print(sqlite3.threadsafety in (0, 1, 3))
with closing(sqlite3.connect(":memory:", check_same_thread=False)) as db:
    print(db.execute("SELECT 1").fetchone())
```

Si compartes una conexión entre hilos debes coordinar accesos según el modo del motor; prefiere conexiones independientes.

### Resultado

`True`, `(1,)`.

## Para recordar

Desactivar la comprobación no vuelve seguras todas las operaciones concurrentes.

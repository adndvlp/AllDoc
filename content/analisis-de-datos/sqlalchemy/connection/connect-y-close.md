---
titulo: connect() y close()
orden: 20
busqueda:
  - connect() y close()
  - Comprobar el cierre
plantilla: curso
---

## Explicación

connect() obtiene una conexión; close() la devuelve al pool y revierte una transacción pendiente.

## Ejemplo [1] · Comprobar el cierre

```python probar
with engine.connect() as conn:
    print(conn.closed)
print(conn.closed)
```

Prefiere el context manager para liberar recursos.

### Resultado · Ver resultado

```text
False
True
```

## Para recordar

Prefiere el context manager para liberar recursos.

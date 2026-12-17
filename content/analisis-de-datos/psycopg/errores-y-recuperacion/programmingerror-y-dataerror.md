---
titulo: ProgrammingError y DataError
orden: 60
busqueda:
  - ProgrammingError y DataError
  - Detectar texto inválido para un entero
  - Errores y recuperación
plantilla: curso
---

## Explicación

`ProgrammingError` cubre errores SQL como sintaxis o tablas ausentes; `DataError` incluye conversiones inválidas y desbordamientos.

## Ejemplo [1] · Detectar texto inválido para un entero

```python
try:
    cur.execute("SELECT %s::integer", ("abc",))
except psycopg.DataError as exc:
    print(type(exc).__name__)
    conn.rollback()
```

Corrige la instrucción o el dato antes de reintentar.

### Resultado

`InvalidTextRepresentation`.

## Para recordar

Corrige la instrucción o el dato antes de reintentar.

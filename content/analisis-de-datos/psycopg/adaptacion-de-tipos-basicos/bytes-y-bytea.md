---
titulo: bytes y BYTEA
orden: 90
busqueda:
  - bytes y BYTEA
  - Recuperar bytes
  - Adaptación de tipos básicos
plantilla: curso
---

## Explicación

`bytes`, `bytearray` y `memoryview` pueden adaptarse a datos binarios PostgreSQL.

## Ejemplo [1] · Recuperar bytes

```python
cur.execute("SELECT %s::bytea", (b"ABC",))
print(cur.fetchone()[0])
```

BYTEA almacena bytes, no texto codificado por conveniencia.

### Resultado

`b'ABC'`.

## Para recordar

BYTEA almacena bytes, no texto codificado por conveniencia.

---
titulo: Prepared statements
orden: 20
busqueda:
  - Prepared statements
  - Preparar explícitamente una consulta
  - Rendimiento y protocolo
plantilla: curso
---

## Explicación

Un prepared statement permite reutilizar la consulta preparada en la sesión. Psycopg puede prepararla automáticamente después de varias ejecuciones.

## Ejemplo [1] · Preparar explícitamente una consulta

```python
cur.execute("SELECT nombre FROM clientes WHERE id=%s", (1,), prepare=True)
print(cur.fetchone())
print(cur.execute("SELECT COUNT(*) FROM pg_prepared_statements").fetchone()[0] >= 1)
```

La preparación se refiere a una sesión concreta.

### Resultado

`('Ana',)` y `True`.

## Para recordar

La preparación se refiere a una sesión concreta.

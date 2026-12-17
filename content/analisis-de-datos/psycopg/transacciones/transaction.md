---
titulo: transaction()
orden: 50
busqueda:
  - transaction()
  - Agrupar dos instrucciones atómicas
  - Transacciones
plantilla: curso
---

## Explicación

El contexto `conn.transaction()` delimita una transacción o un savepoint si ya existe una transacción activa.

## Ejemplo [1] · Agrupar dos instrucciones atómicas

```python
with psycopg.connect(DSN, autocommit=True) as c:
    with c.transaction():
        c.execute("CREATE TEMP TABLE demo_tx (id int)")
        c.execute("INSERT INTO demo_tx VALUES (1)")
    print(c.execute("SELECT id FROM demo_tx").fetchall())
```

Si se inicia desde IDLE, el bloque confirma o revierte la transacción completa.

### Resultado

`[(1,)]`; la tabla es temporal.

## Para recordar

Si se inicia desde IDLE, el bloque confirma o revierte la transacción completa.

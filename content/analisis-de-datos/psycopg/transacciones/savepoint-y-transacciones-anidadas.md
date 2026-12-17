---
titulo: SAVEPOINT y transacciones anidadas
orden: 60
busqueda:
  - SAVEPOINT y transacciones anidadas
  - Revertir solo una operación interna
  - Transacciones
plantilla: curso
---

## Explicación

Un savepoint permite revertir una parte de una transacción sin perder operaciones anteriores. Los contextos transaction anidados usan savepoints.

## Ejemplo [1] · Revertir solo una operación interna

```python
from psycopg import Rollback
with psycopg.connect(DSN, autocommit=True) as c:
    with c.transaction():
        c.execute("CREATE TEMP TABLE demo_sp (id int)")
        c.execute("INSERT INTO demo_sp VALUES (1)")
        with c.transaction():
            c.execute("INSERT INTO demo_sp VALUES (2)")
            raise Rollback()
        print(c.execute("SELECT id FROM demo_sp").fetchall())
```

La transacción exterior decide si confirma todo.

### Resultado

`[(1,)]`; el bloque interior descarta el 2.

## Para recordar

La transacción exterior decide si confirma todo.

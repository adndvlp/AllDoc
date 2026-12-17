---
titulo: InFailedSqlTransaction
orden: 80
busqueda:
  - InFailedSqlTransaction
  - Restablecer el cursor después de un error
  - Errores y recuperación
plantilla: curso
---

## Explicación

Después de un error en una transacción, nuevas instrucciones fallan hasta revertirla o volver a un savepoint.

## Ejemplo [1] · Restablecer el cursor después de un error

```python
try:
    cur.execute("SELECT 1/0")
except psycopg.errors.DivisionByZero:
    try:
        cur.execute("SELECT 1")
    except psycopg.errors.InFailedSqlTransaction:
        print("Transacción abortada")
    conn.rollback()
print(cur.execute("SELECT 1").fetchone())
```

Un except sin rollback no restablece la transacción.

### Resultado

`Transacción abortada`, luego `(1,)`.

## Para recordar

Un except sin rollback no restablece la transacción.

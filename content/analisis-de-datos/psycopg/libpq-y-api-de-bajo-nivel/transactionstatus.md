---
titulo: TransactionStatus
orden: 40
busqueda:
  - TransactionStatus
  - Identificar una transacción abierta
  - libpq y API de bajo nivel
plantilla: curso
---

## Explicación

Describe si la sesión está inactiva, ejecutando, dentro de una transacción, en error o en estado desconocido.

## Ejemplo [1] · Identificar una transacción abierta

```python
from psycopg import pq
cur.execute("SELECT 1")
print(conn.pgconn.transaction_status == pq.TransactionStatus.INTRANS)
```

Consultar el estado antes de reutilizar una sesión tras un fallo.

### Resultado

`True` con autocommit desactivado.

## Para recordar

Consultar el estado antes de reutilizar una sesión tras un fallo.

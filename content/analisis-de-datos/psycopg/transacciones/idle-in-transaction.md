---
titulo: Idle in transaction
orden: 100
busqueda:
  - Idle in transaction
  - Liberar una transacción de lectura
  - Transacciones
plantilla: curso
---

## Explicación

Una conexión abierta después de un SELECT puede mantener una transacción inactiva, con recursos y bloqueos retenidos.

## Ejemplo [1] · Liberar una transacción de lectura

```python
cur.execute("SELECT COUNT(*) FROM pedidos")
print(conn.info.transaction_status.name)
conn.rollback()
print(conn.info.transaction_status.name)
```

Cerrar o finalizar la transacción cuando termines de consultar.

### Resultado

`INTRANS`, luego `IDLE`.

## Para recordar

Cerrar o finalizar la transacción cuando termines de consultar.

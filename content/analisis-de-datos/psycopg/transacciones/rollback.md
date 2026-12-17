---
titulo: rollback
orden: 30
busqueda:
  - rollback
  - Revertir una actualización
  - Transacciones
plantilla: curso
---

## Explicación

Revierte todos los cambios no confirmados de la transacción actual y permite reutilizar la conexión.

## Ejemplo [1] · Revertir una actualización

```python
cur.execute("UPDATE pedidos SET estado='completed' WHERE id=104")
conn.rollback()
print(conn.execute("SELECT estado FROM pedidos WHERE id=104").fetchone())
```

No deshace un commit anterior.

### Resultado

`('cancelled',)`.

## Para recordar

No deshace un commit anterior.

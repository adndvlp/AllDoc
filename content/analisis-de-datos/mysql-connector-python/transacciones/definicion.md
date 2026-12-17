---
titulo: Transacciones
orden: 10
busqueda:
  - transaction
  - ACID
  - InnoDB
plantilla: curso
---

## Explicación

Una transacción reúne operaciones que se confirman o revierten como unidad.

## Ejemplo [1] · Revertir una actualización

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("UPDATE orders SET amount=1 WHERE order_id=101")
    cnx.rollback()
    cur.execute("SELECT amount FROM orders WHERE order_id=101")
    print(cur.fetchone())
```

### Resultado

(Decimal('800.00'),).

## Para recordar

commit conserva; rollback revierte DML no confirmado.

---
titulo: DELETE
orden: 40
busqueda:
  - delete
  - where
plantilla: curso
---

## Explicación

Elimina filas que cumplen WHERE.

## Ejemplo [1] · Eliminar un pedido y revertir

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("DELETE FROM orders WHERE order_id=%s", (104,))
    print(cur.rowcount)
    cnx.rollback()
```

### Resultado

1; el pedido 104 se conserva.

## Para recordar

Valida el filtro y las restricciones referenciales.

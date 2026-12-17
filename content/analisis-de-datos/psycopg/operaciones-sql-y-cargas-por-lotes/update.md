---
titulo: UPDATE
orden: 30
busqueda:
  - UPDATE
  - Cambiar el estado de un pedido
  - Operaciones SQL y cargas por lotes
plantilla: curso
---

## Explicación

Modifica filas que cumplen una condición. Se pueden recuperar sus valores nuevos con RETURNING.

## Ejemplo [1] · Cambiar el estado de un pedido

```python
cur.execute("UPDATE pedidos SET estado=%s WHERE id=%s RETURNING estado", ("completed",104))
print(cur.fetchone())
```

Sin WHERE se actualiza toda la tabla.

### Resultado

`('completed',)`; luego rollback.

## Para recordar

Sin WHERE se actualiza toda la tabla.

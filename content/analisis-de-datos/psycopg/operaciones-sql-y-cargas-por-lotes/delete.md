---
titulo: DELETE
orden: 40
busqueda:
  - DELETE
  - Eliminar el pedido cancelado
  - Operaciones SQL y cargas por lotes
plantilla: curso
---

## Explicación

Elimina las filas que cumplen una condición. `rowcount` y `RETURNING` permiten comprobar el cambio.

## Ejemplo [1] · Eliminar el pedido cancelado

```python
cur.execute("DELETE FROM pedidos WHERE id=%s RETURNING id", (104,))
print(cur.fetchone(), cur.rowcount)
```

Revisar el filtro antes de eliminar datos.

### Resultado

`(104,) 1`; luego rollback.

## Para recordar

Revisar el filtro antes de eliminar datos.

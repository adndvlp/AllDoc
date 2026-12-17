---
titulo: delete().where()
orden: 50
busqueda:
  - delete().where()
  - Eliminar un cliente sin pedidos
plantilla: curso
---

## Explicación

DELETE elimina las filas seleccionadas. Las claves foráneas pueden impedir una eliminación.

## Ejemplo [1] · Eliminar un cliente sin pedidos

```python probar
with engine.begin() as conn:
    conn.execute(delete(clientes).where(clientes.c.id==5))
valor(select(func.count()).select_from(clientes))
```

Verifica el filtro con SELECT y usa una transacción.

### Resultado · Ver resultado

4

## Para recordar

Verifica el filtro con SELECT y usa una transacción.

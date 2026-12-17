---
titulo: UPDATE
orden: 30
busqueda:
  - update
  - set
  - where
plantilla: curso
---

## Explicación

Modifica las filas que cumplen WHERE.

## Ejemplo [1] · Actualizar un cliente sin persistir el cambio

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("UPDATE customers SET country=%s WHERE customer_id=%s", ("Canada",1))
    print(cur.rowcount)
    cnx.rollback()
```

### Resultado

1; Ana conserva Mexico después del rollback.

## Para recordar

Sin WHERE puedes modificar toda la tabla.

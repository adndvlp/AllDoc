---
titulo: Operaciones SQL y cargas por lotes
orden: 10
busqueda:
  - Definición
  - Consultar ventas completadas
  - Operaciones SQL y cargas por lotes
plantilla: curso
---

## Explicación

Psycopg ejecuta SQL de PostgreSQL para leer o modificar datos. Las operaciones de escritura requieren confirmar o revertir la transacción.

## Ejemplo [1] · Consultar ventas completadas

```python
cur.execute("SELECT SUM(importe) FROM pedidos WHERE estado=%s", ("completed",))
print(cur.fetchone())
```

La lógica SQL sigue siendo SQL, aunque se envíe desde Python.

### Resultado

`(Decimal('2000.00'),)`.

## Para recordar

La lógica SQL sigue siendo SQL, aunque se envíe desde Python.

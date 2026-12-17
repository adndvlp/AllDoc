---
titulo: Transacciones
orden: 10
busqueda:
  - transacción
  - atomicidad
  - ACID
plantilla: curso
---

## Explicación

Una transacción agrupa cambios que se confirman juntos o se revierten.

## Ejemplo [1] · Revertir una actualización

```python probar
con.autocommit = False
con.execute("UPDATE clientes SET pais = 'Mexico' WHERE id = 4")
con.rollback()
print(con.execute("SELECT pais FROM clientes WHERE id = 4").fetchone())
```

Con autocommit=False Python mantiene una transacción abierta.

### Resultado

`(None,)`.

## Para recordar

commit confirma; rollback revierte lo pendiente.

---
titulo: SAVEPOINT
orden: 90
busqueda:
  - savepoint
  - rollback to
  - release
plantilla: curso
---

## Explicación

Permite revertir solo parte de una transacción.

## Ejemplo [1] · Conservar el primer cambio

```python probar
con.execute("BEGIN")
con.execute("UPDATE clientes SET pais = 'Spain' WHERE id = 4")
con.execute("SAVEPOINT segundo")
con.execute("UPDATE clientes SET nombre = 'David' WHERE id = 4")
con.execute("ROLLBACK TO segundo")
con.execute("RELEASE segundo")
con.execute("COMMIT")
print(con.execute("SELECT nombre, pais FROM clientes WHERE id = 4").fetchone())
```

Solo se deshace lo posterior al punto.

### Resultado

`('Diego', 'Spain')`.

## Para recordar

ROLLBACK TO conserva el punto; RELEASE lo elimina.

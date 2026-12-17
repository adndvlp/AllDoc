---
titulo: SAVEPOINT
orden: 70
busqueda:
  - savepoint
  - rollback to savepoint
plantilla: curso
---

## Explicación

Permite deshacer parte de una transacción conservando operaciones anteriores.

## Ejemplo [1] · Revertir solamente el segundo cambio

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("CREATE TEMPORARY TABLE lab_tx (id INT PRIMARY KEY) ENGINE=InnoDB")
    cur.execute("INSERT INTO lab_tx VALUES (1)")
    cur.execute("SAVEPOINT paso1")
    cur.execute("INSERT INTO lab_tx VALUES (2)")
    cur.execute("ROLLBACK TO SAVEPOINT paso1")
    cur.execute("SELECT * FROM lab_tx")
    print(cur.fetchall())
    cnx.rollback()
```

### Resultado

[(1,)].

## Para recordar

No confirma lo anterior; aún debes decidir commit o rollback.

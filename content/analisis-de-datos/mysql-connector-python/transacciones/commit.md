---
titulo: commit()
orden: 20
busqueda:
  - commit
  - persistencia
plantilla: curso
---

## Explicación

Confirma los cambios pendientes de la sesión.

## Ejemplo [1] · Confirmar una operación de laboratorio

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("CREATE TEMPORARY TABLE lab_tx (id INT PRIMARY KEY) ENGINE=InnoDB")
    cur.execute("INSERT INTO lab_tx VALUES (1)")
    cnx.commit()
    cnx.rollback()
    cur.execute("SELECT * FROM lab_tx")
    print(cur.fetchall())
```

### Resultado

[(1,)]; un rollback posterior no deshace lo confirmado. La tabla temporal se elimina al cerrar.

## Para recordar

Cerrar una conexión no es confirmar.

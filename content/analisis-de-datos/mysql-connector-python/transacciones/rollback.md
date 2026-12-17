---
titulo: rollback()
orden: 30
busqueda:
  - rollback
  - deshacer
plantilla: curso
---

## Explicación

Revierte los cambios no confirmados de la transacción.

## Ejemplo [1] · Revertir una inserción

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("CREATE TEMPORARY TABLE lab_tx (id INT PRIMARY KEY) ENGINE=InnoDB")
    cur.execute("INSERT INTO lab_tx VALUES (1)")
    cnx.rollback()
    cur.execute("SELECT COUNT(*) FROM lab_tx")
    print(cur.fetchone())
```

### Resultado

(0,).

## Para recordar

No revierte transacciones confirmadas.

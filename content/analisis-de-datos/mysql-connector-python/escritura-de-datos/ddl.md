---
titulo: DDL
orden: 70
busqueda:
  - create table
  - alter table
  - drop table
plantilla: curso
---

## Explicación

CREATE, ALTER y DROP cambian la estructura; muchas operaciones DDL realizan commits implícitos.

## Ejemplo [1] · Crear e inspeccionar una tabla temporal

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("CREATE TEMPORARY TABLE lab_ddl (id INT PRIMARY KEY)")
    cur.execute("SHOW COLUMNS FROM lab_ddl")
    print([r[0] for r in cur.fetchall()])
```

### Resultado

['id'].

## Para recordar

No confíes en rollback para revertir DDL ordinario.

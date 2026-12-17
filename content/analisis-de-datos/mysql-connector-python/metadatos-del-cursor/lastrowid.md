---
titulo: lastrowid
orden: 40
busqueda:
  - lastrowid
  - auto increment
plantilla: curso
---

## Explicación

Expone el identificador AUTO_INCREMENT generado por una inserción.

## Ejemplo [1] · Obtener un identificador generado

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("CREATE TEMPORARY TABLE lab_ids (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(40))")
    cur.execute("INSERT INTO lab_ids(name) VALUES (%s)", ("Ana",))
    print(cur.lastrowid)
```

### Resultado

1\.

## Para recordar

No es el número de filas ni una lista de todos los IDs.

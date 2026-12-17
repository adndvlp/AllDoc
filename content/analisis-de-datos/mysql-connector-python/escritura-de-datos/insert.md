---
titulo: INSERT
orden: 20
busqueda:
  - insert into
  - values
plantilla: curso
---

## Explicación

Introduce una fila con valores parametrizados.

## Ejemplo [1] · Insertar una fila

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("CREATE TEMPORARY TABLE lab_write (id INT PRIMARY KEY, name VARCHAR(40))")
    cur.execute("INSERT INTO lab_write(id,name) VALUES (%s,%s)", (1,"Ana"))
    cur.execute("SELECT * FROM lab_write")
    print(cur.fetchall())
```

### Resultado

[(1, 'Ana')].

## Para recordar

Especifica las columnas de destino.

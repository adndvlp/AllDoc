---
titulo: UPSERT
orden: 60
busqueda:
  - upsert
  - duplicate key
plantilla: curso
---

## Explicación

ON DUPLICATE KEY UPDATE inserta o actualiza según una clave única.

## Ejemplo [1] · Actualizar sin duplicar una fila

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("CREATE TEMPORARY TABLE lab_write (id INT PRIMARY KEY, amount INT)")
    cur.execute("INSERT INTO lab_write VALUES (1,10)")
    cur.execute("INSERT INTO lab_write VALUES (%s,%s) ON DUPLICATE KEY UPDATE amount=%s", (1,20,20))
    cur.execute("SELECT * FROM lab_write")
    print(cur.fetchall())
```

### Resultado

[(1, 20)].

## Para recordar

El conflicto lo define una restricción UNIQUE o PRIMARY KEY.

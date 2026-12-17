---
titulo: Staging y validación
orden: 70
busqueda:
  - staging
  - data quality
  - duplicates
  - nulls
plantilla: curso
---

## Explicación

Una tabla intermedia permite revisar datos antes de transferirlos a las tablas definitivas.

## Ejemplo [1] · Detectar IDs repetidos en staging

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("CREATE TEMPORARY TABLE lab_stage (id INT, amount INT)")
    cur.executemany("INSERT INTO lab_stage VALUES (%s,%s)",[(1,10),(1,10),(2,20)])
    cur.execute("SELECT id,COUNT(*) FROM lab_stage GROUP BY id HAVING COUNT(*)>1")
    print(cur.fetchall())
```

### Resultado

[(1, 2)].

## Para recordar

Valida nulos, rangos y unicidad antes de escribir en destino.

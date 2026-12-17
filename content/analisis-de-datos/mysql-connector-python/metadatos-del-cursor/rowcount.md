---
titulo: rowcount
orden: 30
busqueda:
  - rowcount
  - affected rows
plantilla: curso
---

## Explicación

Indica filas afectadas por DML o filas recuperadas por SELECT, según cursor y momento.

## Ejemplo [1] · Contar filas de un resultado buffered

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("SELECT * FROM customers")
    print(cur.rowcount)
```

### Resultado

4\.

## Para recordar

En un cursor sin búfer puede ser -1 hasta empezar a leer; COUNT(*) es el conteo SQL.

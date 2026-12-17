---
titulo: CTE y ventanas
orden: 40
busqueda:
  - with
  - cte
  - rank
  - window function
plantilla: curso
---

## Explicación

Las consultas analíticas se envían completas al servidor si su versión admite la sintaxis.

## Ejemplo [1] · Ordenar clientes por gasto

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("""WITH t AS (SELECT customer_id,SUM(amount) total FROM orders
    WHERE status='completed' GROUP BY customer_id)
    SELECT customer_id,RANK() OVER (ORDER BY total DESC) AS puesto FROM t
    ORDER BY puesto""")
    print(cur.fetchall())
```

### Resultado

[(2, 1), (1, 2), (3, 3)].

## Para recordar

El conector no implementa las funciones SQL.

---
titulo: JOIN y agregaciones
orden: 30
busqueda:
  - join
  - group by
  - sum
plantilla: curso
---

## Explicación

Puedes combinar tablas y calcular métricas antes de transferir las filas a Python.

## Ejemplo [1] · Calcular ventas por cliente

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("""SELECT c.name, SUM(o.amount) FROM customers c
    JOIN orders o ON c.customer_id=o.customer_id
    WHERE o.status='completed' GROUP BY c.customer_id,c.name
    ORDER BY c.customer_id""")
    print(cur.fetchall())
```

### Resultado

Ana 1100.00, Luis 1200.00, Marta 450.00 (importes Decimal).

## Para recordar

Agrega en SQL cuando solo necesitas el resumen.

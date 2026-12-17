---
titulo: Consultas analíticas
orden: 100
busqueda:
  - Consultas analíticas
  - Obtener el gasto por cliente con compras completadas
  - Operaciones SQL y cargas por lotes
plantilla: curso
---

## Explicación

Una consulta SQL puede realizar joins, agregaciones, CTEs y ventanas antes de devolver resultados a Python.

## Ejemplo [1] · Obtener el gasto por cliente con compras completadas

```python
cur.execute("""SELECT c.nombre, SUM(p.importe)
FROM clientes c JOIN pedidos p ON c.id=p.cliente_id
WHERE p.estado=%s GROUP BY c.id ORDER BY c.id""", ("completed",))
print(cur.fetchall())
```

Agrega en PostgreSQL cuando solo necesitas el resumen.

### Resultado

`[('Ana', Decimal('1000.00')), ('Luis', Decimal('1000.00'))]`.

## Para recordar

Agrega en PostgreSQL cuando solo necesitas el resumen.

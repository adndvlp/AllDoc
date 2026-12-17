---
titulo: SELECT
orden: 40
busqueda:
  - select
  - join
  - SQL desde Python
plantilla: curso
---

## Explicación

Lee registros o resultados de consultas analíticas.

## Ejemplo [1] · Consultar ventas por cliente

```python probar
sql = """SELECT c.nombre, SUM(p.monto)
FROM clientes c JOIN pedidos p ON c.id = p.cliente_id
WHERE p.estado = ? GROUP BY c.id ORDER BY c.id"""
print(con.execute(sql, ("completado",)).fetchall())
```

SQLite hace JOIN y agregación; Python recibe el resultado.

### Resultado

`[('Ana', 20000), ('Luis', 15000), ('Marta', 8000)]`.

## Para recordar

Usa fetch o iteración para obtener datos.

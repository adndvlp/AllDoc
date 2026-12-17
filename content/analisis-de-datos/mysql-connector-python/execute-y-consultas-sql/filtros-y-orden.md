---
titulo: Filtros y orden
orden: 20
busqueda:
  - where
  - order by
  - limit
plantilla: curso
---

## Explicación

La instrucción SQL usa WHERE, ORDER BY y LIMIT igual que en el cliente MySQL.

## Ejemplo [1] · Obtener el pedido completado más caro

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("SELECT order_id FROM orders WHERE status='completed' ORDER BY amount DESC LIMIT 1")
    print(cur.fetchone())
```

### Resultado

(103,).

## Para recordar

Python envía SQL; MySQL resuelve la consulta.

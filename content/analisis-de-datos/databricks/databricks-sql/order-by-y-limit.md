---
titulo: ORDER BY y LIMIT
orden: 40
busqueda:
  - ASC
  - DESC
  - limit
  - sort by
plantilla: curso
---

## Explicación

ORDER BY establece el orden global del resultado; LIMIT restringe su cantidad de filas. Agrega un desempate para una selección reproducible.

## Ejemplo [1] · Traer los dos pedidos más caros

```sql
SELECT order_id, amount FROM orders ORDER BY amount DESC, order_id LIMIT 2;
```

### Resultado

(104, 300.00), (102, 200.00).

## Para recordar

LIMIT sin ORDER BY no garantiza qué filas se devuelven.

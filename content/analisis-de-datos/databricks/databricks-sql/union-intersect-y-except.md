---
titulo: UNION, INTERSECT y EXCEPT
orden: 170
busqueda:
  - set operators
  - union all
  - intersect
  - except
plantilla: curso
---

## Explicación

UNION combina y deduplica; UNION ALL conserva repeticiones; INTERSECT conserva valores comunes; EXCEPT resta conjuntos. Las columnas deben ser compatibles.

## Ejemplo [1] · Encontrar clientes con pedidos y país conocido

```sql
SELECT customer_id FROM orders
INTERSECT SELECT customer_id FROM customers WHERE country IS NOT NULL
ORDER BY customer_id;
```

### Resultado

1, 2, 3, 4.

## Para recordar

UNION ALL no elimina duplicados.

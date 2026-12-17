---
titulo: COUNT DISTINCT y duplicados
orden: 280
busqueda:
  - duplicados
  - distinct
  - count distinct
  - having
plantilla: curso
---

## Explicación

DISTINCT elimina combinaciones repetidas y COUNT(DISTINCT) cuenta valores únicos no nulos. Para identificar claves duplicadas, agrupa y filtra por cantidad.

## Ejemplo [1] · Contar clientes únicos por estado

```sql
SELECT status,COUNT(DISTINCT customer_id) AS clientes FROM orders GROUP BY status ORDER BY status;
```

COUNT(DISTINCT customer_id) cuenta clientes una sola vez por estado, aunque hayan realizado varios pedidos.

### Resultado

cancelled=2, completed=4.

## Para recordar

Distingue registros repetidos de entidades con varios eventos válidos.

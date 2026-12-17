---
titulo: Filtros en ON y WHERE
orden: 50
busqueda:
  - Filtros en ON y WHERE
  - contar completados incluyendo clientes sin compras
plantilla: curso
---

## Explicación

En un LEFT JOIN un filtro en ON limita coincidencias sin eliminar la fila izquierda; en WHERE puede eliminarla.

## Ejemplo [1] · Contar completados incluyendo clientes sin compras

```sql
SELECT c.CUSTOMER_ID,COUNT(o.ORDER_ID) FROM CUSTOMERS c LEFT JOIN ORDERS o ON c.CUSTOMER_ID=o.CUSTOMER_ID AND o.STATUS='completed' GROUP BY 1 ORDER BY 1;
```

### Resultado

1:2, 2:1, 3:2, 4:1, 5:0, 6:0.

## Para recordar

Para contar cero coincidencias usa COUNT de una clave derecha no nula.

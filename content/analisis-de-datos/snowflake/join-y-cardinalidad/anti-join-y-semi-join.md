---
titulo: Anti join y semi join
orden: 40
busqueda:
  - Anti join y semi join
  - encontrar clientes sin pedido
plantilla: curso
---

## Explicación

Un anti join busca filas sin coincidencia; un semi join comprueba existencia sin multiplicar filas.

## Ejemplo [1] · Encontrar clientes sin pedido

```sql
SELECT c.CUSTOMER_ID FROM CUSTOMERS c WHERE NOT EXISTS (SELECT 1 FROM ORDERS o WHERE o.CUSTOMER_ID=c.CUSTOMER_ID) ORDER BY 1;
```

### Resultado

5 y 6. Con EXISTS se obtienen 1, 2, 3 y 4.

## Para recordar

NOT EXISTS evita problemas de NOT IN con NULL.

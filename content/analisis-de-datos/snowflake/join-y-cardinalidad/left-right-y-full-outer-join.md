---
titulo: LEFT, RIGHT y FULL OUTER JOIN
orden: 30
busqueda:
  - LEFT, RIGHT y FULL OUTER JOIN
  - conservar clientes sin pedidos
plantilla: curso
---

## Explicación

Los joins externos conservan filas sin coincidencia del lado elegido (o de ambos lados en FULL).

## Ejemplo [1] · Conservar clientes sin pedidos

```sql
SELECT c.CUSTOMER_ID,o.ORDER_ID FROM CUSTOMERS c LEFT JOIN ORDERS o ON c.CUSTOMER_ID=o.CUSTOMER_ID WHERE c.CUSTOMER_ID=5;
```

### Resultado

5, NULL; RIGHT JOIN invirtiendo las tablas conserva lo mismo; FULL también conservaría pedidos huérfanos si existieran.

## Para recordar

Las columnas del lado ausente son NULL.

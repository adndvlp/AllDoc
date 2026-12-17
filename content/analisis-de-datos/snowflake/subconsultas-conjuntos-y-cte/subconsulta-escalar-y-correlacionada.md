---
titulo: Subconsulta escalar y correlacionada
orden: 20
busqueda:
  - Subconsulta escalar y correlacionada
  - detectar compras mayores al promedio de su cliente
plantilla: curso
---

## Explicación

Una escalar devuelve un único valor; una correlacionada depende de la fila exterior.

## Ejemplo [1] · Detectar compras mayores al promedio de su cliente

```sql
SELECT o.ORDER_ID FROM ORDERS o WHERE o.AMOUNT>(SELECT AVG(x.AMOUNT) FROM ORDERS x WHERE x.CUSTOMER_ID=o.CUSTOMER_ID) ORDER BY 1;
```

### Resultado

102,103,105.

## Para recordar

Snowflake limita algunas posiciones de subconsultas correlacionadas escalares; un agregado sin GROUP BY puede garantizar una fila.

---
titulo: QUALIFY
orden: 80
busqueda:
  - QUALIFY
  - último pedido de cada cliente
plantilla: curso
---

## Explicación

QUALIFY filtra después de calcular las funciones de ventana, sin requerir un CTE adicional.

## Ejemplo [1] · Último pedido de cada cliente

```sql
SELECT CUSTOMER_ID,ORDER_ID FROM ORDERS QUALIFY ROW_NUMBER() OVER(PARTITION BY CUSTOMER_ID ORDER BY ORDER_DATE DESC,ORDER_ID DESC)=1 ORDER BY 1;
```

### Resultado

1:108,2:104,3:106,4:107.

## Para recordar

WHERE no puede filtrar directamente ROW_NUMBER de la misma consulta.

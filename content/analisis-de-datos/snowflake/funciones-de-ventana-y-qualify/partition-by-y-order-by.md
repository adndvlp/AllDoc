---
titulo: PARTITION BY y ORDER BY
orden: 20
busqueda:
  - PARTITION BY y ORDER BY
  - numerar pedidos por cliente
plantilla: curso
---

## Explicación

PARTITION BY separa ventanas; ORDER BY establece el orden del cálculo dentro de cada una.

## Ejemplo [1] · Numerar pedidos por cliente

```sql
SELECT ORDER_ID,CUSTOMER_ID,ROW_NUMBER() OVER(PARTITION BY CUSTOMER_ID ORDER BY ORDER_DATE,ORDER_ID) AS N FROM ORDERS WHERE CUSTOMER_ID=1 ORDER BY N;
```

### Resultado

101:1,102:2,108:3.

## Para recordar

El ORDER BY de OVER no garantiza el orden de salida.

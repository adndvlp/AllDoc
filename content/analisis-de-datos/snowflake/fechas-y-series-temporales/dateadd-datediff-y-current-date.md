---
titulo: DATEADD, DATEDIFF y CURRENT_DATE
orden: 30
busqueda:
  - DATEADD, DATEDIFF y CURRENT_DATE
  - medir días hasta compra
plantilla: curso
---

## Explicación

DATEADD desplaza una fecha; DATEDIFF mide la diferencia en la unidad elegida; CURRENT_DATE usa la zona de sesión.

## Ejemplo [1] · Medir días hasta compra

```sql
SELECT DATEDIFF(DAY,c.SIGNUP_DATE,o.ORDER_DATE) AS DAYS FROM CUSTOMERS c JOIN ORDERS o ON c.CUSTOMER_ID=o.CUSTOMER_ID WHERE o.ORDER_ID=101;
```

### Resultado

31 días.

## Para recordar

DATEDIFF(unidad,inicio,fin) calcula fin menos inicio.

---
titulo: RATIO_TO_REPORT
orden: 90
busqueda:
  - RATIO_TO_REPORT
  - participación de cada pedido completado
plantilla: curso
---

## Explicación

Calcula el valor de una fila dividido por la suma de su partición.

## Ejemplo [1] · Participación de cada pedido completado

```sql
SELECT ORDER_ID,ROUND(100*RATIO_TO_REPORT(AMOUNT) OVER(),2) AS PCT FROM ORDERS WHERE STATUS='completed' AND CUSTOMER_ID=1 ORDER BY 1;
```

### Resultado

101:33.33%,102:66.67%.

## Para recordar

Multiplica por 100 para expresar porcentaje.

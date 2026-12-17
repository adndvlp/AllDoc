---
titulo: Cohortes y retención
orden: 20
busqueda:
  - Cohortes y retención
  - medir clientes de febrero que vuelven en marzo
plantilla: curso
---

## Explicación

Una cohorte agrupa entidades por fecha de inicio; retención mide cuántas vuelven a estar activas en un periodo posterior.

## Ejemplo [1] · Medir clientes de febrero que vuelven en marzo

```sql
WITH f AS (SELECT DISTINCT CUSTOMER_ID FROM ORDERS WHERE STATUS='completed' AND ORDER_DATE>='2026-02-01' AND ORDER_DATE<'2026-03-01'), m AS (SELECT DISTINCT CUSTOMER_ID FROM ORDERS WHERE STATUS='completed' AND ORDER_DATE>='2026-03-01' AND ORDER_DATE<'2026-04-01') SELECT COUNT(m.CUSTOMER_ID) AS RETAINED,COUNT(*) AS COHORT_SIZE,100.0*COUNT(m.CUSTOMER_ID)/NULLIF(COUNT(*),0) AS PCT FROM f LEFT JOIN m USING(CUSTOMER_ID);
```

### Resultado

0 retenidos de 2, 0%. La cohorte se define por actividad en febrero, no por registro inicial.

## Para recordar

Define actividad y denominador, no confundas usuarios con eventos.

---
titulo: Funnels y conversión
orden: 30
busqueda:
  - Funnels y conversión
  - medir conversión simple de clientes registrados
plantilla: curso
---

## Explicación

Un funnel mide cuántas entidades alcanzan pasos definidos, normalmente en orden y dentro de un periodo.

## Ejemplo [1] · Medir conversión simple de clientes registrados

```sql
SELECT COUNT(DISTINCT IFF(o.STATUS='completed',c.CUSTOMER_ID,NULL)) AS BUYERS,COUNT(DISTINCT c.CUSTOMER_ID) AS SIGNUPS,100.0*BUYERS/NULLIF(SIGNUPS,0) AS PCT FROM CUSTOMERS c LEFT JOIN ORDERS o USING(CUSTOMER_ID);
```

### Resultado

4 compradores de 6 registrados, aproximadamente 66.67%. Es una conversión de dos estados, no un funnel temporal completo.

## Para recordar

Para un funnel secuencial, comprueba timestamps y orden; contar eventos no equivale a contar usuarios.

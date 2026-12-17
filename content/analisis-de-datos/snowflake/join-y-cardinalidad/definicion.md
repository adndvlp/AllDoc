---
titulo: JOIN y cardinalidad
orden: 10
busqueda:
  - JOIN y cardinalidad
  - Definición
  - traer el nombre del comprador
plantilla: curso
---

## Explicación

JOIN combina filas según una condición; el número de coincidencias determina cuántas filas genera.

## Ejemplo [1] · Traer el nombre del comprador

```sql
SELECT o.ORDER_ID,c.NAME FROM ORDERS o JOIN CUSTOMERS c ON o.CUSTOMER_ID=c.CUSTOMER_ID WHERE o.ORDER_ID=101;
```

### Resultado

101, Ana.

## Para recordar

Una clave repetida puede multiplicar filas y métricas.

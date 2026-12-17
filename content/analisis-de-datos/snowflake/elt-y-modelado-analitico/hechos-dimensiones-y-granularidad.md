---
titulo: Hechos, dimensiones y granularidad
orden: 20
busqueda:
  - Hechos, dimensiones y granularidad
  - medir ventas con una dimensión
plantilla: curso
---

## Explicación

Una tabla de hechos contiene eventos o medidas; una dimensión aporta atributos de negocio para filtrar o agrupar.

## Ejemplo [1] · Medir ventas con una dimensión

```sql
SELECT c.COUNTRY,SUM(o.AMOUNT) AS SALES FROM ORDERS o JOIN CUSTOMERS c USING(CUSTOMER_ID) WHERE o.STATUS='completed' GROUP BY 1 ORDER BY 1;
```

### Resultado

Mexico:600, Spain:300, USA:400.

## Para recordar

Define qué representa una fila antes de elegir medidas y joins.

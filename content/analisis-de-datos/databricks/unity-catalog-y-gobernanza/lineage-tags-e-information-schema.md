---
titulo: Lineage, tags e information schema
orden: 90
busqueda:
  - lineage
  - column lineage
  - tags
  - information_schema
plantilla: curso
---

## Explicación

El lineage registra dependencias observadas entre activos; los tags clasifican objetos y el information schema expone metadatos consultables.

## Ejemplo [1] · Encontrar las columnas de orders

```sql
SELECT column_name, data_type
FROM information_schema.columns
WHERE table_schema = 'alldoc_lab' AND table_name = 'orders'
ORDER BY ordinal_position;
```

### Resultado

Seis columnas: order_id, customer_id, amount, order_date, status, coupon_code.

## Para recordar

El linaje observado ayuda a evaluar impactos, no sustituye pruebas.

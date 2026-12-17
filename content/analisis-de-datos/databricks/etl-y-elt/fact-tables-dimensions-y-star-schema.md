---
titulo: Fact tables, dimensions y star schema
orden: 50
busqueda:
  - fact
  - dimension
  - star schema
  - snowflake schema
  - grain
plantilla: curso
---

## Explicación

Una fact table registra eventos o métricas con una granularidad definida; dimensiones describen entidades. Un esquema estrella conecta hechos con dimensiones; uno snowflake normaliza dimensiones relacionadas.

## Ejemplo [1] · Calcular ventas por país sin duplicar pedidos

```sql
SELECT c.country,SUM(o.amount) AS ventas FROM orders o JOIN customers c USING(customer_id) WHERE o.status='completed' GROUP BY c.country ORDER BY c.country;
```

### Resultado

MX=750, US=200.

## Para recordar

No mezcles grano de pedido y grano de línea al sumar un monto.

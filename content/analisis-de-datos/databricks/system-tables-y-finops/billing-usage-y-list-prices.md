---
titulo: Billing usage y list prices
orden: 20
busqueda:
  - system.billing.usage
  - list_prices
  - DBU
  - cost
plantilla: curso
---

## Explicación

system.billing.usage contiene consumo facturable; system.billing.list_prices registra precios de lista con vigencia y SKU. Una DBU mide consumo de plataforma según producto.

## Ejemplo [1] · Resumir consumo por SKU

```sql
SELECT sku_name,usage_unit,SUM(usage_quantity) AS consumo FROM system.billing.usage
WHERE usage_date>=CURRENT_DATE()-INTERVAL 7 DAYS GROUP BY sku_name,usage_unit ORDER BY consumo DESC;
```

### Resultado

Filas de consumo por SKU y unidad del periodo; valores dependen de la cuenta.

## Para recordar

Consumo DBU no es costo monetario ni incluye necesariamente infraestructura externa.

## Nota

Para estimar precio de lista cruza SKU, cloud, unidad y vigencia; descuentos reales pueden diferir.

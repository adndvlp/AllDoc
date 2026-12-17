---
titulo: IS NOT NULL y NULLIF
orden: 60
busqueda:
  - IS NOT NULL y NULLIF
  - detectar cupones informados
  - nulos y condicionales
plantilla: curso
---

## Explicación

`isNotNull` selecciona valores presentes; `nullif` convierte en NULL cuando se cumple la igualdad.

## Ejemplo [1] · Detectar cupones informados

```python
orders.where(F.col("coupon").isNotNull()).select("order_id","coupon").orderBy("order_id").show()
```

### Resultado

(102,SAVE),(105,SAVE),(106,VIP).

## Para recordar

Los valores vacíos de texto no son NULL hasta que se normalizan.

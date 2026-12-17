---
titulo: Cargas incrementales e idempotencia
orden: 20
busqueda:
  - Cargas incrementales e idempotencia
  - seleccionar pedidos desde una fecha de corte
  - etl y modelado
plantilla: curso
---

## Explicación

Una carga incremental procesa registros nuevos o modificados; una carga idempotente puede repetirse sin duplicar resultados.

## Ejemplo [1] · Seleccionar pedidos desde una fecha de corte

```python
orders.where(F.col("order_date") >= F.lit("2026-09-01")).select("order_id").orderBy("order_id").show()
```

### Resultado

104,105,106. Reprocesar el intervalo requiere reemplazarlo o hacer upsert, no append ciego.

## Para recordar

Un watermark de extracción no sustituye reglas para cambios tardíos y eliminaciones.

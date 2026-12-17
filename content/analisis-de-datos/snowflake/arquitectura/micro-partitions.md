---
titulo: Micro-partitions
orden: 50
busqueda:
  - Micro-partitions
  - consultar una sola fecha
plantilla: curso
---

## Explicación

Snowflake divide automáticamente los datos de tablas estándar en unidades físicas columnares con metadatos.

## Ejemplo [1] · Consultar una sola fecha

```sql
SELECT ORDER_ID FROM ORDERS WHERE ORDER_DATE = '2026-02-03' ORDER BY ORDER_ID;
```

### Resultado

102 y 103; en tablas grandes el filtro puede reducir las particiones escaneadas.

## Para recordar

No se crean particiones manuales como en algunos motores.

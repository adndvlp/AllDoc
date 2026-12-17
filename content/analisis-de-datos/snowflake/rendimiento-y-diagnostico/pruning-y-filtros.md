---
titulo: Pruning y filtros
orden: 30
busqueda:
  - Pruning y filtros
  - comparar rango y función
plantilla: curso
---

## Explicación

El optimizador puede descartar micro-partitions con metadatos incompatibles con un filtro.

## Ejemplo [1] · Comparar rango y función

```sql
SELECT COUNT(*) FROM ORDERS WHERE ORDER_DATE>='2026-02-01' AND ORDER_DATE<'2026-03-01';
```

### Resultado

4; en tablas grandes el rango puede reducir particiones escaneadas. En el laboratorio no se espera una diferencia significativa.

## Para recordar

Evita transformar innecesariamente la columna filtrada; no todos los filtros consiguen pruning.

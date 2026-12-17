---
titulo: Métricas de negocio
orden: 10
busqueda:
  - Métricas de negocio
  - Definición
  - calcular ticket promedio
plantilla: curso
---

## Explicación

El análisis transforma preguntas de negocio en medidas, dimensiones, filtros, periodo y granularidad definidos.

## Ejemplo [1] · Calcular ticket promedio

```sql
SELECT ROUND(SUM(AMOUNT)/NULLIF(COUNT(*),0),2) AS AOV FROM ORDERS WHERE STATUS='completed';
```

### Resultado

216.67 por pedido completado.

## Para recordar

Aclara denominador, estados válidos y unidad de análisis antes de escribir SQL.

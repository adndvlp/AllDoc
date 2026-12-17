---
titulo: Data Metric Functions
orden: 80
busqueda:
  - Data Metric Functions
  - medir nulos en correos
plantilla: curso
---

## Explicación

Las DMF son funciones de métricas de calidad que pueden ejecutarse o asociarse a objetos compatibles con programación y expectativas.

## Ejemplo [1] · Medir nulos en correos

```sql
SELECT SNOWFLAKE.CORE.NULL_COUNT(SELECT EMAIL FROM LEADS);
```

### Resultado

1\.

## Para recordar

Distingue medir anomalías de corregir automáticamente los datos.

## Nota

Requiere disponibilidad de DMF y permisos para usar las funciones del sistema.

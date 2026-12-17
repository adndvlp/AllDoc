---
titulo: UNPIVOT
orden: 30
busqueda:
  - UNPIVOT
  - pasar meses a filas
plantilla: curso
---

## Explicación

UNPIVOT transforma columnas en filas de atributo y valor; por defecto excluye NULL.

## Ejemplo [1] · Pasar meses a filas

```sql
SELECT MONTH_NAME,SALES FROM (SELECT 600 AS FEB,700 AS MAR) UNPIVOT(SALES FOR MONTH_NAME IN (FEB,MAR)) ORDER BY MONTH_NAME;
```

### Resultado

FEB:600, MAR:700.

## Para recordar

Las columnas de valores deben tener tipos compatibles.

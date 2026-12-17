---
titulo: UNDROP
orden: 30
busqueda:
  - UNDROP
  - restaurar una tabla de prueba
plantilla: curso
---

## Explicación

UNDROP recupera objetos eliminados durante el periodo de Time Travel.

## Ejemplo [1] · Restaurar una tabla de prueba

```sql
CREATE OR REPLACE TABLE DEMO_UNDROP AS SELECT ORDER_ID FROM ORDERS;
DROP TABLE DEMO_UNDROP;
UNDROP TABLE DEMO_UNDROP;
SELECT COUNT(*) FROM DEMO_UNDROP;
```

### Resultado

8 filas recuperadas.

## Para recordar

Evita conflictos de nombre y recupera antes de vencer la retención.

## Nota

Necesita retención mayor a cero.

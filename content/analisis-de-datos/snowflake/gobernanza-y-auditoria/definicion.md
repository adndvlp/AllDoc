---
titulo: Gobernanza y auditoría
orden: 10
busqueda:
  - Gobernanza y auditoría
  - Definición
  - revisar exposición de columnas
plantilla: curso
---

## Explicación

La gobernanza define qué datos son sensibles, quién puede verlos, cómo se transforman y cómo se controla su uso.

## Ejemplo [1] · Revisar exposición de columnas

```sql
SELECT COLUMN_NAME,DATA_TYPE FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA='PRACTICE' AND TABLE_NAME='CUSTOMERS' ORDER BY ORDINAL_POSITION;
```

### Resultado

CUSTOMER_ID, NAME, COUNTRY, SIGNUP_DATE y sus tipos.

## Para recordar

Combina permisos, políticas, clasificación, trazabilidad y auditoría.

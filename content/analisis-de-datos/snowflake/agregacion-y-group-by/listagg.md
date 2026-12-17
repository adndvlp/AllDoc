---
titulo: LISTAGG
orden: 50
busqueda:
  - LISTAGG
  - enumerar países distintos
plantilla: curso
---

## Explicación

LISTAGG concatena valores en un grupo como texto y WITHIN GROUP fija el orden.

## Ejemplo [1] · Enumerar países distintos

```sql
SELECT LISTAGG(DISTINCT COUNTRY,', ') WITHIN GROUP (ORDER BY COUNTRY) FROM CUSTOMERS;
```

### Resultado

Mexico, Spain, USA.

## Para recordar

No confundir con GROUP_CONCAT de MySQL.

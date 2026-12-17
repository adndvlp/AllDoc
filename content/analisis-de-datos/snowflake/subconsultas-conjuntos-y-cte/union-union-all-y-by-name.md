---
titulo: UNION, UNION ALL y BY NAME
orden: 60
busqueda:
  - UNION, UNION ALL y BY NAME
  - combinar dos listas de países
plantilla: curso
---

## Explicación

UNION elimina duplicados; UNION ALL los conserva; BY NAME alinea columnas por nombre en Snowflake.

## Ejemplo [1] · Combinar dos listas de países

```sql
SELECT COUNTRY FROM CUSTOMERS WHERE CUSTOMER_ID=1 UNION ALL SELECT COUNTRY FROM CUSTOMERS WHERE CUSTOMER_ID=2;
```

### Resultado

Dos filas Mexico; UNION sin ALL devolvería una.

## Para recordar

Sin BY NAME, la posición determina la correspondencia.

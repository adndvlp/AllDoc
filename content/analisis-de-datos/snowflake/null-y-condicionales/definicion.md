---
titulo: NULL y condicionales
orden: 10
busqueda:
  - NULL y condicionales
  - Definición
  - localizar países ausentes
plantilla: curso
---

## Explicación

NULL representa un valor ausente o desconocido; una condición puede ser TRUE, FALSE o UNKNOWN.

## Ejemplo [1] · Localizar países ausentes

```sql
SELECT CUSTOMER_ID FROM CUSTOMERS WHERE COUNTRY IS NULL;
```

### Resultado

6\.

## Para recordar

WHERE conserva solo condiciones TRUE.

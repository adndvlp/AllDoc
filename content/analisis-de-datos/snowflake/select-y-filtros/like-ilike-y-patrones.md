---
titulo: LIKE, ILIKE y patrones
orden: 60
busqueda:
  - LIKE, ILIKE y patrones
  - buscar nombres con a inicial
plantilla: curso
---

## Explicación

LIKE compara patrones sensibles a mayúsculas; ILIKE ignora esa diferencia. % representa cero o más caracteres y _ uno.

## Ejemplo [1] · Buscar nombres con a inicial

```sql
SELECT NAME FROM CUSTOMERS WHERE NAME ILIKE 'a%';
```

### Resultado

Ana.

## Para recordar

No confundir patrones LIKE con expresiones regulares.

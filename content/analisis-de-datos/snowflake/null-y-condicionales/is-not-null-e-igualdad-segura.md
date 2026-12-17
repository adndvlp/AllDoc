---
titulo: IS NOT NULL e igualdad segura
orden: 20
busqueda:
  - IS NOT NULL e igualdad segura
  - comparar dos ausentes
plantilla: curso
---

## Explicación

IS NOT NULL descarta ausentes; IS NOT DISTINCT FROM compara también dos NULL como iguales.

## Ejemplo [1] · Comparar dos ausentes

```sql
SELECT NULL = NULL AS NORMAL, NULL IS NOT DISTINCT FROM NULL AS SEGURA;
```

### Resultado

NORMAL=NULL, SEGURA=TRUE.

## Para recordar

NULL = NULL no devuelve TRUE.

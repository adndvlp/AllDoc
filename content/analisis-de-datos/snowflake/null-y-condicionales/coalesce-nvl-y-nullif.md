---
titulo: COALESCE, NVL y NULLIF
orden: 30
busqueda:
  - COALESCE, NVL y NULLIF
  - sustituir ausentes y proteger división
plantilla: curso
---

## Explicación

COALESCE elige el primer valor no nulo, NVL ofrece dos alternativas y NULLIF devuelve NULL si dos valores son iguales.

## Ejemplo [1] · Sustituir ausentes y proteger división

```sql
SELECT COALESCE(NULL,'Unknown'), NVL(NULL,0), 10/NULLIF(0,0);
```

### Resultado

Unknown, 0, NULL.

## Para recordar

NULLIF(denominador,0) evita dividir por cero.

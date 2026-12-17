---
titulo: "CAST, :: y TRY_CAST"
orden: 30
busqueda:
  - "CAST, :: y TRY_CAST"
  - limpiar un importe inválido
plantilla: curso
---

## Explicación

CAST y :: convierten tipos; TRY_CAST devuelve NULL para conversiones admitidas que fallan.

## Ejemplo [1] · Limpiar un importe inválido

```sql
SELECT '42'::NUMBER AS OK, TRY_CAST('oops' AS NUMBER) AS BAD, TRY_TO_NUMBER('15.5',10,1) AS N;
```

### Resultado

42, NULL, 15.5.

## Para recordar

TRY_CAST admite expresiones de origen string; no silencia cualquier error SQL.

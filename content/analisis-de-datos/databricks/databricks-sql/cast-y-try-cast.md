---
titulo: CAST y TRY_CAST
orden: 60
busqueda:
  - tipos
  - cast
  - try_cast
  - ANSI
plantilla: curso
---

## Explicación

CAST convierte tipos; TRY_CAST devuelve NULL para conversiones inválidas admitidas en lugar de fallar.

## Ejemplo [1] · Convertir un importe textual

```sql
SELECT CAST('120.50' AS DECIMAL(10,2)) AS monto,
 TRY_CAST('error' AS INT) AS invalido;
```

### Resultado

monto = 120.50, invalido = NULL.

## Para recordar

TRY_CAST no convierte cualquier par de tipos incompatible.

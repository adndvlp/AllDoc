---
titulo: UPPER, LOWER, LENGTH y TRIM
orden: 20
busqueda:
  - UPPER, LOWER, LENGTH y TRIM
  - limpiar una etiqueta
plantilla: curso
---

## Explicación

Cambian capitalización, miden caracteres y eliminan espacios de los extremos.

## Ejemplo [1] · Limpiar una etiqueta

```sql
SELECT UPPER('mx'), LOWER('ANA'), LENGTH('Ana'), TRIM(' Ana ');
```

### Resultado

MX, ana, 3, Ana.

## Para recordar

TRIM no elimina espacios internos.

---
titulo: YEAR, MONTH y EXTRACT
orden: 20
busqueda:
  - YEAR, MONTH y EXTRACT
  - extraer periodo
plantilla: curso
---

## Explicación

Extraen componentes de una fecha; EXTRACT permite elegir la unidad.

## Ejemplo [1] · Extraer periodo

```sql
SELECT YEAR('2026-03-04'::DATE), MONTH('2026-03-04'::DATE), EXTRACT(DAY FROM '2026-03-04'::DATE);
```

### Resultado

2026, 3, 4.

## Para recordar

Agrupar solo por MONTH mezcla años.

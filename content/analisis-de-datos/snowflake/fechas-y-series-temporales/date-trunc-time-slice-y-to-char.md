---
titulo: DATE_TRUNC, TIME_SLICE y TO_CHAR
orden: 40
busqueda:
  - DATE_TRUNC, TIME_SLICE y TO_CHAR
  - crear intervalos de 15 minutos
plantilla: curso
---

## Explicación

DATE_TRUNC baja a una unidad; TIME_SLICE asigna intervalos regulares; TO_CHAR formatea texto.

## Ejemplo [1] · Crear intervalos de 15 minutos

```sql
SELECT TIME_SLICE('2026-03-04 10:22:00'::TIMESTAMP_NTZ,15,'MINUTE'), TO_CHAR('2026-03-04'::DATE,'YYYY-MM');
```

### Resultado

2026-03-04 10:15:00 y 2026-03.

## Para recordar

Para agrupar conserva la fecha; para presentar usa texto.

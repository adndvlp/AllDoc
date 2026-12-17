---
titulo: DateOffset
orden: 60
busqueda:
  - dateoffset
  - calcular renovación mensual
  - pandas fechas
plantilla: curso
---

## Explicación

Desplaza fechas por unidades de calendario como meses; Timedelta representa duraciones fijas.

## Ejemplo [1] · Calcular renovación mensual

```python probar
pd.Timestamp('2026-01-31') + pd.DateOffset(months=1)
```

Un mes no siempre tiene 30 días.

### Resultado · Ver resultado en pandas 2.2.3

```text
Timestamp('2026-02-28 00:00:00')
```

## Para recordar

Un mes no siempre tiene 30 días.

---
titulo: Diferencia de fechas
orden: 50
busqueda:
  - DATEDIFF
  - días entre fechas
  - antigüedad
plantilla: curso
---

## Explicación

Restar fechas del mismo tipo devuelve una duración; `Duration.Days` o `Duration.TotalDays` extraen días.

## Ejemplo [1] · Calcular días entre pedido y alta

```powerquery
Duration.Days(#date(2026,1,5) - #date(2025,12,20))
```

Se resta la fecha anterior a la posterior.

### Resultado

16 días.

## Para recordar

Resta fin menos inicio; TotalDays conserva fracciones.

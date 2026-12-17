---
titulo: Acumulado sin reinicio anual
orden: 70
busqueda:
  - running total
  - acumulado histórico
plantilla: curso
---

## Explicación

Retira el filtro de fechas y conserva solo fechas anteriores o iguales al límite actual.

## Ejemplo [1] · Acumular ventas históricas

```dax
Ventas acumuladas =
VAR Corte = MAX(Calendario[Date])
RETURN CALCULATE([Ventas], FILTER(ALL(Calendario), Calendario[Date] <= Corte))
```

### Resultado

Enero 2026: 500; febrero 2026: 1100, incluyendo ventas de 2025.

## Para recordar

Captura fecha límite antes de quitar filtros.

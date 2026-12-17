---
titulo: Calendario
orden: 10
busqueda:
  - date table
  - calendar
  - tabla fechas
plantilla: curso
---

## Explicación

Una tabla de fechas continua y sin duplicados permite agrupar periodos y hacer inteligencia temporal.

## Ejemplo [1] · Crear calendario continuo

```dax
Calendario = CALENDAR(DATE(2025,1,1), DATE(2026,12,31))
```

### Resultado

730 fechas, de 2025-01-01 a 2026-12-31.

## Para recordar

Usa un calendario común y completo.

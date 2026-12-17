---
titulo: DATESINPERIOD
orden: 50
busqueda:
  - datesinperiod
  - rolling period
  - periodo móvil
plantilla: curso
---

## Explicación

Devuelve fechas de una ventana relativa a una fecha de referencia.

## Ejemplo [1] · Ventas de últimos dos meses

```dax
Ventas 2M = CALCULATE([Ventas], DATESINPERIOD(Calendario[Date], MAX(Calendario[Date]), -2, MONTH))
```

### Resultado

Con febrero 2026 completo seleccionado: 800.

## Para recordar

Ancla la ventana al último día visible, no necesariamente a hoy.

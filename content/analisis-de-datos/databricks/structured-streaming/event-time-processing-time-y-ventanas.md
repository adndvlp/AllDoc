---
titulo: Event time, processing time y ventanas
orden: 40
busqueda:
  - event time
  - processing time
  - window
  - session_window
plantilla: curso
---

## Explicación

Event time es el instante del evento; processing time es cuando se procesa. Las ventanas tumbling no se solapan, sliding pueden solaparse y session agrupa por pausas de actividad.

## Ejemplo [1] · Agrupar dos eventos en una ventana

```sql
SELECT window(event_time,'5 minutes') AS w,COUNT(*) AS n FROM VALUES
 (TIMESTAMP'2026-09-01 10:01:00'),(TIMESTAMP'2026-09-01 10:03:00') AS t(event_time) GROUP BY 1;
```

### Resultado

Una ventana de 10:00 a 10:05 con n=2, en la zona de sesión.

## Para recordar

Define la zona horaria y el tiempo de evento antes de agrupar.

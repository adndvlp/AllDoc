---
titulo: USERELATIONSHIP
orden: 30
busqueda:
  - userelationship
  - fecha envío
plantilla: curso
---

## Explicación

Activa una relación existente para el cálculo actual, normalmente una relación inactiva.

## Ejemplo [1] · Ventas por fecha de envío

```dax
Ventas enviadas = CALCULATE([Ventas], USERELATIONSHIP(Calendario[Date], Pedidos[Envio]))
```

### Resultado

Con Calendario[Date]=2026-01-07: 120; Ventas normal queda BLANK.

## Para recordar

No crea una relación nueva.

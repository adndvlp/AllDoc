---
titulo: DateTimeFormat
orden: 20
busqueda:
  - Fechas y horas
  - DateTimeFormat
  - Crear año-mes
plantilla: curso
---

## Explicación

Convierte una fecha a texto según un patrón.

## Ejemplo [1] · Crear año-mes

1. Formula en pedidos: DateTimeFormat([order_date], "%Y-%m").
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

101: 2026-08; 104: 2026-09.

## Para recordar

%Y es año de cuatro cifras, %m mes y %d día.

---
titulo: Fecha de primera compra y antigüedad
orden: 80
busqueda:
  - Métricas de negocio
  - Fecha de primera compra y antigüedad
  - Medir activación
plantilla: curso
---

## Explicación

La primera compra por cliente se calcula con Min de la fecha; DateTimeDiff calcula días respecto al alta.

## Ejemplo [1] · Medir activación

1. Filter completed → Summarize customer_id Group By, order_date Min → Join clientes → Formula DateTimeDiff([Min_order_date],[signup_date],"days").
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

Ana tiene 203 días entre 2026-01-10 y 2026-08-01.

## Para recordar

Une a la dimensión cliente después de agregar si solo necesitas sus atributos.

---
titulo: Actualización incremental, full refresh y event log
orden: 60
busqueda:
  - full refresh
  - update
  - event log
  - pipeline monitoring
plantilla: curso
---

## Explicación

El pipeline puede actualizar de forma incremental o recomputar según definición y configuración. El event log recoge información de progreso, expectativas y errores.

## Ejemplo [1] · Inspeccionar una actualización

1. Ejecuta el pipeline de laboratorio.
2. Abre el gráfico de dependencias y selecciona un dataset.
3. Revisa estado, filas y métricas de expectations en el historial o event log.

### Resultado

Se observa el estado de cada dataset y la política aplicada a filas inválidas.

## Para recordar

Full refresh puede perder datos históricos si la fuente ya no los conserva.

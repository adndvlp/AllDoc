---
titulo: Data contracts, SLA y SLO
orden: 50
busqueda:
  - data contract
  - SLA
  - SLO
  - alert
plantilla: curso
---

## Explicación

Un contrato de datos fija esquema, semántica, calidad y responsabilidades; SLA/SLO definen compromisos u objetivos medibles de servicio.

## Ejemplo [1] · Establecer un objetivo de frescura

1. Define que pedidos Silver debe actualizarse cada día antes de las 07:00.
2. Mide el último commit o marcador de ingesta confirmado.
3. Emite una alerta si el retraso excede el umbral acordado.

### Resultado

El incumplimiento queda registrado con responsable y hora de detección.

## Para recordar

Una métrica debe tener ventana, unidad y umbral explícitos.

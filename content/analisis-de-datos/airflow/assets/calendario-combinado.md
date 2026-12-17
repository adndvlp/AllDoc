---
titulo: Calendario combinado
orden: 60
busqueda:
  - Calendario combinado
  - Assets y dependencias entre DAGs
  - Combinar evento con revisión diaria
plantilla: curso
---

## Explicación

AssetOrTimeSchedule permite que un flujo responda a eventos de assets y a un calendario temporal.

## Ejemplo [1] · Combinar evento con revisión diaria

1. Declara un asset de pedidos.
2. Configura AssetOrTimeSchedule con un timetable diario y la condición del asset.
3. Activa el consumidor y publica un evento fuera del horario diario.

Consulta la firma versionada de AssetOrTimeSchedule; no supongas que ambos runs tienen el mismo intervalo.

### Resultado

El DAG puede ejecutarse por el calendario o por actualización del asset.

## Para recordar

Diseña la carga para tolerar ambos tipos de run.

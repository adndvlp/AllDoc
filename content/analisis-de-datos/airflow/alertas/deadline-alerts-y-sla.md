---
titulo: Deadline Alerts y SLA
orden: 40
busqueda:
  - Deadline Alerts y SLA
  - Callbacks, notificaciones y alertas
  - Alertar por un run que tarda demasiado
plantilla: curso
---

## Explicación

Deadline Alerts permite alertar cuando un run supera un umbral relativo a una referencia temporal; SLA era la característica histórica de Airflow 2.

## Ejemplo [1] · Alertar por un run que tarda demasiado

1. En Airflow 3.1+, configura DeadlineAlert con una referencia, un intervalo y callback compatibles con la versión.
2. Prueba un DAG cuya tarea tarde más que el intervalo.
3. Observa la invocación del callback y el estado del run.

API experimental desde 3.1; usa la guía versionada de Deadline Alerts. No reutilices sla de Airflow 2.

### Resultado

Se dispara una alerta al exceder el umbral si el componente está operativo.

## Para recordar

Una alerta no equivale necesariamente a cancelar tareas.

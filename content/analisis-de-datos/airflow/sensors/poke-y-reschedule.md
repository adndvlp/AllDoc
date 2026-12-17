---
titulo: Poke y reschedule
orden: 50
busqueda:
  - Poke y reschedule
  - Sensores y esperas
  - Liberar capacidad durante la espera
plantilla: curso
---

## Explicación

poke conserva el slot mientras espera; reschedule libera el slot entre comprobaciones.

## Ejemplo [1] · Liberar capacidad durante la espera

```python
from airflow.providers.standard.sensors.python import PythonSensor
PythonSensor(task_id="esperar", python_callable=lambda: False, mode="reschedule", poke_interval=30, timeout=90)
```

Este ejemplo falla intencionalmente.

### Resultado

La tarea alterna espera y comprobación hasta fallar por timeout.

## Para recordar

Usa reschedule para esperas largas con comprobaciones espaciadas.

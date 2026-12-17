---
titulo: Custom Sensor
orden: 30
busqueda:
  - Custom Sensor
  - Extensiones y APIs
  - Esperar un archivo de control
plantilla: curso
---

## Explicación

Un sensor personalizado define una condición de disponibilidad mediante poke.

## Ejemplo [1] · Esperar un archivo de control

```python
from airflow.sdk import BaseSensorOperator
class ReadySensor(BaseSensorOperator):
    def poke(self, context):
        return Path("/tmp/alldoc_airflow/ready.flag").exists()
ReadySensor(task_id="ready", poke_interval=5, timeout=60, mode="reschedule")
```

Crea el archivo desde una segunda terminal.

### Resultado

Success al existir ready.flag; de lo contrario expira.

## Para recordar

poke debe ser breve y no producir efectos secundarios innecesarios.

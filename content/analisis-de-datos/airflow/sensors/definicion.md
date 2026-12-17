---
titulo: Sensores y esperas
orden: 10
busqueda:
  - Definición
  - Sensores y esperas
  - Esperar una señal local
plantilla: curso
---

## Explicación

Un sensor espera hasta que una condición externa se cumpla o se alcance su límite de espera.

## Ejemplo [1] · Esperar una señal local

```python
from airflow.providers.standard.sensors.python import PythonSensor
PythonSensor(task_id="listo", python_callable=lambda: Path("/tmp/alldoc_airflow/orders.csv").exists(), poke_interval=5, timeout=60, mode="reschedule")
```

Si no existe, espera hasta que aparezca o expire.

### Resultado

Con el archivo compartido presente, el sensor finaliza correctamente.

## Para recordar

Usa sensores para disponibilidad, no para procesar todo el dataset.

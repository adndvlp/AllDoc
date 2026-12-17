---
titulo: Deferrable operators
orden: 60
busqueda:
  - Deferrable operators
  - Sensores y esperas
  - Diferir una espera de archivo
plantilla: curso
---

## Explicación

Delegan la espera a un trigger asíncrono; cuando hay un evento la tarea vuelve a ser elegible para ejecución.

## Ejemplo [1] · Diferir una espera de archivo

```python
from airflow.providers.standard.sensors.filesystem import FileSensor
FileSensor(task_id="espera", fs_conn_id="local_fs", filepath="ready.flag", deferrable=True, poke_interval=5, timeout=120)
```

Crea el archivo desde otra terminal con touch /tmp/alldoc_airflow/ready.flag. Requiere triggerer activo.

### Resultado

Si falta ready.flag, puede observarse deferred; al crearlo la tarea continúa.

## Para recordar

No todas las clases aceptan deferrable=True.

---
titulo: FileSensor
orden: 20
busqueda:
  - FileSensor
  - Sensores y esperas
  - Esperar el CSV de pedidos
plantilla: curso
---

## Explicación

Espera que exista un archivo o patrón en el filesystem configurado.

## Ejemplo [1] · Esperar el CSV de pedidos

```python
from airflow.providers.standard.sensors.filesystem import FileSensor
FileSensor(task_id="archivo", fs_conn_id="local_fs", filepath="orders.csv", poke_interval=5, timeout=60)
```

Configura local_fs como se explica en Connections.

### Resultado

Success si existe orders.csv en la ruta configurada.

## Para recordar

La ruta se evalúa desde el entorno que ejecuta el sensor o trigger.

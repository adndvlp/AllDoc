---
titulo: SqlSensor
orden: 40
busqueda:
  - SqlSensor
  - Sensores y esperas
  - Esperar una tabla con datos
plantilla: curso
---

## Explicación

Ejecuta una consulta periódicamente y evalúa la condición devuelta.

## Ejemplo [1] · Esperar una tabla con datos

```python
from airflow.providers.common.sql.sensors.sql import SqlSensor
SqlSensor(task_id="datos", conn_id="ventas_pg", sql="SELECT COUNT(*) FROM orders", poke_interval=10, timeout=60, mode="reschedule")
```

Requiere una tabla orders en PostgreSQL; el CSV por sí solo no la crea.

### Resultado

Success cuando el conteo es distinto de cero.

## Para recordar

La consulta debe ser de lectura, ligera y devolver una condición verificable.

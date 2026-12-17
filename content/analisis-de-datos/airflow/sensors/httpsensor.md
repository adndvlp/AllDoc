---
titulo: HttpSensor
orden: 30
busqueda:
  - HttpSensor
  - Sensores y esperas
  - Esperar un servicio saludable
plantilla: curso
---

## Explicación

Consulta un endpoint HTTP hasta recibir una respuesta que cumpla una condición.

## Ejemplo [1] · Esperar un servicio saludable

```python
from airflow.providers.http.sensors.http import HttpSensor
HttpSensor(task_id="api_lista", http_conn_id="api_demo", endpoint="health", response_check=lambda r: r.status_code == 200, poke_interval=10, timeout=60)
```

Requiere provider http y conexión api_demo a un servicio que exponga /health.

### Resultado

Success al recibir HTTP 200 del endpoint.

## Para recordar

El estado de HTTP y la condición de negocio no son necesariamente lo mismo.

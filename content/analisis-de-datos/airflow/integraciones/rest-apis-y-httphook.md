---
titulo: REST APIs y HttpHook
orden: 20
busqueda:
  - REST APIs y HttpHook
  - Integraciones y providers
  - Consultar el estado de un servicio
plantilla: curso
---

## Explicación

Un hook HTTP ejecuta solicitudes contra una Connection HTTP.

## Ejemplo [1] · Consultar el estado de un servicio

```python
@task
def estado():
    from airflow.providers.http.hooks.http import HttpHook
    r = HttpHook(method="GET", http_conn_id="api_demo").run("health", extra_options={"timeout":10})
    return r.status_code
estado()
```

Requiere provider http y api_demo configurado; /health debe existir.

### Resultado

Retorna 200 si el servicio responde correctamente; un error puede fallar la tarea.

## Para recordar

Configura timeouts, valida el estado y guarda respuestas grandes fuera de XCom.

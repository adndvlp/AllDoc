---
titulo: Logging y monitoreo
orden: 50
busqueda:
  - logging
  - debugging
  - httpcore
  - métricas
plantilla: curso
---

## Explicación

Usa logging para registrar fallos, estados, latencia y progreso; HTTPX y httpcore también emiten logs diagnósticos.

## Ejemplo [1] · Registrar un error con contexto limitado

```python probar
import logging, sys
logger = logging.getLogger("extraccion")
logger.handlers.clear()
logger.addHandler(logging.StreamHandler(sys.stdout))
logger.setLevel(logging.WARNING)
logger.propagate = False
with demo() as c:
    try:
        c.get("/status/503").raise_for_status()
    except httpx.HTTPStatusError as e:
        logger.warning("estado=%s ruta=%s", e.response.status_code, e.request.url.path)
```

Registra rutas sin query sensible y evita Authorization, cookies y tokens.

### Resultado

Registro de advertencia con `estado=503 ruta=/status/503`; formato depende de logging.

## Para recordar

Registra rutas sin query sensible y evita Authorization, cookies y tokens.

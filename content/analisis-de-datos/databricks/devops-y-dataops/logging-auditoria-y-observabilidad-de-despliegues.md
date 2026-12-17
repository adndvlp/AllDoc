---
titulo: Logging, auditoría y observabilidad de despliegues
orden: 80
busqueda:
  - logging
  - audit
  - run_id
  - system tables
plantilla: curso
---

## Explicación

Los logs registran eventos operativos; la auditoría registra acciones de seguridad; la observabilidad relaciona ejecuciones, datos y métricas.

## Ejemplo [1] · Registrar una ejecución de laboratorio

```python
import logging
logging.basicConfig(level=logging.INFO)
logging.getLogger('alldoc').warning('pedidos_procesados=%s',spark.table('orders').count())
```

### Resultado

Mensaje de log con pedidos_procesados=8; el formato depende del entorno.

## Para recordar

Registra contexto sin almacenar credenciales ni PII innecesaria.

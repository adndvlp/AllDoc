---
titulo: Custom Hook
orden: 20
busqueda:
  - Custom Hook
  - Extensiones y APIs
  - Crear un hook que lee una conexión
plantilla: curso
---

## Explicación

Un hook personalizado centraliza acceso a un servicio y configuración de conexiones.

## Ejemplo [1] · Crear un hook que lee una conexión

```python
from airflow.sdk import BaseHook
class MiHook(BaseHook):
    def __init__(self, conn_id):
        super().__init__()
        self.conn_id = conn_id
    def host(self):
        return self.get_connection(self.conn_id).host
@task
def ver():
    return MiHook("ventas_pg").host()
ver()
```

Requiere una conexión registrada; no devuelve contraseña.

### Resultado

Retorna el host configurado de ventas_pg.

## Para recordar

No abras conexiones durante __init__ de un operator.

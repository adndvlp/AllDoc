---
titulo: OpenTelemetry
orden: 70
busqueda:
  - telemetry
  - tracing
  - instrumentor
plantilla: curso
---

## Explicación

La instrumentación permite registrar trazas de operaciones de base de datos con OpenTelemetry.

## Ejemplo [1] · Instrumentar el conector

```python
from mysql.connector.opentelemetry.instrumentation import MySQLInstrumentor
instrumentor = MySQLInstrumentor()
instrumentor.instrument()
try:
    with abrir() as cnx, cnx.cursor() as cur:
        cur.execute("SELECT 1")
        print(cur.fetchall())
finally:
    instrumentor.uninstrument()
```

### Resultado

[(1,)]; con proveedor y exportador configurados se generan trazas según la configuración.

## Para recordar

Configura un proveedor/exportador para visualizar trazas; evita exportar secretos.

## Nota

Instala mysql-connector-python[telemetry] y configura OpenTelemetry según la documentación oficial.

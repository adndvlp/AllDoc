---
titulo: Spark Connect
orden: 10
busqueda:
  - Spark Connect
  - conectar con un servidor de prueba
  - spark connect
plantilla: curso
---

## Explicación

Spark Connect separa cliente Python y servidor Spark mediante un protocolo remoto basado en gRPC y Protocol Buffers. El servidor ejecuta los planes de DataFrame.

## Ejemplo [1] · Conectar con un servidor de prueba

```python
from pyspark.sql import SparkSession
remote_spark = SparkSession.builder.remote("sc://localhost:15002").getOrCreate()
remote_spark.range(3).show()
```

### Resultado

id=0,1,2 si el servidor está activo.

## Para recordar

No requiere acceder directamente a la JVM del servidor ni expone RDD/SparkContext como Spark clásico.

## Nota

Ejemplo externo: iniciar un servidor Spark Connect compatible, instalar dependencias cliente y ejecutar en un proceso separado sin la sesión clásica preparada.

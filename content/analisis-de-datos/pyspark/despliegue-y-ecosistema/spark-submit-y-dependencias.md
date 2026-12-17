---
titulo: spark-submit y dependencias
orden: 20
busqueda:
  - spark-submit y dependencias
  - lanzar un script de prueba
  - despliegue y ecosistema
plantilla: curso
---

## Explicación

spark-submit lanza aplicaciones y configura master, recursos, paquetes JVM y archivos Python. En modo cluster el driver se ejecuta en infraestructura del cluster según el gestor.

## Ejemplo [1] · Lanzar un script de prueba

```bash
spark-submit --master "local[2]" job.py
```

### Resultado

El script imprime el resultado definido en job.py y finaliza.

## Para recordar

Las dependencias Python deben estar disponibles también para los workers.

## Nota

Crea job.py con: from pyspark.sql import SparkSession; s=SparkSession.builder.getOrCreate(); print(s.range(3).count()); s.stop(). Resultado: 3. Ejecutar en terminal, no en Python.

---
titulo: "Fuentes y sinks: Kafka y archivos"
orden: 40
busqueda:
  - "Fuentes y sinks: Kafka y archivos"
  - leer valores de kafka como texto
  - structured streaming
plantilla: curso
---

## Explicación

Kafka proporciona mensajes con key, value y metadatos; los archivos permiten lectura incremental con esquema fijo. Los sinks escriben archivos, Kafka u otros destinos compatibles.

## Ejemplo [1] · Leer valores de Kafka como texto

```python
stream = spark.readStream.format("kafka").option("kafka.bootstrap.servers",brokers).option("subscribe",topic).load()
stream.selectExpr("CAST(value AS STRING) AS message").printSchema()
```

### Resultado

message string; las filas dependen de los mensajes al iniciar la consulta.

## Para recordar

Kafka requiere conector, brokers y gestión de offsets; value suele ser binario.

## Nota

Ejemplo externo: define brokers y topic de prueba e instala spark-sql-kafka para la versión Spark/Scala correspondiente.

---
titulo: Session windows
orden: 90
busqueda:
  - Session windows
  - definir sesión de actividad
  - structured streaming
plantilla: curso
---

## Explicación

`session_window` crea grupos de eventos por intervalos de inactividad, con una duración de separación fija o derivada de una expresión.

## Ejemplo [1] · Definir sesión de actividad

```python
s=spark.readStream.format("rate").load().withColumn("customer_id",F.col("value")%2)
s.groupBy("customer_id",F.session_window("timestamp","5 minutes")).count().printSchema()
```

### Resultado

customer_id, session_window (start/end) y count.

## Para recordar

Una sesión puede crecer al recibir nuevos eventos; la finalización depende de watermark y modo de salida.

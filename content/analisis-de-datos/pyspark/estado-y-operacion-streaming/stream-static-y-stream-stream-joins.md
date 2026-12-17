---
titulo: Stream-static y stream-stream joins
orden: 20
busqueda:
  - Stream-static y stream-stream joins
  - enriquecer un flujo con clientes
  - estado y operacion streaming
plantilla: curso
---

## Explicación

Una unión stream-static enriquece eventos con una tabla fija. Una stream-stream requiere mantener estado y, para acotarlo según el tipo de join, condiciones temporales y watermarks.

## Ejemplo [1] · Enriquecer un flujo con clientes

```python
s = spark.readStream.format("rate").load().select((F.col("value")%5+1).cast("int").alias("customer_id"))
s.join(customers,"customer_id","inner").printSchema()
```

### Resultado

customer_id, name, country y signup_date; los eventos reciben atributos al ejecutar la consulta.

## Para recordar

El soporte de outer joins y modos de salida depende de la operación.

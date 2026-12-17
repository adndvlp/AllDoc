---
titulo: ORC, Avro y compresión
orden: 30
busqueda:
  - ORC
  - Avro y compresión
  - guardar en orc
  - escritura de datos
plantilla: curso
---

## Explicación

ORC y Parquet almacenan datos por columnas; Avro por registros. El codec de compresión es una opción del formato.

## Ejemplo [1] · Guardar en ORC

```python
p = str(base / "orc_out")
orders.write.mode("overwrite").option("compression","snappy").orc(p)
print(spark.read.orc(p).count())
```

### Resultado

6 filas.

## Para recordar

Avro requiere que el módulo spark-avro correspondiente esté disponible.

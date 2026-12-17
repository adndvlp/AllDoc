---
titulo: Schema enforcement y evolution
orden: 50
busqueda:
  - schema mismatch
  - mergeSchema
  - schema evolution
plantilla: curso
---

## Explicación

Enforcement rechaza escrituras que no cumplen el esquema. Evolution permite cambios compatibles explícitos, como añadir una columna nueva en una escritura autorizada.

## Ejemplo [1] · Agregar una columna controladamente

```python
base = spark.table('orders').select('order_id')
base.write.format('delta').mode('overwrite').saveAsTable('lab_evolve')
base.limit(1).withColumn('source', F.lit('web')).write.option('mergeSchema','true').mode('append').saveAsTable('lab_evolve')
spark.table('lab_evolve').printSchema()
```

### Resultado

El esquema incluye order_id y source; las filas previas tienen source=NULL.

## Para recordar

No actives evolución global solo para ocultar errores de origen.

## Nota

Importa F según Datos compartidos; esta copia tiene una fila añadida intencionadamente.

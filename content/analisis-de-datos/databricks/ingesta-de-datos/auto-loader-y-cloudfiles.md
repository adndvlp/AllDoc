---
titulo: Auto Loader y cloudFiles
orden: 40
busqueda:
  - auto loader
  - cloudFiles
  - schemaLocation
  - availableNow
plantilla: curso
---

## Explicación

Auto Loader detecta archivos nuevos en almacenamiento de objetos con la fuente cloudFiles. Usa un esquema conocido o una ubicación para inferir y evolucionar el esquema.

## Ejemplo [1] · Ingerir los CSV de práctica de forma incremental

```python
base=f'/Volumes/{spark.catalog.currentCatalog()}/alldoc_lab/lab_files'
s=(spark.readStream.format('cloudFiles').option('cloudFiles.format','csv').option('header',True)
   .schema(spark.table('orders').schema).load(base+'/orders_csv'))
q=(s.writeStream.option('checkpointLocation',base+'/ck_auto').trigger(availableNow=True).toTable('lab_auto'))
q.awaitTermination()
```

La fuente cloudFiles descubre archivos y el checkpoint conserva el progreso entre ejecuciones.

### Resultado

8 filas en lab_auto en la primera ejecución con checkpoint y destino nuevos.

## Para recordar

Mantén checkpoints separados por flujo y destino.

## Nota

Requiere compute compatible con streaming; no borres solo el checkpoint para repetir.

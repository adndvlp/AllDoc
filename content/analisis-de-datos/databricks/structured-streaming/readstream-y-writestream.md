---
titulo: readStream y writeStream
orden: 20
busqueda:
  - readStream
  - writeStream
  - start
  - toTable
plantilla: curso
---

## Explicación

readStream define la fuente y writeStream configura destino, modo y trigger. start o toTable inicia la consulta.

## Ejemplo [1] · Procesar una fuente finita con AvailableNow

```python
base=f'/Volumes/{spark.catalog.currentCatalog()}/alldoc_lab/lab_files'
s=spark.readStream.schema(spark.table('orders').schema).option('header',True).csv(base+'/orders_csv')
q=s.writeStream.option('checkpointLocation',base+'/ck_stream').trigger(availableNow=True).toTable('lab_stream')
q.awaitTermination()
```

### Resultado

8 filas en destino nuevo; la consulta termina al procesar los archivos disponibles.

## Para recordar

Llama stop en pruebas continuas.

## Nota

Prepara los CSV de la ficha Ingesta; usa checkpoint y destino nuevos para primera prueba.

---
titulo: Ingesta de datos
orden: 10
busqueda:
  - ingestion
  - extract
  - batch
  - incremental
plantilla: curso
---

## Explicación

La ingesta incorpora datos de sistemas externos al lakehouse, en batch o de manera incremental. Conserva metadatos de origen para rastrear errores.

## Ejemplo [1] · Preparar una fuente de laboratorio

```python
catalogo=spark.catalog.currentCatalog()
ruta=f'/Volumes/{catalogo}/alldoc_lab/lab_files/orders_csv'
spark.table('orders').write.mode('overwrite').option('header',True).csv(ruta)
```

### Resultado

Se crean archivos CSV con encabezado que contienen los 8 pedidos.

## Para recordar

Ingestar no es lo mismo que transformar.

## Nota

Requiere el volumen lab_files y WRITE VOLUME; solo reemplaza el directorio de práctica indicado.

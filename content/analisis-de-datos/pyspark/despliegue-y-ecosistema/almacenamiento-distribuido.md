---
titulo: Almacenamiento distribuido
orden: 30
busqueda:
  - Almacenamiento distribuido
  - consultar archivo en almacenamiento remoto
  - despliegue y ecosistema
plantilla: curso
---

## Explicación

HDFS, S3, ADLS y GCS requieren conectores, credenciales y URIs adecuados. El catálogo y Hive Metastore gestionan metadatos, no necesariamente los datos físicos.

## Ejemplo [1] · Consultar archivo en almacenamiento remoto

```python
df = spark.read.parquet(remote_path)
df.printSchema()
```

### Resultado

El esquema del dataset remoto si existe y se tienen permisos.

## Para recordar

Una ruta local del driver puede no existir en workers remotos.

## Nota

Ejemplo externo: define remote_path con URI real (hdfs://, s3a://, abfss:// o gs://), configura el conector y la identidad autorizada.

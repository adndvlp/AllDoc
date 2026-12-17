---
titulo: "Object storage: S3, GCS y Azure Blob"
orden: 40
busqueda:
  - "Object storage: S3, GCS y Azure Blob"
  - Integraciones y providers
  - Subir un archivo a S3 de prueba
plantilla: curso
---

## Explicación

Almacenan archivos accesibles desde procesos distintos; Airflow puede orquestar transferencias mediante hooks y operators.

## Ejemplo [1] · Subir un archivo a S3 de prueba

```python
@task
def subir():
    from airflow.providers.amazon.aws.hooks.s3 import S3Hook
    S3Hook(aws_conn_id="mi_s3").load_file(filename="/tmp/alldoc_airflow/orders.csv", key="alldoc/orders.csv", bucket_name="bucket-de-prueba", replace=True)
subir()
```

Sustituye el bucket; requiere provider amazon y permisos de escritura. GCS usa google y Azure Blob microsoft-azure.

### Resultado

El objeto alldoc/orders.csv aparece en el bucket real configurado.

## Para recordar

Pasa URIs y no el contenido completo del archivo por XCom.

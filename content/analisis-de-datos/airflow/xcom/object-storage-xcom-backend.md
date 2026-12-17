---
titulo: Object Storage XCom Backend
orden: 50
busqueda:
  - Object Storage XCom Backend
  - XCom y almacenamiento de resultados
  - Configurar almacenamiento híbrido
plantilla: curso
---

## Explicación

Permite guardar XCom que supera un umbral en almacenamiento de objetos y mantener una referencia en la base de metadatos.

## Ejemplo [1] · Configurar almacenamiento híbrido

```text
AIRFLOW__CORE__XCOM_BACKEND=airflow.providers.common.io.xcom.backend.XComObjectStorageBackend
AIRFLOW__COMMON_IO__XCOM_OBJECTSTORAGE_PATH=s3://mi_s3@bucket-de-prueba/xcom
AIRFLOW__COMMON_IO__XCOM_OBJECTSTORAGE_THRESHOLD=1048576
```

Son variables de configuración para los componentes, no código de una tarea.

### Resultado

Los valores serializados mayores al umbral se almacenan externamente si el backend y el acceso funcionan.

## Para recordar

Configura el backend, la conexión y políticas de retención antes de enviar datos.

## Nota

Requiere common-io, amazon, conexión mi_s3 y bucket real; sustituye nombres.

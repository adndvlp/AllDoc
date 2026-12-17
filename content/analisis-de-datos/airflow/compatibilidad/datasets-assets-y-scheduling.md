---
titulo: Datasets, Assets y scheduling
orden: 30
busqueda:
  - Datasets, Assets y scheduling
  - Compatibilidad Airflow 2 y 3
  - Comparar identidades de datos
plantilla: curso
---

## Explicación

Datasets era el nombre de la programación por datos en Airflow 2; Airflow 3 usa Assets y amplía capacidades de eventos.

## Ejemplo [1] · Comparar identidades de datos

```python
# Airflow 2.10:
# from airflow.datasets import Dataset
# ventas = Dataset("s3://bucket/ventas.csv")
# Airflow 3:
from airflow.sdk import Asset
ventas = Asset("s3://bucket/ventas.csv")
```

Adapta también productores y consumidores al migrar.

### Resultado

La declaración crea una identidad de datos, no un archivo en S3.

## Para recordar

Revisa schedule y timetable durante migraciones, no solo los nombres de clases.

---
titulo: Airflow y Azure Data Factory
orden: 30
busqueda:
  - Airflow
  - ADF
  - orchestration
  - DatabricksRunNowOperator
plantilla: curso
---

## Explicación

Airflow y ADF orquestan procesos externos y pueden iniciar jobs o notebooks Databricks. Lakeflow Jobs también puede gestionar dependencias internas.

## Ejemplo [1] · Lanzar un job desde un orquestador

1. Configura la conexión Databricks con identidad autorizada.
2. Define una tarea que ejecute el job de laboratorio por su ID.
3. Espera el resultado y registra el run_id.

### Resultado

El orquestador informa éxito o fallo de la ejecución real del job.

## Para recordar

Un orquestador no reemplaza las transformaciones de Spark.

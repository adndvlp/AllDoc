---
titulo: API Python pyspark.pipelines y DAG
orden: 30
busqueda:
  - dp
  - "@dp.table"
  - "@dp.materialized_view"
  - DAG
plantilla: curso
---

## Explicación

El módulo pyspark.pipelines (dp) permite declarar datasets mediante decoradores; las lecturas generan relaciones que forman un DAG de dependencias.

## Ejemplo [1] · Declarar una tabla derivada

```python
from pyspark import pipelines as dp
@dp.materialized_view
def lab_pipeline_completed():
    return spark.table('<catalogo>.alldoc_lab.orders').filter("status='completed'")
```

### Resultado

Al ejecutar el pipeline se publica un resultado de 6 filas.

## Para recordar

Una función decorada debe devolver un DataFrame; no ejecutar write ni collect dentro.

## Nota

Usa un archivo Python del pipeline y sustituye \<catalogo>; la API antigua dlt es heredada.

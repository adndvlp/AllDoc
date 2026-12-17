---
titulo: pandas y Parquet
orden: 60
busqueda:
  - pandas y Parquet
  - Integraciones y providers
  - Exportar pedidos completados a Parquet
plantilla: curso
---

## Explicación

Una tarea Python puede transformar un lote pequeño con pandas y escribir un formato de archivo.

## Ejemplo [1] · Exportar pedidos completados a Parquet

```python
@task
def exportar():
    import pandas as pd
    df = pd.read_csv("/tmp/alldoc_airflow/orders.csv")
    salida = "/tmp/alldoc_airflow/completed.parquet"
    df[df.status == "completed"].to_parquet(salida, index=False)
    return salida
exportar()
```

Requiere pandas y pyarrow compatibles; archivo local de laboratorio.

### Resultado

Parquet con cuatro filas y seis columnas.

## Para recordar

Instala las librerías en el entorno de ejecución y persiste el archivo fuera de XCom.

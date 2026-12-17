---
titulo: AIRFLOW_HOME y configuración
orden: 20
busqueda:
  - AIRFLOW_HOME y configuración
  - Instalación y entorno
  - Localizar el directorio de DAGs
plantilla: curso
---

## Explicación

AIRFLOW_HOME determina el directorio base del entorno; airflow.cfg y variables de entorno controlan su comportamiento.

## Ejemplo [1] · Localizar el directorio de DAGs

```bash
airflow config get-value core dags_folder
```

El valor efectivo puede diferir de AIRFLOW_HOME/dags.

### Resultado

Ruta del directorio dags del laboratorio.

## Para recordar

Mantén el mismo AIRFLOW_HOME en todas las terminales.

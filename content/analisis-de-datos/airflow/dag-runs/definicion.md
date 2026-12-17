---
titulo: DAG Runs, intervalos y backfill
orden: 10
busqueda:
  - Definición
  - DAG Runs, intervalos y backfill
  - Crear una ejecución manual
plantilla: curso
---

## Explicación

Un DAG Run es una ejecución concreta del flujo, manual, programada o iniciada por un evento.

## Ejemplo [1] · Crear una ejecución manual

```bash
airflow dags trigger alldoc_ejemplo
```

Usa el ID real del archivo y activa el DAG.

### Resultado

Se crea un run nuevo si el DAG existe; el scheduler gestiona sus tareas.

## Para recordar

Identifica un run por dag_id y run_id, no por la hora a la que lo miras.

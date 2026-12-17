---
titulo: DAG Processor y serialización
orden: 30
busqueda:
  - DAG Processor y serialización
  - Arquitectura y componentes
  - Comprobar un DAG importado
plantilla: curso
---

## Explicación

El procesador importa los archivos de DAGs y genera representaciones que otros componentes pueden consultar.

## Ejemplo [1] · Comprobar un DAG importado

```bash
airflow dags list
airflow dags list-import-errors
```

La importación no equivale a una ejecución de sus tareas.

### Resultado

El DAG aparece y no tiene errores si su código es válido.

## Para recordar

El código al nivel superior se ejecuta durante el parsing, no solo al lanzar una tarea.

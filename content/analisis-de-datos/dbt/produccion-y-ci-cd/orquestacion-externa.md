---
titulo: Orquestación externa
orden: 60
busqueda:
  - Orquestación externa
  - Encadenar tareas en un worker con proyecto y perfil preparados
plantilla: curso
---

## Explicación

Airflow, Dagster y Prefect coordinan ingestión, transformaciones y publicación como tareas.

## Ejemplo [1] · Encadenar tareas en un worker con proyecto y perfil preparados

```bash
dbt source freshness && dbt build
```

Propagar códigos de salida y no publicar reportes si falla dbt.

### Resultado

build se ejecuta solo si freshness devuelve código 0; un orquestador puede ejecutar ambas como tareas dependientes.

## Para recordar

Propagar códigos de salida y no publicar reportes si falla dbt.

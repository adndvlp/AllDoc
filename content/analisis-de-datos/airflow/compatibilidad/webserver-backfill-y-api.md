---
titulo: Webserver, backfill y API
orden: 40
busqueda:
  - Webserver, backfill y API
  - Compatibilidad Airflow 2 y 3
  - Inspeccionar comandos de Airflow 3
plantilla: curso
---

## Explicación

Airflow 3 usa API Server, REST API v2 y un nuevo sistema de backfill; Airflow 2 tiene comandos y rutas distintos.

## Ejemplo [1] · Inspeccionar comandos de Airflow 3

```bash
airflow api-server --help
airflow backfill create --help
```

En Airflow 2.10, consulta airflow webserver y airflow dags backfill; API /api/v1.

### Resultado

Muestra opciones del API Server y backfill de Airflow 3.

## Para recordar

Comprueba help y no ejecutes comandos administrativos antiguos a ciegas.

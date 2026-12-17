---
titulo: AIRFLOW_CONN_*
orden: 40
busqueda:
  - AIRFLOW_CONN_*
  - Hooks, Connections y secretos
  - Definir una conexión local de prueba
plantilla: curso
---

## Explicación

Una variable AIRFLOW_CONN_\<ID> puede resolver una conexión sin crearla en la base de metadatos.

## Ejemplo [1] · Definir una conexión local de prueba

```bash
export AIRFLOW_CONN_LOCAL_FS='{"conn_type":"fs","extra":{"path":"/tmp/alldoc_airflow"}}'
```

Define la variable antes de arrancar los procesos que la necesitan.

### Resultado

FileSensor con fs_conn_id=local_fs puede resolver esa ruta.

## Para recordar

El identificador se escribe en mayúsculas en el nombre de la variable.

## Nota

No uses credenciales reales en el historial de shell.

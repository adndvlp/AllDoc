---
titulo: PostgresHook
orden: 30
busqueda:
  - PostgresHook
  - Hooks, Connections y secretos
  - Recuperar un escalar
plantilla: curso
---

## Explicación

Expone métodos para ejecutar SQL o recuperar filas de PostgreSQL.

## Ejemplo [1] · Recuperar un escalar

```python
@task
def consultar():
    from airflow.providers.postgres.hooks.postgres import PostgresHook
    return PostgresHook(postgres_conn_id="ventas_pg").get_first("SELECT 42")[0]
consultar()
```

get_first recupera la primera fila.

### Resultado

Retorna 42 si la conexión está configurada.

## Para recordar

Crea el hook dentro de la tarea.

## Nota

Requiere provider postgres.

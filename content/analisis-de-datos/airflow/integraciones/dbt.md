---
titulo: dbt
orden: 70
busqueda:
  - dbt
  - Integraciones y providers
  - Construir modelos de ventas
plantilla: curso
---

## Explicación

Airflow puede ejecutar dbt para transformar datos en el warehouse y ordenar la ejecución con otras fuentes.

## Ejemplo [1] · Construir modelos de ventas

```python
BashOperator(task_id="dbt_build", bash_command="set -e; dbt build --project-dir /opt/dbt/ventas --select tag:ventas")
```

Requiere dbt, adapter, proyecto, perfil y tag reales; sustituye la ruta.

### Resultado

Se ejecutan modelos y pruebas seleccionados; si dbt devuelve un código de error la tarea falla.

## Para recordar

El proyecto dbt y sus credenciales deben existir en el entorno que ejecuta el comando.

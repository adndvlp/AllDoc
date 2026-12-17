---
titulo: Autenticación de automatización y SDK
orden: 70
busqueda:
  - Databricks SDK
  - REST API
  - OAuth M2M
  - PAT
plantilla: curso
---

## Explicación

CLI, SDK y REST automatizan operaciones; OAuth M2M con service principals es una opción para procesos no interactivos.

## Ejemplo [1] · Listar jobs desde Python

```python
from databricks.sdk import WorkspaceClient
w=WorkspaceClient()
for job in w.jobs.list(limit=5):
    print(job.job_id,job.settings.name)
```

### Resultado

Se muestran IDs y nombres de jobs visibles para la identidad; puede no haber ninguno.

## Para recordar

No reutilices una credencial personal como dependencia de producción.

## Nota

Instala databricks-sdk y configura autenticación unificada fuera del código.

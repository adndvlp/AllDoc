---
titulo: Configuración declarativa
orden: 30
busqueda:
  - Configuración declarativa
  - Dynamic DAG Generation
  - Generar nodos desde configuración
plantilla: curso
---

## Explicación

Una lista, JSON o YAML local puede representar parámetros de DAGs sin duplicar código.

## Ejemplo [1] · Generar nodos desde configuración

```python
config = [{"pais": "MX", "activo": True}, {"pais": "ES", "activo": False}]
for item in config:
    if item["activo"]:
        EmptyOperator(task_id=f"procesar_{item['pais'].lower()}")
```

La misma idea puede utilizar un archivo local versionado junto al DAG.

### Resultado

Solo se crea procesar_mx.

## Para recordar

Valida la configuración y no la consultes en una API durante parsing.

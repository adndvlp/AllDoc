---
titulo: Identificadores y tags
orden: 30
busqueda:
  - Identificadores y tags
  - Definir un DAG
  - Etiquetar un flujo
plantilla: curso
---

## Explicación

dag_id identifica el flujo, task_id identifica una tarea y tags permite clasificar DAGs.

## Ejemplo [1] · Etiquetar un flujo

```python
# En el encabezado del DAG:
# tags=["ventas", "diario"], description="Reporte de ventas"
job = EmptyOperator(task_id="cargar_pedidos")
```

job solo es la variable Python que apunta a la tarea.

### Resultado

La tarea se llama cargar_pedidos; al configurar tags aparecen filtros de catálogo.

## Para recordar

No confundas el nombre de una variable Python con el task_id.

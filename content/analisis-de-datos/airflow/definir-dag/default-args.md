---
titulo: Default args
orden: 40
busqueda:
  - Default args
  - Definir un DAG
  - Compartir una política de reintentos
plantilla: curso
---

## Explicación

default_args aporta valores comunes a las tareas que no los sobrescriben.

## Ejemplo [1] · Compartir una política de reintentos

```python
# En el encabezado del DAG:
# default_args={"retries": 2, "retry_delay": timedelta(minutes=5)}
a = EmptyOperator(task_id="a")
b = EmptyOperator(task_id="b", retries=0)
```

Los argumentos comentados deben añadirse al constructor DAG.

### Resultado

a hereda dos reintentos; b no reintenta.

## Para recordar

Un parámetro explícito de la tarea tiene prioridad.

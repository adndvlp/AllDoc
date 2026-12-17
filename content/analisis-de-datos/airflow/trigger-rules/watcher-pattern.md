---
titulo: Watcher pattern
orden: 90
busqueda:
  - Watcher pattern
  - Trigger rules y ramas
  - Propagar un fallo aunque termine la limpieza
plantilla: curso
---

## Explicación

Una tarea hoja con one_failed y fallo explícito permite conservar el fallo del run cuando hay tareas de limpieza con all_done.

## Ejemplo [1] · Propagar un fallo aunque termine la limpieza

```python
@task(retries=0)
def trabajo():
    raise ValueError("error")
@task(trigger_rule="one_failed", retries=0)
def watcher():
    raise RuntimeError("Pipeline fallido")
a = trabajo()
b = EmptyOperator(task_id="limpiar", trigger_rule="all_done")
a >> b
[a,b] >> watcher()
```

El watcher protege contra el estado engañoso de las hojas.

### Resultado

limpiar termina success y watcher failed; el DAG Run falla.

## Para recordar

Conecta el watcher a todas las tareas cuyo fallo deba detectar.

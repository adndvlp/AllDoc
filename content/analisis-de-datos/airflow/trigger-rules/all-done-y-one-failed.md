---
titulo: All done y one failed
orden: 20
busqueda:
  - All done y one failed
  - Trigger rules y ramas
  - Registrar el final incluso con error
plantilla: curso
---

## Explicación

all_done espera a que terminen todos los antecedentes; one_failed permite reaccionar ante un fallo sin esperar a todos.

## Ejemplo [1] · Registrar el final incluso con error

```python
@task(retries=0)
def falla():
    raise ValueError("error")
falla() >> EmptyOperator(task_id="registrar", trigger_rule="all_done")
```

Un nodo hoja exitoso con all_done puede ocultar el fallo del DAG Run; aplica el patrón watcher cuando corresponda.

### Resultado

registrar se ejecuta aunque falla esté failed.

## Para recordar

No uses all_done para publicar datos cuya validación falló.

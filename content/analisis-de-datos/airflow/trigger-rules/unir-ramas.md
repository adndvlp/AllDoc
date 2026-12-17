---
titulo: Unir ramas
orden: 50
busqueda:
  - Unir ramas
  - Trigger rules y ramas
  - Publicar después de una decisión
plantilla: curso
---

## Explicación

none_failed_min_one_success permite converger cuando no hubo fallos y al menos una rama se ejecutó con éxito.

## Ejemplo [1] · Publicar después de una decisión

```python
@task.branch
def elegir():
    return "mx"
a = EmptyOperator(task_id="mx")
b = EmptyOperator(task_id="es")
fin = EmptyOperator(task_id="fin", trigger_rule="none_failed_min_one_success")
elegir() >> [a,b] >> fin
```

La unión no exige que ambas ramas tengan éxito.

### Resultado

mx y fin terminan success; es queda skipped.

## Para recordar

Las ramas skipped no bloquean esta regla.

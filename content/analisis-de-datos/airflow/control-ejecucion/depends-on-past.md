---
titulo: Depends on past
orden: 50
busqueda:
  - Depends on past
  - Control de ejecución y recuperación
  - Evitar saltar una carga histórica
plantilla: curso
---

## Explicación

Exige que la instancia anterior de la misma tarea cumpla la condición histórica requerida.

## Ejemplo [1] · Evitar saltar una carga histórica

```python
# En el encabezado: schedule="@daily", catchup=True
EmptyOperator(task_id="cargar", depends_on_past=True)
```

Para observarlo sustituye EmptyOperator por una tarea que falle en un día controlado.

### Resultado

Si falla la instancia anterior, la siguiente puede quedar bloqueada.

## Para recordar

No es una dependencia hacia otra tarea del mismo run.

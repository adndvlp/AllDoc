---
titulo: TaskFlow API
orden: 10
busqueda:
  - Definición
  - TaskFlow API
  - Contar pedidos
plantilla: curso
---

## Explicación

@task transforma una función Python en una tarea y representa su retorno mediante XComArg.

## Ejemplo [1] · Contar pedidos

```python
@task
def contar():
    with open("/tmp/alldoc_airflow/orders.csv") as f:
        return len(list(csv.DictReader(f)))
contar()
```

El archivo solo se abre en tiempo de ejecución.

### Resultado

La tarea devuelve 5 al ejecutarse.

## Para recordar

Llamar a la función decorada durante el parsing construye una tarea; no ejecuta su cuerpo.

---
titulo: "@dag"
orden: 20
busqueda:
  - "@dag"
  - Definir un DAG
  - Crear un DAG con decorador
plantilla: curso
---

## Explicación

El decorador convierte una función que construye tareas en una fábrica de DAGs.

## Ejemplo [1] · Crear un DAG con decorador

```python
@dag(dag_id="ventas_decorador", schedule=None, start_date=pendulum.datetime(2026,9,1,tz="UTC"), catchup=False)
def ventas():
    EmptyOperator(task_id="inicio")
ventas()
```

Código de nivel superior después de los imports compartidos, fuera del with.

### Resultado

Se registra ventas_decorador.

## Para recordar

Invoca la función decorada para crear el DAG.

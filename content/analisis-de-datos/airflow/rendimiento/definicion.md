---
titulo: Rendimiento y buenas prácticas
orden: 10
busqueda:
  - Definición
  - Rendimiento y buenas prácticas
  - Mover lectura de archivo a ejecución
plantilla: curso
---

## Explicación

Optimizar Airflow implica limitar trabajo innecesario en parsing, scheduling y ejecución, sin trasladar grandes datasets por el orquestador.

## Ejemplo [1] · Mover lectura de archivo a ejecución

```python
@task
def leer():
    return Path("/tmp/alldoc_airflow/orders.csv").stat().st_size
leer()
```

La lectura no ocurre en cada importación del archivo DAG.

### Resultado

Se devuelve el tamaño en bytes cuando corre la tarea.

## Para recordar

Mide antes de aumentar recursos o modificar límites.

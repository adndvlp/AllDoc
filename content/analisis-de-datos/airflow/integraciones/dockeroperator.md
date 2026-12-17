---
titulo: DockerOperator
orden: 100
busqueda:
  - DockerOperator
  - Integraciones y providers
  - Ejecutar un cálculo aislado
plantilla: curso
---

## Explicación

Ejecuta una tarea dentro de una imagen Docker.

## Ejemplo [1] · Ejecutar un cálculo aislado

```python
from airflow.providers.docker.operators.docker import DockerOperator
DockerOperator(task_id="contenedor", image="python:3.11-slim", command=["python", "-c", "print(2+3)"], mount_tmp_dir=False)
```

Requiere provider docker, daemon autorizado e imagen disponible.

### Resultado

El log del contenedor imprime 5.

## Para recordar

El daemon Docker y el montaje de archivos deben ser accesibles y seguros.

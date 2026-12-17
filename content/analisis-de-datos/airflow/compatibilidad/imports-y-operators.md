---
titulo: Imports y operators
orden: 20
busqueda:
  - Imports y operators
  - Compatibilidad Airflow 2 y 3
  - Comparar imports de tareas y BashOperator
plantilla: curso
---

## Explicación

Airflow 2.10 emplea airflow.decorators y módulos clásicos; en 3 se recomienda airflow.sdk y providers standard para operadores comunes.

## Ejemplo [1] · Comparar imports de tareas y BashOperator

```python
# Airflow 2.10:
# from airflow.decorators import dag, task
# from airflow.operators.bash import BashOperator
# Airflow 3:
from airflow.sdk import dag, task
from airflow.providers.standard.operators.bash import BashOperator
```

El bloque es de nivel superior; descomenta solo la variante de tu entorno.

### Resultado

En Airflow 3 con provider standard se importan las clases de la variante activa.

## Para recordar

Migra imports y revisa parámetros eliminados.

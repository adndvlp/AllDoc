---
titulo: ExternalPythonOperator
orden: 80
busqueda:
  - ExternalPythonOperator
  - Operators
  - Ejecutar un cálculo con otro intérprete
plantilla: curso
---

## Explicación

Usa un intérprete Python de un entorno previamente existente.

## Ejemplo [1] · Ejecutar un cálculo con otro intérprete

```python
from airflow.providers.standard.operators.python import ExternalPythonOperator
import sys
def calcular():
    print(2 + 3)
ExternalPythonOperator(task_id="externo", python=sys.executable, python_callable=calcular)
```

sys.executable usa el intérprete del laboratorio para probar la mecánica; sustituye la ruta por la de otro entorno para aislar dependencias.

### Resultado

El log imprime 5.

## Para recordar

El entorno externo debe existir en el worker.

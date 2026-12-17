---
titulo: PythonVirtualenvOperator y ExternalPythonOperator
orden: 60
busqueda:
  - PythonVirtualenvOperator y ExternalPythonOperator
  - Operators
  - Aislar una dependencia
plantilla: curso
---

## Explicación

Permiten ejecutar una función con dependencias distintas del entorno principal, creando un entorno o usando uno existente.

## Ejemplo [1] · Aislar una dependencia

```python
from airflow.providers.standard.operators.python import PythonVirtualenvOperator
def version():
    import decimal
    print(decimal.Decimal("1.20"))
PythonVirtualenvOperator(task_id="aislado", python_callable=version, requirements=[], system_site_packages=False)
```

ExternalPythonOperator utiliza la ruta python de un entorno ya preparado.

### Resultado

El log muestra 1.20 desde un entorno aislado.

## Para recordar

Importa dentro de la función las bibliotecas que necesita ese entorno.

## Nota

Requiere virtualenv y permisos de creación de entornos.

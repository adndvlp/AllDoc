---
titulo: Extensiones y APIs
orden: 10
busqueda:
  - Definición
  - Extensiones y APIs
  - Crear un operator de negocio pequeño
plantilla: curso
---

## Explicación

Airflow permite ampliar comportamiento con clases y mecanismos públicos, en lugar de modificar el núcleo.

## Ejemplo [1] · Crear un operator de negocio pequeño

```python
from airflow.sdk import BaseOperator
class MostrarTotal(BaseOperator):
    def __init__(self, total, **kwargs):
        super().__init__(**kwargs)
        self.total = total
    def execute(self, context):
        self.log.info("Total: %s", self.total)
        return self.total
MostrarTotal(task_id="mostrar", total=3000)
```

Para reutilizarlo, mueve la clase a un módulo importable; execute se llama en tiempo de ejecución.

### Resultado

Retorna 3000 y lo registra en logs.

## Para recordar

Reutiliza un provider existente si cubre la necesidad.

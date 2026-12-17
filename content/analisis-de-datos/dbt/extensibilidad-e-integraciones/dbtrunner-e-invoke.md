---
titulo: dbtRunner e invoke()
orden: 20
busqueda:
  - dbtRunner e invoke()
  - Ejecutar un build desde Python
plantilla: curso
---

## Explicación

La API Python de Core permite invocar comandos dbt y examinar su resultado.

## Ejemplo [1] · Ejecutar un build desde Python

```python
from dbt.cli.main import dbtRunner
result = dbtRunner().invoke(['build','--select','fct_orders'])
print(result.success)
if not result.success:
    raise SystemExit(1)
```

No ejecutar varias invocaciones concurrentes en el mismo proceso; usar procesos separados.

### Resultado

True si el modelo y tests seleccionados se construyen; requiere proyecto, perfil y upstream disponibles.

## Para recordar

No ejecutar varias invocaciones concurrentes en el mismo proceso; usar procesos separados.

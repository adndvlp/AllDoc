---
titulo: .output y XComArg
orden: 30
busqueda:
  - .output y XComArg
  - XCom y almacenamiento de resultados
  - Combinar operator clásico y TaskFlow
plantilla: curso
---

## Explicación

.output de un operator representa el XCom de retorno; XComArg permite referenciarlo antes de ejecutarse.

## Ejemplo [1] · Combinar operator clásico y TaskFlow

```python
def obtener():
    return 4
a = PythonOperator(task_id="obtener", python_callable=obtener)
@task
def duplicar(n):
    return n * 2
duplicar(a.output)
```

El vínculo entre tareas se crea por la referencia al retorno.

### Resultado

duplicar retorna 8.

## Para recordar

Pasa la referencia, no intentes convertirla en valor durante parsing.

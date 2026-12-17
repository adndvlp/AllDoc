---
titulo: Deduplicación
orden: 50
busqueda:
  - Deduplicación
  - Ingeniería de pipelines
  - Conservar una versión por pedido
plantilla: curso
---

## Explicación

Elimina repeticiones a partir de una clave de negocio y una regla de precedencia.

## Ejemplo [1] · Conservar una versión por pedido

```python
@task
def deduplicar():
    filas = [{"id":101,"version":1,"amount":800}, {"id":101,"version":2,"amount":850}]
    unicos = {}
    for r in sorted(filas, key=lambda x: x["version"]):
        unicos[r["id"]] = r
    return list(unicos.values())
deduplicar()
```

Este microdataset incluye dos versiones deliberadamente.

### Resultado

Una fila: id 101, versión 2, amount 850.

## Para recordar

Define qué registro gana antes de eliminar duplicados.

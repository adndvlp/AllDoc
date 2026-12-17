---
titulo: Mapped TaskGroups
orden: 70
busqueda:
  - Mapped TaskGroups
  - Dynamic Task Mapping
  - Validar y procesar por país
plantilla: curso
---

## Explicación

Un grupo de tareas puede expandirse para ejecutar varias etapas por cada entrada.

## Ejemplo [1] · Validar y procesar por país

```python
@task
def validar(pais):
    return pais.lower()
@task
def publicar(pais):
    print(pais)
@task_group
def flujo(pais):
    publicar(validar(pais))
flujo.expand(pais=["MX", "ES"])
```

No uses if sobre el argumento mapeado durante la construcción del grupo.

### Resultado

Cada país tiene validación y publicación; se imprimen mx y es.

## Para recordar

Cada instancia del grupo mantiene sus dependencias internas.

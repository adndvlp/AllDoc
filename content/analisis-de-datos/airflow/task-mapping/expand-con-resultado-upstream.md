---
titulo: expand con resultado upstream
orden: 20
busqueda:
  - expand con resultado upstream
  - Dynamic Task Mapping
  - Descubrir lotes durante ejecución
plantilla: curso
---

## Explicación

Una tarea puede devolver una lista que determine el número de instancias de otra tarea.

## Ejemplo [1] · Descubrir lotes durante ejecución

```python
@task
def descubrir():
    return ["2026-09-01", "2026-09-02"]
@task
def procesar(dia):
    print(dia)
procesar.expand(dia=descubrir())
```

Con una lista vacía la tarea mapeada queda skipped.

### Resultado

El scheduler crea dos instancias cuando descubrir termina.

## Para recordar

Usa una lista o diccionario serializable de tamaño controlado.

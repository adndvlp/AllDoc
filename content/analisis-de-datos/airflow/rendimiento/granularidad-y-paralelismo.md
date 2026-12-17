---
titulo: Granularidad y paralelismo
orden: 30
busqueda:
  - Granularidad y paralelismo
  - Rendimiento y buenas prácticas
  - Agrupar trabajo por lote
plantilla: curso
---

## Explicación

Demasiadas tareas pequeñas aumentan costos de scheduling y metadatos; tareas enormes reducen aislamiento y recuperación.

## Ejemplo [1] · Agrupar trabajo por lote

```python
@task
def lote(ids):
    return len(ids)
lote.expand(ids=[[101,102],[103,104,105]])
```

No metas datasets masivos en XCom; aquí solo hay cinco identificadores.

### Resultado

Dos instancias retornan 2 y 3 en lugar de crear cinco tareas individuales.

## Para recordar

Elige una unidad de trabajo que permita reintentar sin repetir demasiado.

---
titulo: Serialización
orden: 60
busqueda:
  - Serialización
  - XCom y almacenamiento de resultados
  - Retornar metadatos simples
plantilla: curso
---

## Explicación

Los valores compartidos deben poder serializarse y reconstruirse por Airflow; tipos simples son los más portables.

## Ejemplo [1] · Retornar metadatos simples

```python
@task
def meta():
    return {"filas": 5, "archivo": "orders.csv"}
meta()
```

Evita retornar conexiones abiertas, cursores o archivos.

### Resultado

XCom contiene los metadatos del lote.

## Para recordar

Prefiere listas, diccionarios y escalares.

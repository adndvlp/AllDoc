---
titulo: Particionamiento de datos
orden: 60
busqueda:
  - Particionamiento de datos
  - Ingeniería de pipelines
  - Crear ruta diaria de destino
plantilla: curso
---

## Explicación

Separa datasets por fecha u otra dimensión para limitar la lectura, escritura y recuperación.

## Ejemplo [1] · Crear ruta diaria de destino

```python
@task
def ruta(dia):
    return f"ventas/dt={dia}/orders.parquet"
ruta("2026-09-01")
```

El ejemplo crea la ruta, no el archivo.

### Resultado

Retorna ventas/dt=2026-09-01/orders.parquet.

## Para recordar

Usa una partición derivada del lote, no de la hora actual.

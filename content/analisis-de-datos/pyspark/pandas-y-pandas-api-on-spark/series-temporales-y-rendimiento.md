---
titulo: Series temporales y rendimiento
orden: 40
busqueda:
  - Series temporales y rendimiento
  - consultar configuración de índice
  - pandas y pandas api on spark
plantilla: curso
---

## Explicación

resample, rolling y expanding permiten calcular por frecuencia o ventana; el coste depende del índice y del plan de Spark. get_option y set_option consultan o ajustan opciones.

## Ejemplo [1] · Consultar configuración de índice

```python
import pyspark.pandas as ps
print(ps.get_option("compute.default_index_type"))
```

### Resultado

El tipo de índice predeterminado de la versión/configuración; normalmente distributed-sequence.

## Para recordar

Ordenar globalmente o utilizar un índice secuencial puede provocar shuffle; evita recolectar datos grandes.

## Nota

Requiere dependencias de pandas API on Spark y configuración ANSI compatible.

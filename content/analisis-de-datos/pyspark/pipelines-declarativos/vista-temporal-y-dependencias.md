---
titulo: Vista temporal y dependencias
orden: 40
busqueda:
  - Vista temporal y dependencias
  - declarar limpieza intermedia
  - pipelines declarativos
plantilla: curso
---

## Explicación

Una temporary_view declara una consulta intermedia que puede reutilizarse en otros datasets del pipeline; no se publica como tabla persistente.

## Ejemplo [1] · Declarar limpieza intermedia

```python
from pyspark import pipelines as dp
@dp.temporary_view
def clean_orders():
    return spark.read.table("orders_input").where("amount > 0")
```

### Resultado

El grafo incluye clean_orders con 6 filas para los datos compartidos; puede ser consumido por otros nodos del pipeline.

## Para recordar

El motor infiere dependencias por referencias a datasets.

## Nota

Mismo proyecto SDP y tabla de entrada que en la ficha de definición.

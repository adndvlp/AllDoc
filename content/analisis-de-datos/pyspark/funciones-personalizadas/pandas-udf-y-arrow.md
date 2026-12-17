---
titulo: Pandas UDF y Arrow
orden: 20
busqueda:
  - Pandas UDF y Arrow
  - duplicar importes por lotes
  - funciones personalizadas
plantilla: curso
---

## Explicación

`pandas_udf` utiliza Series de pandas o iteradores de lotes; Arrow permite transferir datos en formato columnar.

## Ejemplo [1] · Duplicar importes por lotes

```python
import pandas as pd
@F.pandas_udf("long")
def twice(s: pd.Series) -> pd.Series:
    return s * 2
orders.select("order_id",twice("amount").alias("double")).orderBy("order_id").show(1)
```

### Resultado

101,1000.

## Para recordar

La función debe respetar la cardinalidad y los tipos declarados; requiere pandas y PyArrow.

## Nota

Instala las dependencias SQL opcionales indicadas en el anexo.

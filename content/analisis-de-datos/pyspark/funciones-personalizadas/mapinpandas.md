---
titulo: mapInPandas
orden: 70
busqueda:
  - mapInPandas
  - duplicar valores de cada lote
  - funciones personalizadas
plantilla: curso
---

## Explicación

Procesa un iterador de DataFrames de pandas por lotes y devuelve otro iterador según un esquema explícito.

## Ejemplo [1] · Duplicar valores de cada lote

```python
import pandas as pd
def batches(iterator):
    for pdf in iterator:
        yield pdf.assign(amount=pdf.amount*2)
orders.select("order_id","amount").mapInPandas(batches,"order_id INT, amount INT").orderBy("order_id").show(1)
```

### Resultado

(101,1000).

## Para recordar

No presupongas que un lote contiene todas las filas de una clave.

## Nota

Requiere pandas y PyArrow.

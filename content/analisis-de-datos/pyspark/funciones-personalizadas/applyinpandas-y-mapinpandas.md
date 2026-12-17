---
titulo: applyInPandas y mapInPandas
orden: 30
busqueda:
  - applyInPandas y mapInPandas
  - sumar por cliente con pandas
  - funciones personalizadas
plantilla: curso
---

## Explicación

`applyInPandas` llama una función por grupo después de agrupar; `mapInPandas` procesa un iterador de lotes de pandas.

## Ejemplo [1] · Sumar por cliente con pandas

```python
import pandas as pd
def total(pdf):
    return pd.DataFrame({"customer_id":[int(pdf.customer_id.iloc[0])],"total":[int(pdf.amount.sum())]})
orders.groupBy("customer_id").applyInPandas(total,"customer_id INT, total LONG").orderBy("customer_id").show()
```

### Resultado

(1,700),(2,1000),(3,900).

## Para recordar

Un grupo grande puede agotar memoria; declara el esquema de salida.

## Nota

Requiere import pandas as pd y PyArrow; para este caso groupBy/agg nativo es preferible.

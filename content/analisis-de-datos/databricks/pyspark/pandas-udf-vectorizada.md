---
titulo: Pandas UDF vectorizada
orden: 180
busqueda:
  - pandas_udf
  - pandas
  - Arrow
  - vectorized
plantilla: curso
---

## Explicación

Una pandas UDF recibe Series de pandas y devuelve lotes con tipo declarado. Puede reducir la sobrecarga frente a una UDF fila por fila, aunque las funciones nativas siguen siendo preferibles.

## Ejemplo [1] · Normalizar países en lotes

```python
import pandas as pd
@F.pandas_udf('string')
def normaliza(s: pd.Series) -> pd.Series:
    return s.fillna('UNKNOWN').str.upper()
spark.table('customers').select('customer_id',normaliza('country').alias('pais')).orderBy('customer_id').show()
```

### Resultado

MX, MX, US, US, UNKNOWN en orden de customer_id.

## Para recordar

Mantén el tipo y longitud de salida compatibles con la firma.

## Nota

Requiere pandas, PyArrow y compute con soporte de pandas UDF.

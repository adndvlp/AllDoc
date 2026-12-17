---
titulo: UDF y pandas UDF
orden: 140
busqueda:
  - udf
  - pandas_udf
  - Arrow
plantilla: curso
---

## Explicación

Una UDF aplica lógica propia; una pandas UDF procesa lotes vectorizados mediante Arrow. Las funciones nativas suelen optimizarse mejor.

## Ejemplo [1] · Clasificar una etiqueta personalizada

```python
@F.udf('string')
def etiqueta(s):
    return s.upper() if s else 'UNKNOWN'
spark.table('customers').select('customer_id',etiqueta('country').alias('pais')).orderBy('customer_id').show()
```

### Resultado

Cliente 5 da UNKNOWN; el resto MX o US.

## Para recordar

Prefiere funciones nativas antes de crear una UDF.

## Nota

Requiere soporte de UDF Python; pandas UDF necesita pandas y PyArrow compatibles.

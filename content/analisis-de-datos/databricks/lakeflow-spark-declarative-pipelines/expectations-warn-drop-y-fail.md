---
titulo: "Expectations: warn, drop y fail"
orden: 40
busqueda:
  - expect
  - expect_or_drop
  - expect_or_fail
  - data quality
plantilla: curso
---

## Explicación

Las expectations verifican condiciones de calidad. Pueden registrar incumplimientos, descartar filas inválidas o detener la actualización según la política.

## Ejemplo [1] · Descartar importes negativos

```python
from pyspark import pipelines as dp
@dp.materialized_view
@dp.expect_or_drop('monto_valido','amount >= 0')
def lab_valid_orders():
    return spark.table('<catalogo>.alldoc_lab.orders')
```

### Resultado

8 filas válidas; una fila de prueba negativa sería descartada y registrada en métricas.

## Para recordar

Elige la política según criticidad y conserva datos rechazados si se necesitan auditar.

## Nota

Archivo de pipeline Databricks; expectations son extensiones de Lakeflow.

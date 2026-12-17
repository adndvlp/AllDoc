---
titulo: StructType, StructField y tipos
orden: 30
busqueda:
  - schema
  - StructType
  - StructField
  - DecimalType
plantilla: curso
---

## Explicación

Un esquema explícito declara tipos y nulabilidad de las columnas y evita depender de inferencia de datos.

## Ejemplo [1] · Construir un DataFrame de importes

```python
from pyspark.sql.types import StructType, StructField, IntegerType, DecimalType
from decimal import Decimal
schema = StructType([StructField('id',IntegerType(),False),StructField('amount',DecimalType(10,2),True)])
spark.createDataFrame([(1,Decimal('12.50'))],schema).show()
```

### Resultado

Una fila id=1, amount=12.50.

## Para recordar

No uses float para importes monetarios exactos.

---
titulo: Profiling y errores
orden: 60
busqueda:
  - Profiling y errores
  - identificar una columna inexistente
  - recursos y observabilidad
plantilla: curso
---

## Explicación

El profiling identifica coste CPU o memoria de código Python; los errores de análisis suelen indicar columnas o tipos incorrectos.

## Ejemplo [1] · Identificar una columna inexistente

```python
from pyspark.errors import AnalysisException
try:
    orders.select("missing").show()
except AnalysisException as e:
    print(e.getCondition())
```

### Resultado

UNRESOLVED_COLUMN.WITH_SUGGESTION (o clase equivalente según resolución).

## Para recordar

Lee la clase de excepción, no solo el texto del stack trace.

## Nota

Para perfilar UDF en Spark 4.x, consulta spark.sql.pyspark.udf.profiler y spark.profile; no son un sustituto de Spark UI.

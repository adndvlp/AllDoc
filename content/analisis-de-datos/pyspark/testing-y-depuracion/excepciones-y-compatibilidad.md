---
titulo: Excepciones y compatibilidad
orden: 40
busqueda:
  - Excepciones y compatibilidad
  - consultar versiones
  - testing y depuracion
plantilla: curso
---

## Explicación

PySparkException agrupa errores de PySpark; AnalysisException indica problemas de análisis, PythonException fallos de código Python remoto y StreamingQueryException fallos de streaming.

## Ejemplo [1] · Consultar versiones

```python
import sys, pyspark
print(sys.version.split()[0],pyspark.__version__,spark.version)
```

### Resultado

Versiones instaladas de Python, cliente PySpark y servidor Spark; en la instalación local de referencia Spark y PySpark son 4.1.0.

## Para recordar

Comprueba versión y clase de error antes de aplicar una solución de otra versión.

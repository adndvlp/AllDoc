---
titulo: UDTF y TVF
orden: 40
busqueda:
  - UDTF y TVF
  - generar filas desde una udtf
  - funciones personalizadas
plantilla: curso
---

## Explicación

Las funciones tabulares devuelven filas, no un valor escalar. Una UDTF define lógica personalizada; una TVF expone operaciones tabulares como range.

## Ejemplo [1] · Generar filas desde una UDTF

```python
from pyspark.sql.functions import udtf
@udtf(returnType="n INT")
class Expand:
    def eval(self, n: int):
        for i in range(n):
            yield (i,)
Expand(F.lit(3)).orderBy("n").show()
```

### Resultado

0,1,2.

## Para recordar

Una UDTF puede devolver cero, una o muchas filas por llamada.

## Nota

UDTF de Python disponible desde Spark 3.5; consulta compatibilidad de Arrow y Connect en la versión instalada.

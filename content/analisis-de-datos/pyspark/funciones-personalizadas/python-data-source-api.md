---
titulo: Python Data Source API
orden: 60
busqueda:
  - Python Data Source API
  - registrar una fuente mínima
  - funciones personalizadas
plantilla: curso
---

## Explicación

Permite registrar lectores/escritores personalizados en Python mediante DataSource, DataSourceReader y contratos de partición.

## Ejemplo [1] · Registrar una fuente mínima

```python
from pyspark.sql.datasource import DataSource, DataSourceReader, InputPartition
class DemoReader(DataSourceReader):
    def partitions(self):
        return [InputPartition(0)]
    def read(self, partition):
        yield (1,)
class DemoSource(DataSource):
    @classmethod
    def name(cls):
        return "alldoc_demo"
    def schema(self):
        return "id INT"
    def reader(self, schema):
        return DemoReader()
spark.dataSource.register(DemoSource)
spark.read.format("alldoc_demo").load().show()
```

### Resultado

Una fila id=1.

## Para recordar

Usa una fuente integrada si existe; la fuente personalizada declara esquema y forma de lectura.

## Nota

API incorporada en Spark 4.0; fuentes reales deben definir particiones, opciones y manejo de errores.

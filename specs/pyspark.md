> Las fichas se editan en [content/analisis-de-datos/pyspark](../content/analisis-de-datos/pyspark). Este archivo conserva los datos y las fuentes de la versión 1.

# PySpark

**Clave** `pyspark`

**Área** Análisis de datos e Ingeniería de datos (ubicación propuesta para AllDoc).

**Resumen** API de Python para Apache Spark: consulta, transformación, análisis y procesamiento distribuido de datos.

**Alcance** Temario integral acordado: SparkSession, arquitectura, DataFrame API, SQL, esquemas, entrada/salida, calidad, agregaciones, joins, ventanas, estadísticas, tipos complejos, UDFs, rendimiento, RDDs, ETL, testing, despliegue, streaming, pandas API on Spark, Spark Connect, pipelines declarativos y MLlib. Incluye fundamentos y funcionalidades avanzadas; no pretende catalogar cada símbolo de la API ni afirmar que todos sean exigidos en una entrevista junior.

**Entorno** Apache Spark / PySpark **4.1.0**, Python 3.10 o superior compatible con esa versión, Java 17 o superior compatible con Spark, sesión clásica local. Se fija esta versión para que las fichas no dependan de la documentación `latest`. Los ejemplos de Connect, catálogos externos, Kafka, SDP y plataformas requieren entornos separados. En Spark 3.x algunas APIs no existen (por ejemplo `try_cast` como método Column, `mergeInto`, `groupingSets` y Python Data Source API son de 4.0; SDP de 4.1). Consultar las fuentes antes de trasladarlos a otra versión. No se ha ejecutado PySpark en el entorno de elaboración: las salidas son **resultados esperados**, no capturas de ejecución. Se propone ejecutar cada ficha en un intérprete o notebook con Spark, no en el editor SQLite de AllDoc.

## Datos compartidos

El catálogo contiene **42 grupos y 222 fichas**.

Instala PySpark en un entorno virtual. Las fichas que usan pandas, Arrow, Connect o MLlib pueden necesitar extras opcionales; no instales una versión de Java/Python incompatible. Para ejecutar SDP sigue su guía específica.

```bash
python -m pip install "pyspark==4.1.0"
# Si necesitas las interfaces opcionales de pandas, SQL/Arrow y ML:
python -m pip install "pyspark[sql,pandas_on_spark,ml]==4.1.0"
```

Ejecuta la preparación una vez en un proceso nuevo. `base` es un directorio temporal local exclusivo. No apunta a datos reales. Cada ejemplo empieza con estos DataFrames, salvo que indique otra preparación. Las relaciones son lógicas: Spark no impone claves primarias o foráneas a estos DataFrames. Las fechas son ficticias. `amount` se expresa en unidades monetarias enteras para facilitar la práctica; en producción usa un tipo decimal adecuado. Los resultados enumeran filas sin garantizar orden si el ejemplo no usa `orderBy`. `F` contiene funciones de Spark, `T` tipos, y `Window` especificaciones de ventana.

```python
from datetime import date, datetime
from decimal import Decimal
from pathlib import Path
import tempfile
from pyspark.sql import SparkSession, Row, Window
from pyspark.sql import functions as F, types as T

base = Path(tempfile.mkdtemp(prefix="alldoc-pyspark-"))
spark = (
    SparkSession.builder.master("local[2]").appName("AllDoc")
    .config("spark.sql.session.timeZone", "UTC")
    .config("spark.sql.shuffle.partitions", "4")
    .config("spark.sql.ansi.enabled", "true")
    .config("spark.sql.caseSensitive", "false")
    .config("spark.sql.adaptive.enabled", "true")
    .config("spark.sql.cbo.enabled", "false")
    .config("spark.sql.warehouse.dir", str(base / "warehouse"))
    .getOrCreate()
)

customers = spark.createDataFrame([
    (1, "Ana", "MX", date(2026, 7, 1)),
    (2, "Luis", "MX", date(2026, 7, 5)),
    (3, "Marta", "ES", date(2026, 8, 1)),
    (4, "Diego", None, date(2026, 8, 10)),
    (5, "Sofia", "ES", date(2026, 8, 12)),
], "customer_id INT, name STRING, country STRING, signup_date DATE")

orders = spark.createDataFrame([
    (101, 1, 500, date(2026, 8, 1), "completed", None),
    (102, 1, 200, date(2026, 8, 2), "completed", "SAVE"),
    (103, 2, 700, date(2026, 8, 2), "completed", None),
    (104, 3, 100, date(2026, 9, 1), "completed", None),
    (105, 2, 300, date(2026, 9, 2), "cancelled", "SAVE"),
    (106, 3, 800, date(2026, 9, 3), "completed", "VIP"),
], "order_id INT, customer_id INT, amount INT, order_date DATE, status STRING, coupon STRING")

products = spark.createDataFrame([
    (1, "Monitor", "Electronics"),
    (2, "Desk", "Furniture"),
    (3, "Mouse", "Electronics"),
], "product_id INT, product_name STRING, category STRING")

items = spark.createDataFrame([
    (1,101,1,1,300), (2,101,3,2,100), (3,102,2,1,200),
    (4,103,1,2,350), (5,104,3,1,100), (6,105,2,1,300),
    (7,106,2,2,400),
], "item_id INT, order_id INT, product_id INT, quantity INT, unit_price INT")

leads = spark.createDataFrame([
    (1,"ana@demo.test","ads"), (2,"luis@demo.test","web"),
    (3,"ana@demo.test","web"), (4,"marta@demo.test","ads"),
], "lead_id INT, email STRING, source STRING")

nested = spark.createDataFrame([
    (1,["vip","new","vip"],{"MX":2},(1,"Ana")),
    (2,[],{"ES":1},(2,"Luis")),
], "id INT, tags ARRAY<STRING>, stock MAP<STRING,INT>, person STRUCT<id:INT,name:STRING>")

ml_data = spark.createDataFrame([
    (float(x),float(2*x),float(x>=4)) for x in range(1,7)
], "x DOUBLE, target DOUBLE, label DOUBLE")

# Archivos pequeños para ejemplos de lectura y streaming.
(base / "sample.csv").write_text("id,amount\n1,100\n2,200\n", encoding="utf-8")
(base / "sample.json").write_text('{"id":1,"amount":100}\n{"id":2,"amount":200}\n', encoding="utf-8")
(base / "events").mkdir()
(base / "events" / "batch1.json").write_text((base / "sample.json").read_text(), encoding="utf-8")
orders.write.mode("overwrite").parquet(str(base / "orders.parquet"))

for name, df in [("customers",customers),("orders",orders),("products",products),("items",items),("leads",leads)]:
    df.createOrReplaceTempView(name)
```

Relaciones: `customers.customer_id` → `orders.customer_id`; `orders.order_id` → `items.order_id`; `products.product_id` → `items.product_id`. Un cliente puede tener varios pedidos, y un pedido varias líneas. Los clientes 4 y 5 no tienen pedidos; el cliente 4 no tiene país. El pedido 105 está cancelado; 102 y 103 comparten fecha. La suma total es 2600; la suma de completados es 2300. En los detalles, `quantity * unit_price` concuerda con el importe de cada pedido. Los correos repetidos se encuentran en `leads` y los datos anidados en `nested`.

Los ejemplos de escritura crean nombres y subdirectorios de prueba propios. Para reiniciar ejemplos stateful, usa otra sesión y otro directorio temporal, salvo que el objetivo sea recuperar un checkpoint. No uses `overwrite` sobre datos ajenos. Para terminar, ejecuta `spark.stop()` una sola vez.


## Fuentes

Referencias oficiales de Apache Spark, fijadas en la versión 4.1.0 salvo los proyectos externos. La sintaxis de los ejemplos es propia y las salidas se derivan de los datos compartidos. Las páginas de API enlazadas contienen firmas, parámetros, compatibilidad con Connect y etiquetas de versión introducida/cambiada.

- [Instalación de PySpark 4.1.0](https://spark.apache.org/docs/4.1.0/api/python/getting_started/install.html): requisitos de Python, Java y extras.
- [API Reference](https://spark.apache.org/docs/4.1.0/api/python/reference/): módulos públicos, clases, catálogos, tipos, lectores, escritores y funciones.
- [Guía de Spark SQL y DataFrames](https://spark.apache.org/docs/4.1.0/sql-programming-guide.html): DataFrame API y SQL, semántica de ejecución.
- [DataFrame API](https://spark.apache.org/docs/4.1.0/api/python/reference/pyspark.sql/dataframe.html): selección, filtros, acciones, joins, agrupación y operaciones de conjuntos.
- [Funciones de Spark SQL](https://spark.apache.org/docs/4.1.0/api/python/reference/pyspark.sql/functions.html): funciones escalares, agregadas, de texto, fechas, JSON, ventanas y tipos complejos.
- [Window](https://spark.apache.org/docs/4.1.0/api/python/reference/pyspark.sql/api/pyspark.sql.Window.html): especificaciones, marcos por filas y rangos.
- [Fuentes de datos SQL](https://spark.apache.org/docs/4.1.0/sql-data-sources.html): CSV, JSON, Parquet, ORC, Avro, JDBC, carga y escritura.
- [MERGE INTO](https://spark.apache.org/docs/4.1.0/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrame.mergeInto.html): escritura por coincidencia en proveedores compatibles.
- [Optimización de Spark SQL](https://spark.apache.org/docs/4.1.0/sql-performance-tuning.html): caché, particiones, estadísticas, hints, AQE y skew.
- [RDD Programming Guide](https://spark.apache.org/docs/4.1.0/rdd-programming-guide.html): SparkContext, RDD, acciones, lineage, broadcast y accumulators.
- [Configuración](https://spark.apache.org/docs/4.1.0/configuration.html) y [Monitoring](https://spark.apache.org/docs/4.1.0/monitoring.html): recursos, Spark UI, event logs, History Server.
- [Guía de Structured Streaming](https://spark.apache.org/docs/4.1.0/streaming/index.html): fuentes, modos, triggers, watermarks, joins, estado, recuperación y garantías.
- [transformWithStateInPandas](https://spark.apache.org/docs/4.1.0/api/python/reference/pyspark.sql/api/pyspark.sql.GroupedData.transformWithStateInPandas.html): interfaz de estado personalizado y ejemplo completo.
- [Pandas API on Spark](https://spark.apache.org/docs/4.1.0/api/python/tutorial/pandas_on_spark/index.html): DataFrame, Series, índices, conversión y rendimiento.
- [Guía de MLlib](https://spark.apache.org/docs/4.1.0/ml-guide.html): preparación, pipelines, modelos, evaluación, tuning y persistencia.
- [Spark Connect](https://spark.apache.org/docs/4.1.0/spark-connect-overview.html): cliente-servidor y compatibilidad.
- [Spark Declarative Pipelines](https://spark.apache.org/docs/4.1.0/declarative-pipelines-programming-guide.html): decoradores, tablas de streaming, vistas, flows y CLI.
- [Guía de migración SQL](https://spark.apache.org/docs/4.1.0/sql-migration-guide.html): cambios de comportamiento y compatibilidad entre versiones.
- [Submitting Applications](https://spark.apache.org/docs/4.1.0/submitting-applications.html): spark-submit, dependencias y modos de despliegue.
- [Delta Lake](https://docs.delta.io/), [Apache Iceberg](https://iceberg.apache.org/docs/latest/) y [Apache Hudi](https://hudi.apache.org/docs/overview): formatos de tablas externos, operaciones y requisitos propios.
- [Apache Airflow](https://airflow.apache.org/docs/): orquestación externa; no forma parte de PySpark.

// Generado desde specs/databricks.md por scripts/prepare-databricks-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/databricks/pyspark/definicion",
    "remember": "Un DataFrame no es una lista local de Python.",
    "note": "En notebooks Databricks, spark suele estar disponible; usa las importaciones del anexo.",
    "examples": [
      {
        "id": "databricks/pyspark/definicion/1",
        "title": "Cargar pedidos desde el catálogo",
        "language": "python",
        "code": "df = spark.table('orders')\ndf.show(2)",
        "hint": "",
        "textOutput": "Se muestran dos filas (sin garantizar su orden).",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/pyspark/rdd-transformations-y-actions",
    "remember": "filter no ejecuta por sí solo; count sí.",
    "note": "Las APIs RDD no están soportadas en todos los entornos, como Spark Connect/serverless; usa DataFrames cuando sea posible.",
    "examples": [
      {
        "id": "databricks/pyspark/rdd-transformations-y-actions/1",
        "title": "Contar pedidos completados",
        "language": "python",
        "code": "completos = spark.table('orders').filter(F.col('status') == 'completed')\nprint(completos.count())",
        "hint": "",
        "textOutput": "6.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/pyspark/structtype-structfield-y-tipos",
    "remember": "No uses float para importes monetarios exactos.",
    "examples": [
      {
        "id": "databricks/pyspark/structtype-structfield-y-tipos/1",
        "title": "Construir un DataFrame de importes",
        "language": "python",
        "code": "from pyspark.sql.types import StructType, StructField, IntegerType, DecimalType\nfrom decimal import Decimal\nschema = StructType([StructField('id',IntegerType(),False),StructField('amount',DecimalType(10,2),True)])\nspark.createDataFrame([(1,Decimal('12.50'))],schema).show()",
        "hint": "",
        "textOutput": "Una fila id=1, amount=12.50.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/pyspark/lectura-y-escritura",
    "remember": "Overwrite reemplaza datos: úsalo solo en destinos previstos.",
    "examples": [
      {
        "id": "databricks/pyspark/lectura-y-escritura/1",
        "title": "Guardar una copia filtrada",
        "language": "python",
        "code": "spark.table('orders').filter(\"status='completed'\").write.format('delta').mode('overwrite').saveAsTable('lab_py_write')\nprint(spark.table('lab_py_write').count())",
        "hint": "",
        "textOutput": "6 filas.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/pyspark/select-selectexpr-y-alias",
    "remember": "Una expresión Spark no se evalúa como un valor Python individual.",
    "examples": [
      {
        "id": "databricks/pyspark/select-selectexpr-y-alias/1",
        "title": "Mostrar identificador y monto",
        "language": "python",
        "code": "spark.table('orders').select(F.col('order_id').alias('id'),'amount').orderBy('id').show(2)",
        "hint": "",
        "textOutput": "(101,100.00), (102,200.00).",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/pyspark/filter-where-isin-y-between",
    "remember": "Usa & y | con paréntesis en expresiones Column; no and/or de Python.",
    "examples": [
      {
        "id": "databricks/pyspark/filter-where-isin-y-between/1",
        "title": "Filtrar importes en un rango",
        "language": "python",
        "code": "spark.table('orders').filter((F.col('status')=='completed') & F.col('amount').between(100,200)).select('order_id').orderBy('order_id').show()",
        "hint": "",
        "textOutput": "101, 102, 105, 107, 108.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/pyspark/withcolumn-rename-y-drop",
    "remember": "Los DataFrames son inmutables; guarda el nuevo resultado.",
    "examples": [
      {
        "id": "databricks/pyspark/withcolumn-rename-y-drop/1",
        "title": "Calcular el monto con descuento",
        "language": "python",
        "code": "d = spark.table('orders').withColumn('neto',F.round(F.col('amount')*F.lit(0.9),2)).withColumnRenamed('order_id','id').drop('coupon_code')\nd.select('id','neto').orderBy('id').show(2)",
        "hint": "",
        "textOutput": "(101,90.00), (102,180.00).",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/pyspark/groupby-y-agg",
    "remember": "agg permite varias métricas por grupo.",
    "examples": [
      {
        "id": "databricks/pyspark/groupby-y-agg/1",
        "title": "Calcular gasto por cliente",
        "language": "python",
        "code": "(spark.table('orders').filter(\"status='completed'\").groupBy('customer_id')\n .agg(F.sum('amount').alias('total'),F.count('*').alias('n')).orderBy('customer_id').show())",
        "hint": "Las dos expresiones dentro de agg calculan la suma y el número de filas para cada cliente.",
        "textOutput": "(1,300,2), (2,450,2), (3,100,1), (4,100,1).",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/pyspark/join-union-y-unionbyname",
    "remember": "Comprueba claves duplicadas y nombres de columnas.",
    "examples": [
      {
        "id": "databricks/pyspark/join-union-y-unionbyname/1",
        "title": "Relacionar pedidos con nombres",
        "language": "python",
        "code": "(spark.table('orders').join(spark.table('customers'),'customer_id','inner')\n .select('order_id','name').orderBy('order_id').show(2))",
        "hint": "",
        "textOutput": "(101,Ana), (102,Ana).",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/pyspark/nulos-y-deduplicacion",
    "remember": "No uses dropDuplicates para elegir el evento más reciente sin regla de orden.",
    "examples": [
      {
        "id": "databricks/pyspark/nulos-y-deduplicacion/1",
        "title": "Completar países faltantes",
        "language": "python",
        "code": "spark.table('customers').fillna({'country':'Unknown'}).select('customer_id','country').orderBy('customer_id').show()",
        "hint": "",
        "textOutput": "Cliente 5 pasa a Unknown; los demás conservan su país.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/pyspark/when-otherwise-y-cast",
    "remember": "Sin otherwise, una condición no satisfecha produce NULL.",
    "examples": [
      {
        "id": "databricks/pyspark/when-otherwise-y-cast/1",
        "title": "Clasificar montos",
        "language": "python",
        "code": "(spark.table('orders').withColumn('nivel',F.when(F.col('amount')>=200,'alto').otherwise('normal'))\n .select('order_id','nivel').orderBy('order_id').show())",
        "hint": "",
        "textOutput": "102 y 104 son alto; el resto normal.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/pyspark/window-partitionby-y-orderby",
    "remember": "El orden de Window no garantiza el orden de salida.",
    "examples": [
      {
        "id": "databricks/pyspark/window-partitionby-y-orderby/1",
        "title": "Numerar pedidos de cada cliente",
        "language": "python",
        "code": "from pyspark.sql.window import Window\nw=Window.partitionBy('customer_id').orderBy('order_date','order_id')\n(spark.table('orders').withColumn('n',F.row_number().over(w)).select('customer_id','order_id','n').orderBy('customer_id','n').show())",
        "hint": "La partición lógica por customer_id reinicia el número de pedido; la fecha y el ID determinan el orden.",
        "textOutput": "Ana: 101→1, 102→2, 103→3; cada otro cliente reinicia en 1.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/pyspark/arrays-structs-maps-y-explode",
    "remember": "Una expansión puede aumentar la cantidad de filas.",
    "examples": [
      {
        "id": "databricks/pyspark/arrays-structs-maps-y-explode/1",
        "title": "Desplegar dos productos",
        "language": "python",
        "code": "spark.createDataFrame([(1,[10,20])],['id','productos']).select('id',F.explode('productos').alias('product_id')).orderBy('product_id').show()",
        "hint": "",
        "textOutput": "(1,10), (1,20).",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/pyspark/udf-y-pandas-udf",
    "remember": "Prefiere funciones nativas antes de crear una UDF.",
    "note": "Requiere soporte de UDF Python; pandas UDF necesita pandas y PyArrow compatibles.",
    "examples": [
      {
        "id": "databricks/pyspark/udf-y-pandas-udf/1",
        "title": "Clasificar una etiqueta personalizada",
        "language": "python",
        "code": "@F.udf('string')\ndef etiqueta(s):\n    return s.upper() if s else 'UNKNOWN'\nspark.table('customers').select('customer_id',etiqueta('country').alias('pais')).orderBy('customer_id').show()",
        "hint": "",
        "textOutput": "Cliente 5 da UNKNOWN; el resto MX o US.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/pyspark/repartition-y-coalesce",
    "remember": "No uses coalesce(1) sistemáticamente en grandes datasets.",
    "note": "La cantidad efectiva de particiones puede depender del plan; no se usan APIs RDD.",
    "examples": [
      {
        "id": "databricks/pyspark/repartition-y-coalesce/1",
        "title": "Reducir particiones antes de una salida pequeña",
        "language": "python",
        "code": "d=spark.table('orders').repartition(4).coalesce(2)\nprint(d.count())",
        "hint": "",
        "textOutput": "8: cambia la distribución física, no los registros.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/pyspark/spark-sql-pandas-y-arrow",
    "remember": "Solo convierte a pandas datos suficientemente pequeños.",
    "examples": [
      {
        "id": "databricks/pyspark/spark-sql-pandas-y-arrow/1",
        "title": "Cruzar la API Python y SQL",
        "language": "python",
        "code": "spark.table('orders').createOrReplaceTempView('tmp_orders')\nprint(spark.sql('SELECT COUNT(*) AS n FROM tmp_orders').toPandas()['n'].iloc[0])",
        "hint": "",
        "textOutput": "8.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/pyspark/funciones-de-fecha-y-texto",
    "remember": "Evita bucles Python para transformaciones columnares.",
    "examples": [
      {
        "id": "databricks/pyspark/funciones-de-fecha-y-texto/1",
        "title": "Extraer año y mes del pedido",
        "language": "python",
        "code": "spark.table('orders').select('order_id',F.date_format('order_date','yyyy-MM').alias('mes')).orderBy('order_id').show(2)",
        "hint": "",
        "textOutput": "101 y 102 pertenecen a 2026-08.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/pyspark/pandas-udf-vectorizada",
    "remember": "Mantén el tipo y longitud de salida compatibles con la firma.",
    "note": "Requiere pandas, PyArrow y compute con soporte de pandas UDF.",
    "examples": [
      {
        "id": "databricks/pyspark/pandas-udf-vectorizada/1",
        "title": "Normalizar países en lotes",
        "language": "python",
        "code": "import pandas as pd\n@F.pandas_udf('string')\ndef normaliza(s: pd.Series) -> pd.Series:\n    return s.fillna('UNKNOWN').str.upper()\nspark.table('customers').select('customer_id',normaliza('country').alias('pais')).orderBy('customer_id').show()",
        "hint": "",
        "textOutput": "MX, MX, US, US, UNKNOWN en orden de customer_id.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  }
];

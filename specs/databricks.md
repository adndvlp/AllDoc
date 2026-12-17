> Las fichas se editan en [content/analisis-de-datos/databricks](../content/analisis-de-datos/databricks). Este archivo conserva los datos y las fuentes de la versión 1.

# Databricks

**Clave** `databricks`

**Área** Análisis de datos · Ingeniería de datos (ubicación propuesta para AllDoc)

**Resumen** Plataforma cloud para consultar, transformar, gobernar, automatizar y servir datos y modelos sobre una arquitectura lakehouse.

**Alcance** Los 27 bloques acordados: arquitectura, Unity Catalog, notebooks, SQL, Delta Lake, PySpark, ingesta, ETL/ELT, Structured Streaming, Lakeflow pipelines y Jobs, optimización, AI/BI, administración, seguridad, federación, Iceberg, Lakebase, calidad, FinOps, SQL y análisis avanzados, DevOps, MLflow, IA generativa, integraciones y arquitectura empresarial. Referencia por conceptos y operaciones, no catálogo exhaustivo de cada función ni de todas las APIs. Ordenado por dependencias; las áreas de administración y servicios especializados amplían el núcleo de análisis e ingeniería.

**Entorno** Databricks con Unity Catalog. Referencia principal: documentación oficial para AWS consultada en noviembre de 2026; la sintaxis general SQL/PySpark se comparte con Azure y GCP, pero infraestructura, disponibilidad, nombres de servicios, requisitos de versión y permisos pueden variar. Usa un SQL Warehouse compatible para SQL, y un notebook Python con Spark para PySpark. Usa compute clásico compatible cuando una API no esté soportada en serverless. Los ejemplos de Lakeflow se ejecutan dentro de un pipeline, los de Jobs en tareas, y los de Lakebase en una conexión PostgreSQL. No se ejecutan en SQLite. Los resultados se presentan como esperados: no se ejecutaron en un workspace real. Las fichas de interfaz describen procedimientos; algunas necesitan recursos, permisos, conectividad o una suscripción adicional. 

## Datos compartidos

Dataset sintético de comercio. `customers` tiene una fila por cliente, `orders` por pedido, `products` por producto y `order_items` por línea de pedido. `customer_id` vincula pedidos y clientes; `order_id` y `product_id` vinculan las líneas. Las claves son únicas en sus tablas de origen, aunque no se declaran constraints informativas en esta preparación. No uses datos personales reales.

#### Preparar el esquema y las tablas

En un catálogo de desarrollo donde tengas permiso para crear esquemas, sustituye `<catalogo>` por su nombre real (sin los signos `< >`). Ejecuta estas sentencias en SQL Editor o celdas SQL de un notebook, una por una si el cliente lo requiere. El esquema debe ser exclusivo para practicar: CREATE OR REPLACE reemplaza las tablas indicadas si ya existen.

```sql
USE CATALOG <catalogo>;
CREATE SCHEMA IF NOT EXISTS alldoc_lab;
USE SCHEMA alldoc_lab;

CREATE OR REPLACE TABLE customers (
  customer_id INT, name STRING, country STRING, signup_date DATE
) USING DELTA;
INSERT INTO customers VALUES
  (1,'Ana','MX',DATE'2026-07-01'),
  (2,'Bruno','MX',DATE'2026-07-15'),
  (3,'Carla','US',DATE'2026-08-01'),
  (4,'Diego','US',DATE'2026-08-15'),
  (5,'Eva',NULL,DATE'2026-09-01');

CREATE OR REPLACE TABLE orders (
  order_id INT, customer_id INT, amount DECIMAL(10,2),
  order_date DATE, status STRING, coupon_code STRING
) USING DELTA;
INSERT INTO orders VALUES
  (101,1,100.00,DATE'2026-08-01','completed','SAVE10'),
  (102,1,200.00,DATE'2026-08-15','completed',NULL),
  (103,1,70.00,DATE'2026-08-20','cancelled',NULL),
  (104,2,300.00,DATE'2026-09-01','completed','SAVE10'),
  (105,2,150.00,DATE'2026-09-05','completed',NULL),
  (106,3,150.00,DATE'2026-09-06','cancelled','WELCOME'),
  (107,3,100.00,DATE'2026-09-08','completed',NULL),
  (108,4,100.00,DATE'2026-09-10','completed',NULL);

CREATE OR REPLACE TABLE products (
  product_id INT, product_name STRING, category STRING, price DECIMAL(10,2)
) USING DELTA;
INSERT INTO products VALUES
  (10,'Monitor','Hardware',100.00),
  (20,'Teclado','Accessories',50.00),
  (30,'Laptop','Hardware',300.00);

CREATE OR REPLACE TABLE order_items (
  item_id INT, order_id INT, product_id INT, quantity INT, unit_price DECIMAL(10,2)
) USING DELTA;
INSERT INTO order_items VALUES
  (1,101,10,1,100.00),
  (2,102,10,1,100.00),
  (9,102,10,1,100.00),
  (3,103,20,1,70.00),
  (4,104,30,1,300.00),
  (5,105,20,3,50.00),
  (6,106,20,3,50.00),
  (7,107,10,1,100.00),
  (8,108,20,2,50.00);
```

Los precios de línea son históricos y pueden diferir del precio actual en `products`. Se incluyen empates de monto, dos pedidos cancelados, tres cupones no nulos y una clienta sin pedidos. El total de líneas por pedido coincide con su monto.

**Resultado esperado** 5 clientes, 8 pedidos, 3 productos y 9 líneas. 6 pedidos completados por 950.00; 2 cancelados por 220.00; todos suman 1170.00. Eva (5) no tiene pedidos. 

#### Preparar un notebook Python

En un notebook conectado a compute compatible, selecciona el mismo catálogo y esquema. Si usas otra sesión, repite este paso. `spark` es la SparkSession preconfigurada en Databricks.

```python
from pyspark.sql import functions as F
from pyspark.sql.window import Window
spark.sql('USE CATALOG <catalogo>')
spark.sql('USE SCHEMA alldoc_lab')
```

**Resultado esperado** `spark.table('orders').count()` devuelve 8. Los ejemplos Python asumen estas importaciones; los que usan un objeto de otra ficha lo indican.

#### Preparar archivos y operaciones de laboratorio

Si necesitas ejemplos de ingesta o streaming, crea el volumen `lab_files` como se explica en Unity Catalog, y los CSV en la ficha de definición de Ingesta. Sustituye los marcadores de catálogo, hostname, rutas o recursos antes de ejecutar. Usa nombres de tablas `lab_` para operaciones que cambian datos; los ejemplos con sufijo `_once` requieren un nombre nuevo cada vez o la eliminación controlada de su copia anterior. No ejecutes operaciones destructivas en tablas de producción. Mantén separados los checkpoints y destinos de cada flujo. Para servicios externos crea primero una instancia de prueba autorizada; no se presupone que existan en tu cuenta.

## Fuentes

Documentación oficial de referencia por tema. Consulta las etiquetas de disponibilidad de cada sentencia o API antes de ejecutar. La documentación de Databricks se actualiza de forma continua; no todos los ejemplos están disponibles en todos los workspaces.

- [Arquitectura y alcance de la plataforma; control y compute planes](https://docs.databricks.com/aws/en/getting-started/high-level-architecture).
- [Lakehouse y arquitectura medallion](https://docs.databricks.com/aws/en/lakehouse).
- [Catálogo de servicios y documentación general (entradas de Jobs, administración, AI/BI, ML, seguridad e integraciones)](https://docs.databricks.com/aws/en).
- [Documentación Azure](https://learn.microsoft.com/azure/databricks/).
- [Documentación GCP](https://docs.databricks.com/gcp/en/).
- [Unity Catalog: buenas prácticas, managed y external](https://docs.databricks.com/aws/en/data-governance/unity-catalog/best-practices).
- [Objetos gobernados, credenciales, conexiones y privilegios](https://docs.databricks.com/aws/en/data-governance/unity-catalog/securable-objects).
- [Control de acceso RBAC y ABAC](https://docs.databricks.com/aws/en/data-governance/unity-catalog/access-control).
- [Row filters y column masks](https://docs.databricks.com/aws/en/data-governance/unity-catalog/filters-and-masks).
- [Volumes y rutas gobernadas](https://docs.databricks.com/aws/en/volumes).
- [Notebooks y magic commands](https://docs.databricks.com/aws/en/notebooks/notebooks-code).
- [Orquestación y reutilización de notebooks](https://docs.databricks.com/aws/en/notebooks/notebook-workflows).
- [Limitaciones de serverless, APIs y compute](https://docs.databricks.com/aws/en/compute/serverless/limitations).
- [Compute de notebooks y SQL Warehouse](https://docs.databricks.com/aws/en/notebooks/notebook-compute).
- [Databricks SQL: referencia de sintaxis DDL/DML, JOIN, ventanas, tipos, parámetros, constraints, COPY INTO](https://docs.databricks.com/aws/en/sql/language-manual).
- [Funciones SQL de fecha, texto, matemáticas, arrays, estadísticas y AI](https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-functions-builtin).
- [CTEs y recursividad](https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-syntax-qry-select-cte).
- [SQL scripting, variables, bloques, procedimientos y handlers](https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-scripting).
- [Delta Lake y transacciones](https://docs.databricks.com/aws/en/delta).
- [Tutorial de tablas Delta, cambios y optimización](https://docs.databricks.com/aws/en/delta/tutorial).
- [Time Travel, history y retención](https://docs.databricks.com/aws/en/tables/history).
- [Change Data Feed](https://docs.databricks.com/aws/en/tables/features/change-data-feed).
- [Liquid clustering](https://docs.databricks.com/aws/en/delta/clustering).
- [OPTIMIZE y Z-ORDER](https://docs.databricks.com/aws/en/delta/optimize).
- [Delta Lake: mantenimiento y predictive optimization](https://docs.databricks.com/aws/en/delta/best-practices).
- [API PySpark (SparkSession, DataFrame, funciones, tipos, Window, UDF, lectura y escritura)](https://spark.apache.org/docs/latest/api/python/).
- [Ingesta mediante SQL y Spark](https://docs.databricks.com/aws/en/ingestion).
- [Auto Loader y cloudFiles](https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader).
- [Auto Loader en producción y AvailableNow](https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/production).
- [ETL, elección entre pipelines y jobs](https://docs.databricks.com/aws/en/data-engineering/choose-etl-approach).
- [Structured Streaming en producción](https://docs.databricks.com/aws/en/structured-streaming/production).
- [Guía de Structured Streaming de Apache Spark](https://spark.apache.org/docs/latest/streaming/index.html).
- [Lakeflow Spark Declarative Pipelines y extensiones específicas](https://docs.databricks.com/aws/en/ldp/concepts/spark-declarative-pipelines).
- [API AUTO CDC y SCD](https://docs.databricks.com/aws/en/ldp/cdc).
- [Buenas prácticas de pipelines y modelado dimensional](https://docs.databricks.com/aws/en/ldp/best-practices).
- [Rendimiento, arquitectura y optimización](https://docs.databricks.com/aws/en/lakehouse-architecture/performance-efficiency/best-practices).
- [Databricks SQL, data warehousing y metric views](https://docs.databricks.com/aws/en/sql).
- [SQL Editor](https://docs.databricks.com/aws/en/sql/user/sql-editor/).
- [Dashboards y modelado de datos](https://docs.databricks.com/aws/en/dashboards/manage/data-modeling).
- [Genie y experiencias de análisis asistido](https://docs.databricks.com/aws/en/genie/).
- [Compute policies y administración](https://docs.databricks.com/aws/en/admin/compute-policies/).
- [Seguridad, privacidad, redes y recuperación](https://docs.databricks.com/aws/en/lakehouse-architecture/security-compliance-and-privacy/best-practices).
- [Lakehouse Federation](https://docs.databricks.com/aws/en/query-federation).
- [Tablas y formatos de Databricks](https://docs.databricks.com/aws/en/tables/).
- [Apache Iceberg en Databricks](https://docs.databricks.com/aws/en/iceberg).
- [Iceberg REST Catalog y acceso externo](https://docs.databricks.com/aws/en/external-access/iceberg).
- [Lakebase: consulta directa y federada](https://docs.databricks.com/aws/en/oltp/projects/query-data).
- [Lakebase: synced tables](https://docs.databricks.com/aws/en/oltp/projects/sync-tables).
- [System tables, retención, auditoría y billing](https://docs.databricks.com/aws/en/admin/system-tables).
- [Funciones espaciales ST](https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-st-geospatial-functions-alpha).
- [Declarative Automation Bundles (antes Asset Bundles)](https://docs.databricks.com/aws/en/dev-tools/bundles).
- [Configuración YAML de bundles](https://docs.databricks.com/aws/en/dev-tools/bundles/settings).
- [CI/CD y pruebas](https://docs.databricks.com/aws/en/dev-tools/ci-cd/flows).
- [Experimentación y registro con MLflow](https://docs.databricks.com/aws/en/mlflow).
- [Model Serving](https://docs.databricks.com/aws/en/machine-learning/model-serving).
- [AI Search (antes Vector Search)](https://docs.databricks.com/aws/en/ai-search/ai-search).
- [Unity Gateway](https://docs.databricks.com/aws/en/unity-gateway/).
- [Agentes y herramientas](https://docs.databricks.com/aws/en/agents).
- [Databricks Apps](https://docs.databricks.com/aws/en/dev-tools/databricks-apps).
- [Arquitecturas de referencia y Lakebase](https://docs.databricks.com/aws/en/lakehouse-architecture/reference).
- [Certificación Data Analyst Associate: alcance orientativo por puesto](https://www.databricks.com/learn/certification/data-analyst-associate).
- [Certificación Data Engineer Associate: alcance orientativo por puesto](https://www.databricks.com/learn/certification/data-engineer-associate).
- [Lakeflow Jobs: tareas, ejecuciones y orquestación](https://docs.databricks.com/aws/en/jobs).
- [Control de flujo de Lakeflow Jobs](https://docs.databricks.com/aws/en/jobs/control-flow).
- [Parámetros de jobs y task values](https://docs.databricks.com/aws/en/jobs/parameters).
- [Data quality monitoring y anomalías](https://docs.databricks.com/aws/en/data-governance/unity-catalog/data-quality-monitoring/).
- [Metric views: referencia semántica](https://docs.databricks.com/aws/en/uc-semantics/metric-views/).
- [SQL Alerts](https://docs.databricks.com/aws/en/sql/user/alerts).
- [SQL Connector for Python y autenticación](https://docs.databricks.com/aws/en/dev-tools/python-sql-connector).

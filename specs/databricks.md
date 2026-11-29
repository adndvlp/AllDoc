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

## Arquitectura y fundamentos

**Clave** `arquitectura-y-fundamentos`

### Definición

**Clave** `definicion`

**Definición** Databricks reúne almacenamiento, cómputo, análisis y gobernanza en una plataforma cloud. El almacenamiento conserva los datos y el cómputo ejecuta las consultas.

**Búsqueda** lakehouse, plataforma, arquitectura

**Para recordar** Los datos y el cómputo tienen ciclos de vida independientes.

#### Identificar los componentes de una consulta

1. Abre Catalog Explorer y localiza `orders`.
2. Abre SQL Editor y selecciona un SQL Warehouse.
3. Ejecuta `SELECT COUNT(*) FROM orders`.

**Resultado esperado** El almacén ejecuta la consulta sobre la tabla registrada; el conteo del dataset es 8.

### Data Lake, Data Warehouse y Lakehouse

**Clave** `data-lake-data-warehouse-y-lakehouse`

**Definición** Un lake almacena archivos de diversos formatos; un warehouse organiza datos para análisis SQL. Un lakehouse combina acceso a archivos con capacidades de tablas, transacciones y análisis.

**Búsqueda** data lake, warehouse, lakehouse, OLAP

**Para recordar** Lakehouse no significa simplemente guardar CSV.

#### Elegir una arquitectura para ventas

1. Conserva archivos de pedidos recibidos en almacenamiento de objetos.
2. Registra una tabla Delta depurada.
3. Consulta la tabla desde SQL.

**Resultado esperado** Los archivos originales se conservan y la tabla analítica puede consultarse sin exportarla a otro warehouse.

### Medallion: Bronze, Silver y Gold

**Clave** `medallion-bronze-silver-y-gold`

**Definición** Bronze conserva lo recibido, Silver aplica reglas de calidad y Gold prepara productos de datos para negocio. Son capas lógicas, no tipos especiales de tabla.

**Búsqueda** bronze silver gold, capas, medallion

**Para recordar** Raw → limpio → consumo.

#### Clasificar los datos de pedidos

1. Bronze: conserva todos los eventos de origen, incluidos duplicados.
2. Silver: valida `order_id`, fecha y monto; conserva una versión por pedido.
3. Gold: agrega ventas completadas por país.

**Resultado esperado** Tres conjuntos con granularidades y responsabilidades diferentes.

### Batch, streaming e incremental

**Clave** `batch-streaming-e-incremental`

**Definición** Batch procesa un conjunto acotado; streaming consume eventos continuamente o en microbatches. Incremental significa procesar cambios en lugar de recomputar todo.

**Búsqueda** batch, streaming, incremental, microbatch

**Para recordar** Incremental no implica ejecución continua.

#### Elegir frecuencia de procesamiento

1. Recibe un CSV de pedidos diario.
2. Programa una ingesta incremental nocturna.
3. Para eventos en tiempo real, usa una fuente de streaming y un checkpoint.

**Resultado esperado** Dos alternativas: una ejecución diaria finita y una consulta que sigue recibiendo eventos.

### Apache Spark: driver y executors

**Clave** `apache-spark-driver-y-executors`

**Definición** El driver coordina el trabajo; los executors procesan particiones. Una acción puede originar jobs, stages separados por dependencias y tasks por partición.

**Búsqueda** spark, driver, executor, workers, jobs stages tasks

**Para recordar** El driver coordina; los executors trabajan sobre particiones.

**Nota** El número de stages y tasks depende del plan y el compute.

#### Observar una acción de Spark

```python
df = spark.table('orders')
print(df.count())
```

**Resultado esperado** 8; en un compute que exponga Spark UI se pueden inspeccionar los jobs y tasks.

### Control plane y compute plane

**Clave** `control-plane-y-compute-plane`

**Definición** El plano de control gestiona servicios y metadatos de plataforma; el de cómputo ejecuta cargas. La ubicación de los recursos depende del cloud y de si se usa serverless o clásico.

**Búsqueda** control plane, compute plane, arquitectura cloud

**Para recordar** No confundir el workspace con los recursos que ejecutan código.

#### Identificar el tipo de cómputo

1. Abre Compute.
2. Identifica un recurso clásico y, si está disponible, uno serverless.
3. Revisa la documentación de arquitectura de tu proveedor.

**Resultado esperado** Queda identificado quién administra la infraestructura y dónde se ejecutan las cargas.

### Almacenamiento cloud y formatos

**Clave** `almacenamiento-cloud-y-formatos`

**Definición** S3, ADLS y GCS almacenan objetos. CSV y JSON suelen servir como intercambio; Parquet es columnar; Avro es un formato binario con esquema; Delta añade un log transaccional sobre archivos de datos.

**Búsqueda** S3, ADLS, GCS, CSV, JSON, Parquet, Avro, Delta

**Para recordar** Formato de archivo y formato de tabla no son lo mismo.

#### Elegir formato para consultas recurrentes

1. Conserva el archivo CSV de entrada en un volumen.
2. Lee el CSV con esquema explícito.
3. Persiste los pedidos como tabla Delta.

**Resultado esperado** La fuente CSV sigue disponible y la tabla Delta permite consultas y cambios transaccionales.

### Workspace, notebooks y SQL Warehouse

**Clave** `workspace-notebooks-y-sql-warehouse`

**Definición** El workspace contiene herramientas de trabajo. Un notebook ejecuta celdas y un SQL Warehouse proporciona cómputo para cargas SQL; el catálogo organiza los datos.

**Búsqueda** workspace, notebook, SQL Warehouse, catalog

**Para recordar** Workspace no es sinónimo de catálogo ni de compute.

#### Abrir el entorno SQL

1. Abre SQL Editor.
2. Selecciona un warehouse disponible.
3. Ejecuta `SELECT 1 AS prueba`.

**Resultado esperado** Una fila con `prueba = 1`.

### Compute clásico, serverless y Runtime

**Clave** `compute-clasico-serverless-y-runtime`

**Definición** El compute clásico permite elegir configuraciones de infraestructura; serverless delega más gestión a Databricks. Databricks Runtime determina bibliotecas y capacidades del entorno clásico.

**Búsqueda** cluster, serverless, runtime, LTS, compute

**Para recordar** Selecciona el compute según carga y compatibilidad.

**Nota** No todas las APIs de Spark ni los modos de acceso están disponibles en serverless.

#### Comprobar compatibilidad de una tarea

1. Abre la configuración del compute de un notebook.
2. Identifica el Runtime si es clásico, o la modalidad serverless.
3. Consulta los requisitos de la función que deseas usar.

**Resultado esperado** Se identifica un entorno compatible antes de ejecutar el ejemplo.

## Unity Catalog y gobernanza

**Clave** `unity-catalog-y-gobernanza`

### Definición

**Clave** `definicion`

**Definición** Unity Catalog organiza y gobierna el acceso a datos y otros activos. Usa una jerarquía de metastore, catálogo, esquema y objeto.

**Búsqueda** Unity Catalog, metastore, governance

**Para recordar** El nombre completo de una tabla es catálogo.esquema.tabla.

#### Consultar el contexto actual

```sql
SELECT current_catalog() AS catalogo, current_schema() AS esquema;
```

**Resultado esperado** Una fila con el catálogo seleccionado y `alldoc_lab` tras la preparación.

### Catálogos, esquemas y metadatos

**Clave** `catalogos-esquemas-y-metadatos`

**Definición** Un catálogo agrupa esquemas; un esquema contiene tablas, vistas y otros objetos. Los comandos SHOW y DESCRIBE consultan su estructura.

**Búsqueda** catalog, schema, DESCRIBE, Catalog Explorer

**Para recordar** Usa nombres de tres partes cuando cambies de contexto.

#### Encontrar las tablas de práctica

```sql
SHOW TABLES IN alldoc_lab;
```

**Resultado esperado** Aparecen customers, orders, products y order_items, además de los objetos de práctica que hayas creado.

### Managed y external tables

**Clave** `managed-y-external-tables`

**Definición** Unity Catalog gestiona el ciclo de vida de datos de una tabla managed; en una external el almacenamiento y ciclo de vida físico se administran fuera.

**Búsqueda** managed table, external table, LOCATION

**Para recordar** DROP de una external no elimina sus archivos.

#### Comprobar el tipo de tabla

```sql
DESCRIBE EXTENDED orders;
```

**Resultado esperado** La salida contiene `Type` con `MANAGED` y `Provider` con `delta` si se siguió la preparación.

### Volumes: archivos no tabulares

**Clave** `volumes-archivos-no-tabulares`

**Definición** Los volumes permiten gestionar archivos mediante Unity Catalog sin registrarlos como tablas. Pueden ser managed o external.

**Búsqueda** volume, /Volumes, archivos, managed volume

**Para recordar** Tabla para datos tabulares; volumen para archivos.

**Nota** Necesitas CREATE VOLUME; las rutas usan /Volumes/<catalogo>/alldoc_lab/lab_files.

#### Crear un volumen de laboratorio

```sql
CREATE VOLUME IF NOT EXISTS lab_files;
SHOW VOLUMES;
```

**Resultado esperado** La lista incluye `lab_files`.

### Storage credentials y external locations

**Clave** `storage-credentials-y-external-locations`

**Definición** Una storage credential representa una identidad autorizada en el almacenamiento cloud; una external location vincula una ruta con esa credencial.

**Búsqueda** storage credential, external location, IAM

**Para recordar** No guardes claves cloud dentro del código.

**Nota** Los pasos y credenciales dependen de AWS, Azure o GCP.

#### Registrar acceso a un prefijo de archivos

1. Como administrador, crea una storage credential con una identidad cloud autorizada.
2. Registra la external location del prefijo de ingesta.
3. Concede acceso únicamente al grupo de ingesta.

**Resultado esperado** La ruta registrada puede usarse por las identidades autorizadas.

### GRANT, REVOKE y ownership

**Clave** `grant-revoke-y-ownership`

**Definición** Los privilegios controlan operaciones sobre objetos. El propietario puede administrar el objeto y delegar acceso según las reglas de Unity Catalog.

**Búsqueda** GRANT, REVOKE, SELECT, ownership, USE CATALOG

**Para recordar** Tener SELECT no reemplaza los privilegios de uso de catálogo y esquema.

**Nota** Para conceder SELECT a `analysts` se requiere un grupo existente, autoridad sobre el objeto y los permisos USE correspondientes.

#### Revisar los permisos de pedidos

```sql
SHOW GRANTS ON TABLE orders;
```

**Resultado esperado** Se muestran los privilegios visibles para tu identidad.

### Users, groups y service principals

**Clave** `users-groups-y-service-principals`

**Definición** Los usuarios representan personas, los grupos reúnen identidades y los service principals permiten ejecutar automatizaciones sin depender de un usuario personal.

**Búsqueda** identity, groups, service principal, run as

**Para recordar** Concede permisos a grupos y usa identidades de servicio para producción.

#### Separar analistas y automatización

1. Crea o sincroniza el grupo `analysts`.
2. Crea una identidad de servicio para el pipeline.
3. Configura el job para ejecutar como esa identidad y verifica sus permisos.

**Resultado esperado** Los analistas consultan tablas y el pipeline puede escribir solo en sus destinos autorizados.

### Row filters y column masks

**Clave** `row-filters-y-column-masks`

**Definición** Un row filter limita las filas visibles y un column mask transforma los valores visibles para el usuario. Son controles aplicados al consultar.

**Búsqueda** row filter, column mask, masking, RBAC

**Para recordar** Un filtro de filas no oculta automáticamente columnas.

**Nota** Requiere entorno compatible y permiso para administrar la tabla y función.

#### Restringir ventas por región

1. En una tabla de prueba registra una función de filtro que permita solo `MX` a un grupo restringido.
2. Aplica la función como row filter desde Catalog Explorer.
3. Consulta la tabla como una identidad del grupo.

**Resultado esperado** Esa identidad ve únicamente filas permitidas; comprueba también el acceso desde otra identidad.

### Lineage, tags e information schema

**Clave** `lineage-tags-e-information-schema`

**Definición** El lineage registra dependencias observadas entre activos; los tags clasifican objetos y el information schema expone metadatos consultables.

**Búsqueda** lineage, column lineage, tags, information_schema

**Para recordar** El linaje observado ayuda a evaluar impactos, no sustituye pruebas.

#### Encontrar las columnas de orders

```sql
SELECT column_name, data_type
FROM information_schema.columns
WHERE table_schema = 'alldoc_lab' AND table_name = 'orders'
ORDER BY ordinal_position;
```

**Resultado esperado** Seis columnas: order_id, customer_id, amount, order_date, status, coupon_code.

### Delta Sharing / OpenSharing, Marketplace y Clean Rooms

**Clave** `delta-sharing-opensharing-marketplace-y-clean-rooms`

**Definición** El intercambio de datos permite compartir activos gobernados con destinatarios; Marketplace facilita descubrir productos y Clean Rooms permite colaboración restringida entre partes.

**Búsqueda** Delta Sharing, OpenSharing, marketplace, clean rooms

**Para recordar** Compartir no significa conceder acceso al workspace completo.

**Nota** Para Marketplace o Clean Rooms, consulta disponibilidad y requisitos de publicación y colaboración.

#### Compartir un agregado de ventas

1. Crea una tabla Gold sin información personal.
2. Añádela a un share y autoriza un recipient de prueba.
3. Comprueba que el recipient solo vea los activos compartidos.

**Resultado esperado** El destinatario autorizado puede consultar el agregado, no las tablas privadas de origen.

## Notebooks y desarrollo

**Clave** `notebooks-y-desarrollo`

### Definición

**Clave** `definicion`

**Definición** Un notebook combina celdas de código, documentación y resultados; permite explorar datos y desarrollar transformaciones.

**Búsqueda** notebook, cell, Python, SQL, Scala, R

**Para recordar** La sesión y el lenguaje de la celda importan.

#### Ejecutar una celda de exploración

```python
display(spark.table('customers').orderBy('customer_id'))
```

**Resultado esperado** Se muestran los 5 clientes del dataset compartido.

### Magic commands

**Clave** `magic-commands`

**Definición** Los comandos de celda como %sql, %python y %md seleccionan lenguaje; %pip instala dependencias y %sh ejecuta comandos de shell donde esté permitido.

**Búsqueda** %sql, %python, %md, %pip, %sh, %run

**Para recordar** El magic se coloca al principio de la celda.

**Nota** %sql es sintaxis de notebook, no del editor SQL. Scala y R dependen del compute; %sh no está disponible en todos los entornos.

#### Consultar desde un notebook Python

```sql
%sql
SELECT COUNT(*) AS pedidos FROM orders;
```

**Resultado esperado** Una fila con `pedidos = 8`.

### Widgets y parámetros

**Clave** `widgets-y-parametros`

**Definición** Los widgets permiten introducir valores para reutilizar un notebook sin editar su lógica. Los parameter markers enlazan valores a consultas SQL.

**Búsqueda** dbutils.widgets, parameters, :param

**Para recordar** No concatenes texto de usuario dentro de SQL.

**Nota** Ejecuta en un notebook compatible con widgets y parameter markers.

#### Filtrar pedidos por estado

```python
dbutils.widgets.dropdown('estado', 'completed', ['completed', 'cancelled'])
estado = dbutils.widgets.get('estado')
display(spark.sql('SELECT * FROM orders WHERE status = :estado', args={'estado': estado}))
```

**Resultado esperado** Con completed aparecen 6 pedidos; con cancelled aparecen 2.

### Utilidades dbutils y displayHTML

**Clave** `utilidades-dbutils-y-displayhtml`

**Definición** dbutils permite acceder a utilidades del entorno como archivos y secretos. display y displayHTML muestran resultados en el notebook.

**Búsqueda** dbutils.fs, dbutils.secrets, display, displayHTML

**Para recordar** No imprimas secretos ni uses HTML de origen no confiable.

#### Mostrar un indicador sencillo

```python
displayHTML('<p>Pedidos: 8</p>')
```

**Resultado esperado** El notebook muestra el texto formateado `Pedidos: 8`.

### Workspace files, Volumes y DBFS

**Clave** `workspace-files-volumes-y-dbfs`

**Definición** Workspace files sirven para código y archivos pequeños; Volumes para datos gobernados. DBFS root y mounts son mecanismos heredados que no deben adoptarse para nuevos proyectos.

**Búsqueda** workspace files, DBFS, mounts, /Volumes

**Para recordar** Usa Volumes para archivos de datos nuevos.

**Nota** Requiere el volumen creado y READ VOLUME.

#### Listar archivos de práctica

```python
catalogo = spark.catalog.currentCatalog()
ruta = f'/Volumes/{catalogo}/alldoc_lab/lab_files'
print([f.name for f in dbutils.fs.ls(ruta)])
```

**Resultado esperado** Una lista con los archivos y directorios presentes; puede estar vacía al crear el volumen.

### Dependencias y paquetes

**Clave** `dependencias-y-paquetes`

**Definición** Las bibliotecas agregan funciones al entorno. Declara sus versiones en el proyecto para reproducir ejecuciones.

**Búsqueda** %pip, requirements, libraries, dependencias

**Para recordar** Instalar un paquete no lo convierte automáticamente en dependencia de todos los jobs.

**Nota** Ejecuta en una celda aparte; si el Runtime lo requiere, reinicia Python antes de importar.

#### Instalar una biblioteca en un notebook

```python
%pip install requests==2.32.5
```

**Resultado esperado** La instalación informa éxito si hay acceso al repositorio y la versión está disponible.

### Secrets y secret scopes

**Clave** `secrets-y-secret-scopes`

**Definición** Un secret scope agrupa secretos accesibles con permisos. Los notebooks recuperan valores en ejecución sin escribirlos en el código fuente.

**Búsqueda** secrets, secret scopes, API key

**Para recordar** No imprimas el resultado de secrets.get.

**Nota** El administrador debe crear el scope, la clave y conceder acceso; los nombres son ilustrativos.

#### Recuperar una credencial autorizada

```python
token = dbutils.secrets.get(scope='lab-secrets', key='api-token')
```

**Resultado esperado** `token` contiene la credencial sin mostrarla.

### Git folders, %run y ejecución de notebooks

**Clave** `git-folders-run-y-ejecucion-de-notebooks`

**Definición** Git folders versiona código. %run incorpora otro notebook en la sesión; dbutils.notebook.run ejecuta un notebook como tarea separada y devuelve un string.

**Búsqueda** Git folders, %run, dbutils.notebook.run, commits, branches

**Para recordar** Usa módulos Python para código reutilizable y Jobs para orquestación.

**Nota** Crea antes el notebook auxiliar; los cambios de sesión no se comparten como con %run.

#### Llamar a un notebook auxiliar

```python
resultado = dbutils.notebook.run('./resumen', 120, {})
print(resultado)
```

**Resultado esperado** Imprime `ok` si el notebook vecino `resumen` termina con `dbutils.notebook.exit('ok')`.

### Databricks Connect, SDK, CLI y REST

**Clave** `databricks-connect-sdk-cli-y-rest`

**Definición** Connect permite ejecutar operaciones Spark desde un entorno cliente conectado a compute compatible. SDK, CLI y REST permiten gestionar recursos de la plataforma.

**Búsqueda** Databricks Connect, SDK, CLI, REST API

**Para recordar** Connect ejecuta en Databricks; SDK administra recursos.

**Nota** Instala y configura la CLI actual y autenticación OAuth antes de ejecutar.

#### Consultar un recurso desde la terminal

```bash
databricks current-user me
```

**Resultado esperado** Devuelve información de la identidad autenticada.

## Databricks SQL

**Clave** `databricks-sql`

### Definición

**Clave** `definicion`

**Definición** Databricks SQL usa el dialecto SQL de Spark con extensiones de Databricks y Delta. Permite consultar tablas del lakehouse desde un SQL Warehouse o compute compatible.

**Búsqueda** Databricks SQL, Spark SQL, ANSI SQL

**Para recordar** La sintaxis general se parece a SQL; verifica las extensiones y versiones.

#### Ver pedidos y montos

```sql
SELECT order_id, amount FROM orders ORDER BY order_id LIMIT 2;
```

**Resultado esperado** (101, 100.00), (102, 200.00).

### SELECT, FROM, AS y DISTINCT

**Clave** `select-from-as-y-distinct`

**Definición** SELECT elige expresiones, FROM el origen, AS da un nombre y DISTINCT elimina filas repetidas en la proyección.

**Búsqueda** columnas, alias, DISTINCT, valores únicos

**Para recordar** DISTINCT se aplica a toda la combinación seleccionada.

#### Listar países conocidos

```sql
SELECT DISTINCT country AS pais FROM customers WHERE country IS NOT NULL ORDER BY pais;
```

**Resultado esperado** MX, US.

### WHERE, IN, BETWEEN, LIKE y EXISTS

**Clave** `where-in-between-like-y-exists`

**Definición** WHERE descarta filas cuya condición no es verdadera. IN compara con opciones, BETWEEN incluye extremos, LIKE usa patrones y EXISTS comprueba si una subconsulta devuelve filas.

**Búsqueda** filtros, AND, OR, NOT, IN, BETWEEN, LIKE, EXISTS

**Para recordar** BETWEEN incluye ambos límites; NULL requiere IS NULL.

**Nota** Para buscar texto, `name LIKE 'A%'` encuentra Ana; EXISTS se amplía en subconsultas.

#### Elegir pedidos con varios filtros

```sql
SELECT order_id FROM orders
WHERE status IN ('completed') AND amount BETWEEN 100 AND 200
ORDER BY order_id;
```

El filtro exige el estado completado y un monto dentro del intervalo, incluidos los extremos.

**Resultado esperado** 101, 102, 105, 107, 108.

### ORDER BY y LIMIT

**Clave** `order-by-y-limit`

**Definición** ORDER BY establece el orden global del resultado; LIMIT restringe su cantidad de filas. Agrega un desempate para una selección reproducible.

**Búsqueda** ASC, DESC, limit, sort by

**Para recordar** LIMIT sin ORDER BY no garantiza qué filas se devuelven.

#### Traer los dos pedidos más caros

```sql
SELECT order_id, amount FROM orders ORDER BY amount DESC, order_id LIMIT 2;
```

**Resultado esperado** (104, 300.00), (102, 200.00).

### NULL, COALESCE, NULLIF y CASE

**Clave** `null-coalesce-nullif-y-case`

**Definición** NULL representa un valor ausente o desconocido. COALESCE elige el primer valor no nulo, NULLIF devuelve NULL ante igualdad y CASE clasifica por condiciones.

**Búsqueda** IS NULL, IS NOT NULL, coalesce, nullif, case when

**Para recordar** NULL no es cero ni cadena vacía.

#### Clasificar el país de cada cliente

```sql
SELECT customer_id, COALESCE(country, 'Unknown') AS pais,
 CASE WHEN country IS NULL THEN 'pendiente' ELSE 'registrado' END AS calidad
FROM customers ORDER BY customer_id;
```

**Resultado esperado** Cliente 5 tiene Unknown y pendiente; los demás conservan país y registrado.

### CAST y TRY_CAST

**Clave** `cast-y-try-cast`

**Definición** CAST convierte tipos; TRY_CAST devuelve NULL para conversiones inválidas admitidas en lugar de fallar.

**Búsqueda** tipos, cast, try_cast, ANSI

**Para recordar** TRY_CAST no convierte cualquier par de tipos incompatible.

#### Convertir un importe textual

```sql
SELECT CAST('120.50' AS DECIMAL(10,2)) AS monto,
 TRY_CAST('error' AS INT) AS invalido;
```

**Resultado esperado** monto = 120.50, invalido = NULL.

### Funciones de texto y matemáticas

**Clave** `funciones-de-texto-y-matematicas`

**Definición** Las funciones escalares transforman cada valor sin agrupar filas. Entre ellas UPPER, LOWER, TRIM, SUBSTRING, CONCAT, REPLACE, ROUND, ABS y LENGTH.

**Búsqueda** string, texto, trim, concat, round, abs, substring

**Para recordar** Una función escalar conserva la granularidad.

#### Normalizar una etiqueta y redondear un ratio

```sql
SELECT UPPER(TRIM(' mx ')) AS pais, ROUND(10.0/3, 2) AS ratio;
```

**Resultado esperado** pais = MX, ratio = 3.33.

### Fechas y timestamps

**Clave** `fechas-y-timestamps`

**Definición** DATE representa un día y TIMESTAMP un instante según semántica de tipo y sesión. date_trunc agrupa periodos; datediff calcula días entre fechas; add_months desplaza meses.

**Búsqueda** date_trunc, date_format, datediff, year, month, current_date

**Para recordar** Agrupa por año y mes, no solo por número de mes.

#### Calcular ventas mensuales

```sql
SELECT date_format(order_date, 'yyyy-MM') AS mes, SUM(amount) AS ventas
FROM orders WHERE status = 'completed' GROUP BY 1 ORDER BY 1;
```

**Resultado esperado** 2026-08: 300.00; 2026-09: 650.00.

### Agregaciones y COUNT DISTINCT

**Clave** `agregaciones-y-count-distinct`

**Definición** COUNT(*) cuenta filas; COUNT(columna) excluye NULL; COUNT(DISTINCT columna) cuenta valores diferentes no nulos. SUM, AVG, MIN y MAX calculan métricas.

**Búsqueda** count, sum, avg, min, max, count distinct

**Para recordar** COUNT(*) y COUNT(coupon_code) no cuentan lo mismo.

#### Resumir pedidos

```sql
SELECT COUNT(*) AS n, COUNT(coupon_code) AS con_cupon,
 COUNT(DISTINCT customer_id) AS clientes, SUM(amount) AS total,
 AVG(amount) AS promedio, MIN(amount) AS minimo, MAX(amount) AS maximo FROM orders;
```

**Resultado esperado** n=8, con_cupon=3, clientes=4, total=1170.00, promedio=146.25, minimo=70.00, maximo=300.00.

### GROUP BY, HAVING y agregaciones condicionales

**Clave** `group-by-having-y-agregaciones-condicionales`

**Definición** GROUP BY define grupos; HAVING filtra grupos después de agregarlos. count_if o SUM(CASE...) calculan métricas bajo condiciones.

**Búsqueda** group by, having, count_if, filtros, ratio

**Para recordar** WHERE filtra filas; HAVING filtra resultados de grupo.

#### Contar pedidos por cliente

```sql
SELECT customer_id, COUNT(*) AS n, COUNT_IF(status='completed') AS completos
FROM orders GROUP BY customer_id HAVING COUNT(*) >= 2 ORDER BY customer_id;
```

HAVING elimina los grupos de un solo pedido; COUNT_IF calcula la cantidad completada sin quitar los cancelados del denominador.

**Resultado esperado** (1,3,2), (2,2,2), (3,2,1).

### ROLLUP, CUBE y GROUPING SETS

**Clave** `rollup-cube-y-grouping-sets`

**Definición** ROLLUP produce subtotales jerárquicos; CUBE genera combinaciones de dimensiones; GROUPING SETS elige explícitamente los niveles a agregar.

**Búsqueda** subtotal, rollup, cube, grouping_id

**Para recordar** Un NULL de subtotal se distingue con GROUPING.

#### Obtener totales por estado y total general

```sql
SELECT status, GROUPING(status) AS subtotal, SUM(amount) AS total
FROM orders GROUP BY ROLLUP(status) ORDER BY subtotal, status;
```

**Resultado esperado** cancelled=220, completed=950 y total general=1170 con subtotal=1.

### JOIN: inner, outer, cross y self

**Clave** `join-inner-outer-cross-y-self`

**Definición** INNER conserva coincidencias; LEFT, RIGHT y FULL conservan filas sin match de los lados indicados. CROSS combina todas las filas; self join relaciona una tabla consigo misma.

**Búsqueda** join, on, full outer, cross, self join

**Para recordar** Una relación 1:N puede multiplicar filas y montos.

#### Encontrar clientes con y sin pedidos

```sql
SELECT c.name, COUNT(o.order_id) AS n FROM customers c
LEFT JOIN orders o ON c.customer_id=o.customer_id
GROUP BY c.name ORDER BY c.name;
```

La clave de cliente mantiene a Eva en el resultado y COUNT(o.order_id) cuenta cero cuando no hay coincidencia.

**Resultado esperado** Ana=3, Bruno=2, Carla=2, Diego=1, Eva=0.

### LEFT SEMI JOIN y LEFT ANTI JOIN

**Clave** `left-semi-join-y-left-anti-join`

**Definición** SEMI devuelve las filas izquierdas que tienen coincidencia; ANTI devuelve las que no tienen coincidencia. No añade columnas derechas ni multiplica una fila por varios matches.

**Búsqueda** semi join, anti join, sin pedidos

**Para recordar** ANTI equivale conceptualmente a buscar ausencia de coincidencia.

#### Encontrar clientes sin pedidos

```sql
SELECT c.customer_id, c.name FROM customers c
LEFT ANTI JOIN orders o ON c.customer_id=o.customer_id;
```

El operador ANTI compara la clave y conserva únicamente las filas izquierdas sin coincidencia.

**Resultado esperado** (5, Eva).

### Subconsultas: escalares, IN, EXISTS y correlacionadas

**Clave** `subconsultas-escalares-in-exists-y-correlacionadas`

**Definición** Una subconsulta se usa dentro de otra. La escalar devuelve un valor; EXISTS comprueba filas; una correlacionada referencia columnas de la consulta exterior.

**Búsqueda** subquery, in, exists, not exists, correlacionada

**Para recordar** Una subconsulta escalar no puede devolver más de una fila.

**Nota** Con NOT EXISTS evitas la trampa de NULL que puede afectar a NOT IN.

#### Encontrar pedidos por encima del promedio

```sql
SELECT order_id FROM orders WHERE amount > (SELECT AVG(amount) FROM orders) ORDER BY order_id;
```

**Resultado esperado** 102, 104, 105, 106.

### CTEs simples, múltiples y recursivos

**Clave** `ctes-simples-multiples-y-recursivos`

**Definición** WITH define resultados con nombre durante una sentencia. Puedes encadenar CTEs; la variante recursiva usa un caso base y un paso recursivo.

**Búsqueda** WITH, CTE, recursive CTE

**Para recordar** El CTE no es una tabla persistente ni garantiza materialización.

**Nota** WITH RECURSIVE requiere una versión compatible; consulta el límite de recursión.

#### Filtrar gastos agregados

```sql
WITH gastos AS (SELECT customer_id, SUM(amount) AS total FROM orders WHERE status='completed' GROUP BY customer_id)
SELECT * FROM gastos WHERE total >= 200 ORDER BY customer_id;
```

**Resultado esperado** (1,300.00), (2,450.00).

### CTE recursivo

**Clave** `cte-recursivo`

**Definición** Un CTE recursivo repite un paso hasta cumplir una condición de terminación. Sirve para jerarquías o secuencias acotadas.

**Búsqueda** WITH RECURSIVE, recursión, jerarquías

**Para recordar** Define una condición de parada.

**Nota** Requiere Databricks SQL o Runtime compatible con CTE recursivos (17.0+ en Runtime; verifica restricciones).

#### Generar tres niveles

```sql
WITH RECURSIVE niveles(n) AS (
 SELECT 1 UNION ALL SELECT n+1 FROM niveles WHERE n<3
) SELECT n FROM niveles ORDER BY n;
```

**Resultado esperado** 1, 2, 3.

### UNION, INTERSECT y EXCEPT

**Clave** `union-intersect-y-except`

**Definición** UNION combina y deduplica; UNION ALL conserva repeticiones; INTERSECT conserva valores comunes; EXCEPT resta conjuntos. Las columnas deben ser compatibles.

**Búsqueda** set operators, union all, intersect, except

**Para recordar** UNION ALL no elimina duplicados.

#### Encontrar clientes con pedidos y país conocido

```sql
SELECT customer_id FROM orders
INTERSECT SELECT customer_id FROM customers WHERE country IS NOT NULL
ORDER BY customer_id;
```

**Resultado esperado** 1, 2, 3, 4.

### Funciones de ventana: OVER y PARTITION BY

**Clave** `funciones-de-ventana-over-y-partition-by`

**Definición** Las ventanas calculan valores sobre filas relacionadas sin reducir la cantidad de filas. PARTITION BY reinicia el cálculo por grupo.

**Búsqueda** over, partition by, window function

**Para recordar** GROUP BY reduce filas; OVER las conserva.

#### Numerar compras por cliente

```sql
SELECT customer_id, order_id, ROW_NUMBER() OVER(PARTITION BY customer_id ORDER BY order_date, order_id) AS n
FROM orders ORDER BY customer_id,n;
```

**Resultado esperado** Cliente 1: 101→1, 102→2, 103→3; los otros clientes reinician su numeración.

### RANK, DENSE_RANK y ROW_NUMBER

**Clave** `rank-dense-rank-y-row-number`

**Definición** RANK comparte puestos y deja saltos; DENSE_RANK comparte puestos sin saltos; ROW_NUMBER asigna un número distinto por fila.

**Búsqueda** ranking, empate, top N, qualify

**Para recordar** No añadas un desempate a RANK si quieres conservar empates de importe.

#### Comparar rankings con empate

```sql
SELECT order_id, amount, RANK() OVER(ORDER BY amount DESC) AS r,
 DENSE_RANK() OVER(ORDER BY amount DESC) AS d,
 ROW_NUMBER() OVER(ORDER BY amount DESC,order_id) AS n
FROM orders ORDER BY n;
```

Los rankings usan solo amount para conservar empates; ROW_NUMBER añade order_id como desempate.

**Resultado esperado** 104 (300): r=1,d=1,n=1; 102 (200): r=2,d=2,n=2; 105 (150): r=3,d=3,n=3; 106 (150): r=3,d=3,n=4; 101,107,108 (100): r=5,d=4,n=5,6,7; 103 (70): r=8,d=5,n=8.

### LAG, LEAD y marcos de ventana

**Clave** `lag-lead-y-marcos-de-ventana`

**Definición** LAG y LEAD consultan filas anteriores o siguientes; ROWS/RANGE define el marco para funciones que lo admiten, como SUM o AVG.

**Búsqueda** lag, lead, running total, rows, range, moving average

**Para recordar** Desempata fechas con un identificador único; el ORDER BY de OVER no ordena la salida final.

#### Calcular acumulado y pedido previo

```sql
SELECT order_id, amount, LAG(amount) OVER(ORDER BY order_date,order_id) AS anterior,
 SUM(amount) OVER(ORDER BY order_date,order_id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS acumulado
FROM orders WHERE status='completed' ORDER BY order_date,order_id;
```

El marco ROWS acumula desde la primera fila hasta la actual, y el identificador desempata fechas.

**Resultado esperado** 101: anterior=NULL, acumulado=100; 102: anterior=100, acumulado=300; última fila: acumulado=950.

### QUALIFY

**Clave** `qualify`

**Definición** QUALIFY filtra después de calcular funciones de ventana. Permite obtener una fila por grupo sin una subconsulta adicional.

**Búsqueda** qualify, top por grupo, row_number

**Para recordar** WHERE actúa antes de las ventanas.

#### Mostrar el pedido más caro de cada cliente

```sql
SELECT customer_id, order_id, amount FROM orders
QUALIFY ROW_NUMBER() OVER(PARTITION BY customer_id ORDER BY amount DESC,order_id)=1
ORDER BY customer_id;
```

ROW_NUMBER calcula primero un puesto por cliente y QUALIFY conserva el puesto 1.

**Resultado esperado** (1,102,200), (2,104,300), (3,106,150), (4,108,100).

### ARRAY, MAP, STRUCT y VARIANT

**Clave** `array-map-struct-y-variant`

**Definición** ARRAY contiene una lista, MAP pares clave-valor y STRUCT campos con nombre. VARIANT admite valores semiestructurados de estructura variable, incluido JSON.

**Búsqueda** array, map, struct, variant, parse_json

**Para recordar** Usa tipos estructurados si el esquema es conocido.

**Nota** Para VARIANT, `SELECT parse_json('{"id":1}'):id::INT` requiere soporte de VARIANT.

#### Extraer valores anidados

```sql
SELECT array(10,20)[0] AS primero, map('MX',2)['MX'] AS n,
 named_struct('id',1,'name','Ana').name AS nombre;
```

**Resultado esperado** primero=10, n=2, nombre=Ana.

### EXPLODE, POSEXPLODE e INLINE

**Clave** `explode-posexplode-e-inline`

**Definición** EXPLODE convierte elementos de una colección en filas; POSEXPLODE añade posición; INLINE expande un array de structs en columnas y filas.

**Búsqueda** explode, posexplode, inline, nested data

**Para recordar** Expandir una colección cambia la granularidad.

#### Separar productos de un arreglo

```sql
SELECT col AS product_id FROM explode(array(10,20)) ORDER BY product_id;
```

**Resultado esperado** 10 y 20, una fila por producto.

### CREATE TABLE, CTAS, ALTER y DROP

**Clave** `create-table-ctas-alter-y-drop`

**Definición** DDL crea o modifica estructuras. CTAS crea una tabla a partir de una consulta; ALTER modifica sus columnas; DROP elimina el objeto.

**Búsqueda** create table, CTAS, alter table, drop table

**Para recordar** Usa tablas de laboratorio para practicar cambios destructivos.

**Nota** Solo afecta `lab_ddl`; `DROP TABLE IF EXISTS lab_ddl` elimina la copia.

#### Crear una copia pequeña

```sql
CREATE OR REPLACE TABLE lab_ddl USING DELTA AS SELECT order_id, amount FROM orders;
ALTER TABLE lab_ddl ADD COLUMNS (nota STRING);
DESCRIBE lab_ddl;
```

**Resultado esperado** Columnas order_id, amount y nota; la nueva columna tiene NULL en las 8 filas.

### INSERT, UPDATE y DELETE

**Clave** `insert-update-y-delete`

**Definición** DML modifica filas. INSERT agrega, UPDATE cambia valores y DELETE elimina las filas que cumplen la condición. Delta admite estas operaciones transaccionales.

**Búsqueda** insert into, update, delete, DML

**Para recordar** Comprueba primero la condición con SELECT.

#### Cambiar una copia sin tocar el origen

```sql
CREATE OR REPLACE TABLE lab_dml AS SELECT order_id,amount FROM orders;
UPDATE lab_dml SET amount=110 WHERE order_id=101;
DELETE FROM lab_dml WHERE order_id=103;
INSERT INTO lab_dml VALUES (999,50);
SELECT * FROM lab_dml WHERE order_id IN (101,103,999) ORDER BY order_id;
```

**Resultado esperado** (101,110.00), (999,50.00); 103 ya no está.

### Views, temporary views y materialized views

**Clave** `views-temporary-views-y-materialized-views`

**Definición** Una vista guarda una consulta; una temporary view dura lo que su sesión permite. Una materialized view mantiene resultados físicos mediante refresh gestionado.

**Búsqueda** create view, temp view, materialized view, refresh

**Para recordar** Una vista normal no almacena una copia de sus filas.

**Nota** La creación y actualización de materialized views requiere compute/servicio compatible; se amplía en pipelines.

#### Crear una vista de pedidos completados

```sql
CREATE OR REPLACE VIEW v_completed AS SELECT * FROM orders WHERE status='completed';
SELECT COUNT(*) AS n FROM v_completed;
```

**Resultado esperado** n=6.

### Percentiles, cohortes, retención y funnels

**Clave** `percentiles-cohortes-retencion-y-funnels`

**Definición** Las métricas analíticas describen distribución y comportamiento. Un percentil localiza un punto de la distribución; una cohorte reúne entidades por evento inicial y un funnel mide pasos ordenados.

**Búsqueda** percentile, cohort, retention, funnel, KPI

**Para recordar** Define población, periodo, granularidad y denominador antes de calcular.

#### Calcular mediana y tasa de finalización

```sql
SELECT percentile_approx(amount,0.5) AS p50, ROUND(100.0*COUNT_IF(status='completed')/COUNT(*),2) AS pct FROM orders;
```

**Resultado esperado** p50 aproximado (100 con la configuración habitual; puede variar según precisión); pct=75.00.

### COUNT DISTINCT y duplicados

**Clave** `count-distinct-y-duplicados`

**Definición** DISTINCT elimina combinaciones repetidas y COUNT(DISTINCT) cuenta valores únicos no nulos. Para identificar claves duplicadas, agrupa y filtra por cantidad.

**Búsqueda** duplicados, distinct, count distinct, having

**Para recordar** Distingue registros repetidos de entidades con varios eventos válidos.

#### Contar clientes únicos por estado

```sql
SELECT status,COUNT(DISTINCT customer_id) AS clientes FROM orders GROUP BY status ORDER BY status;
```

COUNT(DISTINCT customer_id) cuenta clientes una sola vez por estado, aunque hayan realizado varios pedidos.

**Resultado esperado** cancelled=2, completed=4.

### JOIN de varias tablas y granularidad

**Clave** `join-de-varias-tablas-y-granularidad`

**Definición** Al unir varias tablas, cada coincidencia puede multiplicar filas. Calcula métricas de línea con las líneas de pedido, no sumando el total del pedido repetido.

**Búsqueda** multi join, fact, order_items, double counting

**Para recordar** Un pedido con dos líneas aparece dos veces después del JOIN.

#### Calcular ingresos por categoría

```sql
SELECT p.category,SUM(i.quantity*i.unit_price) AS revenue FROM order_items i
JOIN products p USING(product_id) JOIN orders o USING(order_id)
WHERE o.status='completed' GROUP BY p.category ORDER BY p.category;
```

Se suma quantity por unit_price a nivel de línea y se filtran los pedidos cancelados antes de agrupar.

**Resultado esperado** Accessories=250.00; Hardware=700.00.

### Restricciones y claves

**Clave** `restricciones-y-claves`

**Definición** Delta aplica restricciones compatibles como NOT NULL y CHECK. Las claves primarias y foráneas informativas de Unity Catalog describen relaciones pero no garantizan su cumplimiento.

**Búsqueda** PRIMARY KEY, FOREIGN KEY, CHECK, NOT NULL, constraint

**Para recordar** Valida unicidad y relaciones con consultas de calidad.

**Nota** El error es intencional; ejecuta las sentencias por separado en una tabla de laboratorio.

#### Rechazar importes negativos

```sql
CREATE OR REPLACE TABLE lab_check (id INT NOT NULL,amount DECIMAL(10,2)) USING DELTA;
ALTER TABLE lab_check ADD CONSTRAINT monto_positivo CHECK (amount>=0);
INSERT INTO lab_check VALUES (1,-5);
```

**Resultado esperado** La inserción se rechaza por violar CHECK.

### Orden lógico de ejecución

**Clave** `orden-logico-de-ejecucion`

**Definición** SQL describe el resultado y su orden lógico resuelve FROM/JOIN, WHERE, GROUP BY/HAVING, expresiones y ventanas, QUALIFY, DISTINCT, ORDER BY y LIMIT. El optimizador puede elegir otro plan físico equivalente.

**Búsqueda** orden lógico, plan físico, alias, qualify

**Para recordar** SELECT se escribe primero, pero WHERE filtra antes de calcular agregados.

#### Filtrar grupos y seleccionar el mayor

```sql
SELECT customer_id,SUM(amount) AS total FROM orders WHERE status='completed' GROUP BY customer_id HAVING SUM(amount)>=200 ORDER BY total DESC LIMIT 1;
```

**Resultado esperado** customer_id=2,total=450.00.

## Delta Lake

**Clave** `delta-lake`

### Definición

**Clave** `definicion`

**Definición** Delta Lake registra cambios de una tabla en un log transaccional y usa archivos de datos columnares. Permite lecturas consistentes y operaciones como MERGE y Time Travel.

**Búsqueda** delta, parquet, _delta_log, ACID

**Para recordar** Delta es un formato de tabla; Parquet es un formato de archivo.

#### Identificar el formato de orders

```sql
DESCRIBE DETAIL orders;
```

**Resultado esperado** Una fila con format=delta y metadatos de la tabla, incluidos ubicación y número de archivos.

### ACID y concurrencia optimista

**Clave** `acid-y-concurrencia-optimista`

**Definición** Delta valida las transacciones antes de confirmar una nueva versión. Los conflictos concurrentes pueden hacer fallar una operación en lugar de mezclar cambios incompatibles.

**Búsqueda** ACID, optimistic concurrency control, commit, snapshot

**Para recordar** Un commit de tabla no equivale a una transacción arbitraria de varias tablas.

#### Observar una escritura confirmada

```sql
CREATE OR REPLACE TABLE lab_tx AS SELECT * FROM orders;
UPDATE lab_tx SET amount=110 WHERE order_id=101;
DESCRIBE HISTORY lab_tx;
```

**Resultado esperado** Aparece una operación UPDATE posterior a la creación o reemplazo de la copia.

### Time Travel, HISTORY y RESTORE

**Clave** `time-travel-history-y-restore`

**Definición** El historial identifica versiones; Time Travel consulta un snapshot anterior; RESTORE crea una nueva versión con el estado de una anterior.

**Búsqueda** VERSION AS OF, TIMESTAMP AS OF, DESCRIBE HISTORY, RESTORE

**Para recordar** La historia no garantiza que todos los archivos antiguos sigan disponibles.

**Nota** Usa un nombre nuevo o borra solo esa copia antes de repetir; RESTORE TABLE lab_history_once TO VERSION AS OF 0 recupera el contenido previo como nueva versión.

#### Leer el valor antes de un UPDATE

```sql
CREATE TABLE lab_history_once USING DELTA AS SELECT order_id,amount FROM orders;
UPDATE lab_history_once SET amount=110 WHERE order_id=101;
SELECT amount FROM lab_history_once VERSION AS OF 0 WHERE order_id=101;
```

VERSION AS OF 0 consulta el snapshot inicial sin revertir la tabla actual.

**Resultado esperado** 100.00, suponiendo que la tabla no existía y la creación fue la versión 0.

### MERGE INTO

**Clave** `merge-into`

**Definición** MERGE combina filas de origen y destino mediante una clave. WHEN MATCHED modifica coincidencias y WHEN NOT MATCHED inserta nuevas filas.

**Búsqueda** merge, upsert, CDC, when matched

**Para recordar** Deduplica el origen cuando varias filas puedan coincidir con una misma fila destino.

#### Actualizar un pedido e insertar otro

```sql
CREATE OR REPLACE TABLE lab_merge AS SELECT order_id,amount FROM orders;
MERGE INTO lab_merge t USING (SELECT * FROM VALUES (101,110),(999,50) AS v(order_id,amount)) s
ON t.order_id=s.order_id
WHEN MATCHED THEN UPDATE SET t.amount=s.amount
WHEN NOT MATCHED THEN INSERT (order_id,amount) VALUES(s.order_id,s.amount);
SELECT * FROM lab_merge WHERE order_id IN (101,999) ORDER BY order_id;
```

La condición ON identifica el pedido a actualizar; la rama NOT MATCHED agrega el identificador nuevo.

**Resultado esperado** (101,110.00), (999,50.00).

### Schema enforcement y evolution

**Clave** `schema-enforcement-y-evolution`

**Definición** Enforcement rechaza escrituras que no cumplen el esquema. Evolution permite cambios compatibles explícitos, como añadir una columna nueva en una escritura autorizada.

**Búsqueda** schema mismatch, mergeSchema, schema evolution

**Para recordar** No actives evolución global solo para ocultar errores de origen.

**Nota** Importa F según Datos compartidos; esta copia tiene una fila añadida intencionadamente.

#### Agregar una columna controladamente

```python
base = spark.table('orders').select('order_id')
base.write.format('delta').mode('overwrite').saveAsTable('lab_evolve')
base.limit(1).withColumn('source', F.lit('web')).write.option('mergeSchema','true').mode('append').saveAsTable('lab_evolve')
spark.table('lab_evolve').printSchema()
```

**Resultado esperado** El esquema incluye order_id y source; las filas previas tienen source=NULL.

### Change Data Feed

**Clave** `change-data-feed`

**Definición** CDF permite leer cambios de filas entre versiones, con metadatos de tipo de cambio y commit. Sirve para propagar cambios incrementales.

**Búsqueda** CDF, table_changes, _change_type, _commit_version

**Para recordar** Activa CDF antes de los cambios que necesitas capturar.

**Nota** Tabla nueva, creación versión 0 y UPDATE versión 1; usa un nombre nuevo al repetir. Los cambios tienen retención limitada.

#### Leer los cambios de un UPDATE

```sql
CREATE TABLE lab_cdf_once USING DELTA TBLPROPERTIES (delta.enableChangeDataFeed=true) AS SELECT order_id,amount FROM orders;
UPDATE lab_cdf_once SET amount=110 WHERE order_id=101;
SELECT order_id,amount,_change_type FROM table_changes('lab_cdf_once',1,1) ORDER BY _change_type;
```

**Resultado esperado** 101 con preimage=100.00 y postimage=110.00.

### OPTIMIZE y VACUUM

**Clave** `optimize-y-vacuum`

**Definición** OPTIMIZE reorganiza archivos para eficiencia; VACUUM elimina archivos que ya no se necesitan según la retención.

**Búsqueda** optimize, vacuum, compaction, small files

**Para recordar** VACUUM puede impedir Time Travel a versiones antiguas.

**Nota** Ejecuta después de MERGE de laboratorio; no reduzcas la retención para forzar un borrado.

#### Inspeccionar archivos candidatos sin borrarlos

```sql
VACUUM lab_merge DRY RUN;
```

**Resultado esperado** Lista los archivos elegibles, o ninguna fila si no cumplen la retención.

### Partitioning, liquid clustering y Z-ORDER

**Clave** `partitioning-liquid-clustering-y-z-order`

**Definición** El particionado físico separa archivos por claves; liquid clustering reorganiza datos según claves flexibles; Z-ORDER aproxima valores de columnas en tablas Delta sin liquid clustering.

**Búsqueda** partition by, cluster by, zorder, data skipping

**Para recordar** No combines liquid clustering con particionado ni ZORDER en la misma tabla.

**Nota** Requiere Runtime/warehouse compatible. Para tablas sin liquid clustering se puede usar OPTIMIZE ... ZORDER BY (...).

#### Crear una tabla con clustering

```sql
CREATE OR REPLACE TABLE lab_cluster CLUSTER BY (customer_id,order_date) AS SELECT * FROM orders;
OPTIMIZE lab_cluster;
```

**Resultado esperado** Tabla con claves de clustering y operación de optimización; con 8 filas no se espera mejora medible.

### Shallow clone y deep clone

**Clave** `shallow-clone-y-deep-clone`

**Definición** Un shallow clone referencia archivos existentes; un deep clone copia los datos además de metadatos. Su soporte y comportamiento con Unity Catalog dependen del tipo de tabla.

**Búsqueda** clone, shallow, deep, snapshot

**Para recordar** Una copia shallow no equivale a backup independiente.

**Nota** Usa nombre nuevo y verifica soporte y permisos; la copia ocupa almacenamiento adicional.

#### Crear una copia profunda

```sql
CREATE TABLE lab_clone_once DEEP CLONE orders;
SELECT COUNT(*) FROM lab_clone_once;
```

**Resultado esperado** 8, sin modificar orders.

### Deletion vectors, column mapping y propiedades

**Clave** `deletion-vectors-column-mapping-y-propiedades`

**Definición** Deletion vectors representan eliminaciones o actualizaciones sin reescribir inmediatamente todos los archivos afectados. Column mapping desacopla nombres lógicos y físicos; table properties configuran características.

**Búsqueda** deletion vectors, column mapping, table properties, protocol

**Para recordar** Activar características puede elevar requisitos de compatibilidad de clientes.

#### Inspeccionar configuración de una tabla

```sql
SHOW TBLPROPERTIES orders;
```

**Resultado esperado** Lista de propiedades presentes; no se presupone que deletion vectors o column mapping estén habilitados.

### Transacciones y constraints de Delta

**Clave** `transacciones-y-constraints-de-delta`

**Definición** Las operaciones DML sobre Delta generan commits; una restricción CHECK o NOT NULL inválida impide confirmar una escritura. Las capacidades de transacción de varias tablas dependen del entorno y requisitos.

**Búsqueda** atomicity, transaction log, commit, rollback, constraints

**Para recordar** No confundas RESTORE con deshacer una transacción aún no confirmada.

#### Comprobar atomicidad de un cambio inválido

1. Crea lab_check con la restricción de la ficha SQL.
2. Intenta insertar una fila con amount=-5.
3. Ejecuta `SELECT COUNT(*) FROM lab_check`.

**Resultado esperado** El conteo permanece en 0 si la tabla estaba vacía; no se confirma la fila inválida.

## PySpark

**Clave** `pyspark`

### Definición

**Clave** `definicion`

**Definición** PySpark es la API Python de Apache Spark. Un DataFrame representa un conjunto distribuido con columnas y un esquema; SparkSession inicia el acceso al motor.

**Búsqueda** PySpark, SparkSession, DataFrame, Spark SQL

**Para recordar** Un DataFrame no es una lista local de Python.

**Nota** En notebooks Databricks, spark suele estar disponible; usa las importaciones del anexo.

#### Cargar pedidos desde el catálogo

```python
df = spark.table('orders')
df.show(2)
```

**Resultado esperado** Se muestran dos filas (sin garantizar su orden).

### RDD, transformations y actions

**Clave** `rdd-transformations-y-actions`

**Definición** Un RDD es una abstracción distribuida de bajo nivel; los DataFrames permiten optimización basada en expresiones. Las transformaciones construyen un plan perezoso y las acciones lo ejecutan.

**Búsqueda** RDD, lazy evaluation, action, transformation

**Para recordar** filter no ejecuta por sí solo; count sí.

**Nota** Las APIs RDD no están soportadas en todos los entornos, como Spark Connect/serverless; usa DataFrames cuando sea posible.

#### Contar pedidos completados

```python
completos = spark.table('orders').filter(F.col('status') == 'completed')
print(completos.count())
```

**Resultado esperado** 6.

### StructType, StructField y tipos

**Clave** `structtype-structfield-y-tipos`

**Definición** Un esquema explícito declara tipos y nulabilidad de las columnas y evita depender de inferencia de datos.

**Búsqueda** schema, StructType, StructField, DecimalType

**Para recordar** No uses float para importes monetarios exactos.

#### Construir un DataFrame de importes

```python
from pyspark.sql.types import StructType, StructField, IntegerType, DecimalType
from decimal import Decimal
schema = StructType([StructField('id',IntegerType(),False),StructField('amount',DecimalType(10,2),True)])
spark.createDataFrame([(1,Decimal('12.50'))],schema).show()
```

**Resultado esperado** Una fila id=1, amount=12.50.

### Lectura y escritura

**Clave** `lectura-y-escritura`

**Definición** spark.read carga datos con opciones de formato y esquema. write persiste DataFrames con modos como append y overwrite; saveAsTable registra una tabla.

**Búsqueda** read, write, format, option, mode, saveAsTable

**Para recordar** Overwrite reemplaza datos: úsalo solo en destinos previstos.

#### Guardar una copia filtrada

```python
spark.table('orders').filter("status='completed'").write.format('delta').mode('overwrite').saveAsTable('lab_py_write')
print(spark.table('lab_py_write').count())
```

**Resultado esperado** 6 filas.

### select, selectExpr y alias

**Clave** `select-selectexpr-y-alias`

**Definición** select proyecta columnas y expresiones de Spark; selectExpr usa expresiones SQL como texto. alias cambia un nombre sin cambiar el valor.

**Búsqueda** select, selectExpr, alias, col

**Para recordar** Una expresión Spark no se evalúa como un valor Python individual.

#### Mostrar identificador y monto

```python
spark.table('orders').select(F.col('order_id').alias('id'),'amount').orderBy('id').show(2)
```

**Resultado esperado** (101,100.00), (102,200.00).

### filter, where, isin y between

**Clave** `filter-where-isin-y-between`

**Definición** filter y where mantienen filas que cumplen expresiones booleanas. isin comprueba pertenencia y between comprueba un intervalo inclusivo.

**Búsqueda** filter, where, isin, between, &, |

**Para recordar** Usa & y | con paréntesis en expresiones Column; no and/or de Python.

#### Filtrar importes en un rango

```python
spark.table('orders').filter((F.col('status')=='completed') & F.col('amount').between(100,200)).select('order_id').orderBy('order_id').show()
```

**Resultado esperado** 101, 102, 105, 107, 108.

### withColumn, rename y drop

**Clave** `withcolumn-rename-y-drop`

**Definición** withColumn crea o reemplaza una columna; withColumnRenamed cambia su nombre; drop la elimina del DataFrame resultante.

**Búsqueda** withColumn, withColumnRenamed, drop

**Para recordar** Los DataFrames son inmutables; guarda el nuevo resultado.

#### Calcular el monto con descuento

```python
d = spark.table('orders').withColumn('neto',F.round(F.col('amount')*F.lit(0.9),2)).withColumnRenamed('order_id','id').drop('coupon_code')
d.select('id','neto').orderBy('id').show(2)
```

**Resultado esperado** (101,90.00), (102,180.00).

### groupBy y agg

**Clave** `groupby-y-agg`

**Definición** groupBy define grupos y agg aplica expresiones de agregación. Las funciones se importan desde pyspark.sql.functions.

**Búsqueda** groupBy, agg, sum, avg, countDistinct

**Para recordar** agg permite varias métricas por grupo.

#### Calcular gasto por cliente

```python
(spark.table('orders').filter("status='completed'").groupBy('customer_id')
 .agg(F.sum('amount').alias('total'),F.count('*').alias('n')).orderBy('customer_id').show())
```

Las dos expresiones dentro de agg calculan la suma y el número de filas para cada cliente.

**Resultado esperado** (1,300,2), (2,450,2), (3,100,1), (4,100,1).

### join, union y unionByName

**Clave** `join-union-y-unionbyname`

**Definición** join une filas por condición; union combina por posición y conserva duplicados; unionByName alinea por nombre de columna.

**Búsqueda** join, left, inner, unionByName

**Para recordar** Comprueba claves duplicadas y nombres de columnas.

#### Relacionar pedidos con nombres

```python
(spark.table('orders').join(spark.table('customers'),'customer_id','inner')
 .select('order_id','name').orderBy('order_id').show(2))
```

**Resultado esperado** (101,Ana), (102,Ana).

### Nulos y deduplicación

**Clave** `nulos-y-deduplicacion`

**Definición** dropna elimina filas con nulos según condiciones; fillna reemplaza valores; replace cambia valores y dropDuplicates quita repeticiones de columnas indicadas.

**Búsqueda** dropna, fillna, replace, dropDuplicates

**Para recordar** No uses dropDuplicates para elegir el evento más reciente sin regla de orden.

#### Completar países faltantes

```python
spark.table('customers').fillna({'country':'Unknown'}).select('customer_id','country').orderBy('customer_id').show()
```

**Resultado esperado** Cliente 5 pasa a Unknown; los demás conservan su país.

### when, otherwise y cast

**Clave** `when-otherwise-y-cast`

**Definición** when construye condiciones; otherwise define el valor alternativo. cast convierte el tipo de una columna.

**Búsqueda** when, otherwise, cast, case when

**Para recordar** Sin otherwise, una condición no satisfecha produce NULL.

#### Clasificar montos

```python
(spark.table('orders').withColumn('nivel',F.when(F.col('amount')>=200,'alto').otherwise('normal'))
 .select('order_id','nivel').orderBy('order_id').show())
```

**Resultado esperado** 102 y 104 son alto; el resto normal.

### Window, partitionBy y orderBy

**Clave** `window-partitionby-y-orderby`

**Definición** Window define cómo se agrupan y ordenan las filas que usan funciones de ventana. Permite ranking, lag y agregados sin perder detalle.

**Búsqueda** Window, rank, row_number, lag, rowsBetween

**Para recordar** El orden de Window no garantiza el orden de salida.

#### Numerar pedidos de cada cliente

```python
from pyspark.sql.window import Window
w=Window.partitionBy('customer_id').orderBy('order_date','order_id')
(spark.table('orders').withColumn('n',F.row_number().over(w)).select('customer_id','order_id','n').orderBy('customer_id','n').show())
```

La partición lógica por customer_id reinicia el número de pedido; la fecha y el ID determinan el orden.

**Resultado esperado** Ana: 101→1, 102→2, 103→3; cada otro cliente reinicia en 1.

### Arrays, structs, maps y explode

**Clave** `arrays-structs-maps-y-explode`

**Definición** PySpark permite acceder a campos anidados y expandir colecciones. explode crea una fila por elemento.

**Búsqueda** nested data, array, struct, map, explode

**Para recordar** Una expansión puede aumentar la cantidad de filas.

#### Desplegar dos productos

```python
spark.createDataFrame([(1,[10,20])],['id','productos']).select('id',F.explode('productos').alias('product_id')).orderBy('product_id').show()
```

**Resultado esperado** (1,10), (1,20).

### UDF y pandas UDF

**Clave** `udf-y-pandas-udf`

**Definición** Una UDF aplica lógica propia; una pandas UDF procesa lotes vectorizados mediante Arrow. Las funciones nativas suelen optimizarse mejor.

**Búsqueda** udf, pandas_udf, Arrow

**Para recordar** Prefiere funciones nativas antes de crear una UDF.

**Nota** Requiere soporte de UDF Python; pandas UDF necesita pandas y PyArrow compatibles.

#### Clasificar una etiqueta personalizada

```python
@F.udf('string')
def etiqueta(s):
    return s.upper() if s else 'UNKNOWN'
spark.table('customers').select('customer_id',etiqueta('country').alias('pais')).orderBy('customer_id').show()
```

**Resultado esperado** Cliente 5 da UNKNOWN; el resto MX o US.

### repartition y coalesce

**Clave** `repartition-y-coalesce`

**Definición** repartition redistribuye filas entre particiones, normalmente con shuffle; coalesce reduce particiones evitando un shuffle completo cuando es posible.

**Búsqueda** partitions, repartition, coalesce, shuffle

**Para recordar** No uses coalesce(1) sistemáticamente en grandes datasets.

**Nota** La cantidad efectiva de particiones puede depender del plan; no se usan APIs RDD.

#### Reducir particiones antes de una salida pequeña

```python
d=spark.table('orders').repartition(4).coalesce(2)
print(d.count())
```

**Resultado esperado** 8: cambia la distribución física, no los registros.

### Spark SQL, pandas y Arrow

**Clave** `spark-sql-pandas-y-arrow`

**Definición** createOrReplaceTempView expone un DataFrame a SQL de sesión. toPandas recoge los datos en el cliente/driver y Arrow puede optimizar la transferencia.

**Búsqueda** spark.sql, temp view, toPandas, Arrow

**Para recordar** Solo convierte a pandas datos suficientemente pequeños.

#### Cruzar la API Python y SQL

```python
spark.table('orders').createOrReplaceTempView('tmp_orders')
print(spark.sql('SELECT COUNT(*) AS n FROM tmp_orders').toPandas()['n'].iloc[0])
```

**Resultado esperado** 8.

### Funciones de fecha y texto

**Clave** `funciones-de-fecha-y-texto`

**Definición** Las expresiones PySpark permiten convertir fechas, extraer componentes y limpiar cadenas de forma distribuida.

**Búsqueda** date_format, datediff, trim, upper, lower

**Para recordar** Evita bucles Python para transformaciones columnares.

#### Extraer año y mes del pedido

```python
spark.table('orders').select('order_id',F.date_format('order_date','yyyy-MM').alias('mes')).orderBy('order_id').show(2)
```

**Resultado esperado** 101 y 102 pertenecen a 2026-08.

### Pandas UDF vectorizada

**Clave** `pandas-udf-vectorizada`

**Definición** Una pandas UDF recibe Series de pandas y devuelve lotes con tipo declarado. Puede reducir la sobrecarga frente a una UDF fila por fila, aunque las funciones nativas siguen siendo preferibles.

**Búsqueda** pandas_udf, pandas, Arrow, vectorized

**Para recordar** Mantén el tipo y longitud de salida compatibles con la firma.

**Nota** Requiere pandas, PyArrow y compute con soporte de pandas UDF.

#### Normalizar países en lotes

```python
import pandas as pd
@F.pandas_udf('string')
def normaliza(s: pd.Series) -> pd.Series:
    return s.fillna('UNKNOWN').str.upper()
spark.table('customers').select('customer_id',normaliza('country').alias('pais')).orderBy('customer_id').show()
```

**Resultado esperado** MX, MX, US, US, UNKNOWN en orden de customer_id.

## Ingesta de datos

**Clave** `ingesta-de-datos`

### Definición

**Clave** `definicion`

**Definición** La ingesta incorpora datos de sistemas externos al lakehouse, en batch o de manera incremental. Conserva metadatos de origen para rastrear errores.

**Búsqueda** ingestion, extract, batch, incremental

**Para recordar** Ingestar no es lo mismo que transformar.

**Nota** Requiere el volumen lab_files y WRITE VOLUME; solo reemplaza el directorio de práctica indicado.

#### Preparar una fuente de laboratorio

```python
catalogo=spark.catalog.currentCatalog()
ruta=f'/Volumes/{catalogo}/alldoc_lab/lab_files/orders_csv'
spark.table('orders').write.mode('overwrite').option('header',True).csv(ruta)
```

**Resultado esperado** Se crean archivos CSV con encabezado que contienen los 8 pedidos.

### Carga de archivos y tablas externas

**Clave** `carga-de-archivos-y-tablas-externas`

**Definición** Los archivos se pueden cargar en un volumen y leer mediante SQL o Spark. Una tabla externa registra datos en una ubicación autorizada.

**Búsqueda** upload, read_files, external table, file upload

**Para recordar** Un archivo cargado no es automáticamente una tabla.

**Nota** No uses inferencia de esquema para importes de producción.

#### Leer el CSV preparado

```python
csv_orders=spark.read.option('header',True).schema(spark.table('orders').schema).csv(ruta)
print(csv_orders.count())
```

**Resultado esperado** 8 filas si ruta apunta a los CSV de la ficha anterior.

### COPY INTO

**Clave** `copy-into`

**Definición** COPY INTO carga archivos a una tabla Delta y evita volver a cargar archivos ya procesados por defecto. Es apropiado para ingestas de archivos relativamente sencillas.

**Búsqueda** copy into, fileformat, idempotent, cargar pedidos CSV

**Para recordar** El seguimiento de archivos no deduplica registros de negocio repetidos.

**Nota** Sustituye <catalogo>, usa los CSV preparados y no regeneres archivos entre ejecuciones. Verifica el esquema de destino.

#### Cargar pedidos CSV

```sql
CREATE TABLE IF NOT EXISTS lab_copy (order_id INT,customer_id INT,amount DECIMAL(10,2),order_date DATE,status STRING,coupon_code STRING) USING DELTA;
COPY INTO lab_copy FROM '/Volumes/<catalogo>/alldoc_lab/lab_files/orders_csv'
FILEFORMAT = CSV FORMAT_OPTIONS ('header'='true');
SELECT COUNT(*) FROM lab_copy;
```

**Resultado esperado** 8 en una tabla nueva; repetir con los mismos archivos conserva 8.

### Auto Loader y cloudFiles

**Clave** `auto-loader-y-cloudfiles`

**Definición** Auto Loader detecta archivos nuevos en almacenamiento de objetos con la fuente cloudFiles. Usa un esquema conocido o una ubicación para inferir y evolucionar el esquema.

**Búsqueda** auto loader, cloudFiles, schemaLocation, availableNow

**Para recordar** Mantén checkpoints separados por flujo y destino.

**Nota** Requiere compute compatible con streaming; no borres solo el checkpoint para repetir.

#### Ingerir los CSV de práctica de forma incremental

```python
base=f'/Volumes/{spark.catalog.currentCatalog()}/alldoc_lab/lab_files'
s=(spark.readStream.format('cloudFiles').option('cloudFiles.format','csv').option('header',True)
   .schema(spark.table('orders').schema).load(base+'/orders_csv'))
q=(s.writeStream.option('checkpointLocation',base+'/ck_auto').trigger(availableNow=True).toTable('lab_auto'))
q.awaitTermination()
```

La fuente cloudFiles descubre archivos y el checkpoint conserva el progreso entre ejecuciones.

**Resultado esperado** 8 filas en lab_auto en la primera ejecución con checkpoint y destino nuevos.

### Schema evolution y rescued data

**Clave** `schema-evolution-y-rescued-data`

**Definición** Auto Loader puede detectar columnas nuevas y conservar datos que no encajan en el esquema en una columna de rescate, según opciones y formato.

**Búsqueda** schema evolution, rescued data, _rescued_data, bad records

**Para recordar** No confundas rescate de tipos con validación de negocio.

**Nota** El comportamiento depende del formato y modo; no reutilices el checkpoint del flujo anterior.

#### Revisar una ingesta con columnas inesperadas

1. En un flujo de prueba configura inferencia de esquema con schemaLocation y modo de evolución `rescue`.
2. Añade un archivo con una columna extra.
3. Inspecciona `_rescued_data` de la tabla.

**Resultado esperado** El campo inesperado queda disponible para revisión, según las opciones configuradas.

### Lakeflow Connect y conectores JDBC

**Clave** `lakeflow-connect-y-conectores-jdbc`

**Definición** Lakeflow Connect proporciona conectores administrados de fuentes compatibles. JDBC permite extraer datos mediante un driver y una conexión configurados.

**Búsqueda** Lakeflow Connect, JDBC, database ingestion

**Para recordar** No guardes contraseñas en texto claro ni sobrecargues el origen.

**Nota** Requiere red, credenciales, permisos y fuente compatibles; algunos conectores requieren configuración de CDC en origen.

#### Configurar ingesta desde PostgreSQL

1. Registra la conexión autorizada a una base de prueba.
2. Selecciona tablas y destino en un pipeline de ingesta Lakeflow Connect compatible.
3. Ejecuta la carga inicial y revisa el estado de sincronización.

**Resultado esperado** Las tablas seleccionadas aparecen en el destino y se informa el estado de ingesta.

### Kafka y Event Hubs

**Clave** `kafka-y-event-hubs`

**Definición** Kafka es una fuente de eventos particionada; Event Hubs puede exponer un endpoint compatible con Kafka. Spark lee mensajes y conserva offsets en checkpoints.

**Búsqueda** Kafka, Event Hubs, offset, topic, readStream

**Para recordar** El offset identifica la posición en una partición, no el ID de negocio.

**Nota** Event Hubs requiere configuración SASL/TLS acorde con el proveedor.

#### Inspeccionar eventos de prueba

1. Crea un topic de prueba con mensajes JSON de pedidos.
2. Configura una fuente Kafka de Structured Streaming con broker, topic y autenticación autorizados.
3. Convierte value a string y parsea JSON con un esquema.

**Resultado esperado** Se obtienen columnas de negocio y metadatos de offsets.

### CDC e idempotencia

**Clave** `cdc-e-idempotencia`

**Definición** Change Data Capture identifica inserciones, actualizaciones y eliminaciones en origen. La idempotencia evita efectos duplicados al reprocesar la misma entrada.

**Búsqueda** CDC, incremental, checkpoint, idempotence

**Para recordar** La clave de negocio y el orden de cambios importan más que el nombre del archivo.

#### Diseñar un reintento sin duplicar pedidos

1. Recibe dos veces el evento `order_id=101, amount=110`.
2. Aplica MERGE por order_id sobre una copia de orders.
3. Repite el mismo evento y cuenta filas con ese ID.

**Resultado esperado** Sigue existiendo una sola fila para 101 con monto 110.

## ETL y ELT

**Clave** `etl-y-elt`

### Definición

**Clave** `definicion`

**Definición** ETL transforma antes de cargar el destino final; ELT carga primero y transforma dentro de la plataforma. Databricks admite ambos patrones.

**Búsqueda** ETL, ELT, pipeline, transform

**Para recordar** Separa origen, reglas de transformación y destino.

#### Construir una tabla Silver sencilla

```sql
CREATE OR REPLACE TABLE lab_silver AS SELECT * FROM orders WHERE amount>=0 AND order_id IS NOT NULL;
SELECT COUNT(*) FROM lab_silver;
```

**Resultado esperado** 8 pedidos válidos en la copia.

### Extracción de APIs y bases de datos

**Clave** `extraccion-de-apis-y-bases-de-datos`

**Definición** La extracción recoge datos externos mediante APIs, archivos o conectores. Pagina las respuestas, maneja límites y conserva marcas de origen.

**Búsqueda** API, HTTP, pagination, JDBC, extract

**Para recordar** Una extracción parcial no equivale a un dataset completo.

#### Extraer pedidos paginados

1. Solicita la primera página de una API de prueba de pedidos.
2. Sigue el cursor hasta que no exista página siguiente.
3. Persiste los registros y el cursor de avance en Bronze.

**Resultado esperado** El destino contiene todas las páginas recibidas sin exponer el token.

### Limpieza, validación y enriquecimiento

**Clave** `limpieza-validacion-y-enriquecimiento`

**Definición** Silver corrige tipos, valida reglas y relaciona datos con dimensiones. El enriquecimiento añade atributos de otras fuentes sin perder la granularidad prevista.

**Búsqueda** data cleaning, dedup, enrichment, quarantine

**Para recordar** Valida el grano antes y después de un JOIN.

#### Enriquecer pedidos con país

```sql
CREATE OR REPLACE TABLE lab_enriched AS SELECT o.*, c.country FROM orders o LEFT JOIN customers c USING(customer_id);
SELECT COUNT(*) FROM lab_enriched;
```

**Resultado esperado** 8, porque customers tiene una fila por customer_id en el dataset.

### Append, overwrite y merge

**Clave** `append-overwrite-y-merge`

**Definición** Append añade filas, overwrite reemplaza datos y merge aplica cambios por clave. Elige según el contrato del destino.

**Búsqueda** append, overwrite, merge, load

**Para recordar** Append puede duplicar un lote reintentado.

#### Recalcular una tabla Gold

```sql
CREATE OR REPLACE TABLE lab_gold AS SELECT customer_id,SUM(amount) AS ventas FROM orders WHERE status='completed' GROUP BY customer_id;
SELECT * FROM lab_gold ORDER BY customer_id;
```

**Resultado esperado** (1,300),(2,450),(3,100),(4,100).

### Fact tables, dimensions y star schema

**Clave** `fact-tables-dimensions-y-star-schema`

**Definición** Una fact table registra eventos o métricas con una granularidad definida; dimensiones describen entidades. Un esquema estrella conecta hechos con dimensiones; uno snowflake normaliza dimensiones relacionadas.

**Búsqueda** fact, dimension, star schema, snowflake schema, grain

**Para recordar** No mezcles grano de pedido y grano de línea al sumar un monto.

#### Calcular ventas por país sin duplicar pedidos

```sql
SELECT c.country,SUM(o.amount) AS ventas FROM orders o JOIN customers c USING(customer_id) WHERE o.status='completed' GROUP BY c.country ORDER BY c.country;
```

**Resultado esperado** MX=750, US=200.

### SCD Type 1 y Type 2

**Clave** `scd-type-1-y-type-2`

**Definición** SCD1 reemplaza atributos sin historial; SCD2 conserva versiones con vigencias para reconstruir el pasado.

**Búsqueda** slowly changing dimensions, SCD1, SCD2, valid_from, valid_to

**Para recordar** SCD2 necesita identificar la versión vigente y evitar solapamientos.

#### Representar un cambio de país

1. El cliente 1 tiene MX vigente desde 2026-01-01.
2. El 2026-10-01 cambia a US.
3. En SCD1 actualiza a US; en SCD2 cierra la vigencia de MX en 2026-10-01 y crea una fila US desde ese día.

**Resultado esperado** SCD1 conserva una fila; SCD2 dos, con intervalos de vigencia no solapados.

### Watermark de ingesta, backfill y reprocesamiento

**Clave** `watermark-de-ingesta-backfill-y-reprocesamiento`

**Definición** Una marca de ingesta guarda el último avance confirmado. Un backfill recalcula periodos históricos de forma controlada.

**Búsqueda** incremental watermark, backfill, rerun, recovery

**Para recordar** No avances la marca hasta confirmar la escritura.

**Nota** Una marca de ingesta no es el watermark de tiempo de evento de Spark.

#### Reprocesar agosto sin afectar septiembre

1. Identifica el intervalo [2026-08-01, 2026-09-01).
2. Recalcula únicamente esos pedidos desde la fuente conservada.
3. Reemplaza el intervalo de destino mediante operación selectiva compatible.

**Resultado esperado** Agosto queda actualizado sin añadir duplicados ni alterar septiembre.

## Structured Streaming

**Clave** `structured-streaming`

### Definición

**Clave** `definicion`

**Definición** Structured Streaming ejecuta consultas incrementales sobre fuentes no acotadas usando DataFrames. Por defecto suele procesar microbatches y mantener progreso recuperable.

**Búsqueda** structured streaming, microbatch, streaming DataFrame

**Para recordar** Una consulta streaming requiere una fuente y un destino compatibles.

**Nota** Usa compute con soporte de streaming; crear s no inicia aún la escritura.

#### Crear una fuente sintética de eventos

```python
s=spark.readStream.format('rate').option('rowsPerSecond',1).load()
print(s.isStreaming)
```

**Resultado esperado** True; el esquema contiene timestamp y value.

### readStream y writeStream

**Clave** `readstream-y-writestream`

**Definición** readStream define la fuente y writeStream configura destino, modo y trigger. start o toTable inicia la consulta.

**Búsqueda** readStream, writeStream, start, toTable

**Para recordar** Llama stop en pruebas continuas.

**Nota** Prepara los CSV de la ficha Ingesta; usa checkpoint y destino nuevos para primera prueba.

#### Procesar una fuente finita con AvailableNow

```python
base=f'/Volumes/{spark.catalog.currentCatalog()}/alldoc_lab/lab_files'
s=spark.readStream.schema(spark.table('orders').schema).option('header',True).csv(base+'/orders_csv')
q=s.writeStream.option('checkpointLocation',base+'/ck_stream').trigger(availableNow=True).toTable('lab_stream')
q.awaitTermination()
```

**Resultado esperado** 8 filas en destino nuevo; la consulta termina al procesar los archivos disponibles.

### Output modes y triggers

**Clave** `output-modes-y-triggers`

**Definición** Append emite nuevas filas finales, update emite resultados modificados y complete emite todo el resultado agregado. Los triggers controlan cuándo se procesa.

**Búsqueda** append, update, complete, availableNow, processingTime

**Para recordar** No todos los destinos ni consultas admiten todos los modos.

#### Elegir modo para un contador de eventos

1. Configura una agregación streaming por estado.
2. Si el destino soporta update, observa las filas cuyos conteos cambian.
3. Usa append solo cuando las reglas de la consulta permitan resultados finales.

**Resultado esperado** El modo define qué filas se escriben en cada avance; no cambia el significado del contador.

### Event time, processing time y ventanas

**Clave** `event-time-processing-time-y-ventanas`

**Definición** Event time es el instante del evento; processing time es cuando se procesa. Las ventanas tumbling no se solapan, sliding pueden solaparse y session agrupa por pausas de actividad.

**Búsqueda** event time, processing time, window, session_window

**Para recordar** Define la zona horaria y el tiempo de evento antes de agrupar.

#### Agrupar dos eventos en una ventana

```sql
SELECT window(event_time,'5 minutes') AS w,COUNT(*) AS n FROM VALUES
 (TIMESTAMP'2026-09-01 10:01:00'),(TIMESTAMP'2026-09-01 10:03:00') AS t(event_time) GROUP BY 1;
```

**Resultado esperado** Una ventana de 10:00 a 10:05 con n=2, en la zona de sesión.

### Watermarks y estado

**Clave** `watermarks-y-estado`

**Definición** Un watermark permite limitar el estado asociado a eventos tardíos en operaciones compatibles. Las consultas stateful conservan información entre microbatches; las stateless no necesitan ese estado.

**Búsqueda** withWatermark, stateful, late data, state store

**Para recordar** El retraso configurado no garantiza aceptar todos los eventos más tardíos.

**Nota** Para escribir resultados usa un destino y modo compatibles con agregaciones de streaming.

#### Definir una agregación con tolerancia a retrasos

```python
s=spark.readStream.format('rate').load()
conteos=s.withWatermark('timestamp','10 minutes').groupBy(F.window('timestamp','5 minutes')).count()
print(conteos.isStreaming)
```

**Resultado esperado** True; el plan define ventanas y watermark, sin iniciar una consulta.

### Checkpoints y recuperación

**Clave** `checkpoints-y-recuperacion`

**Definición** Un checkpoint conserva offsets, progreso y estado necesarios para reiniciar una consulta compatible. No se comparte entre consultas distintas.

**Búsqueda** checkpointLocation, recovery, offsets, restart

**Para recordar** Cambios incompatibles de fuente o estado pueden exigir una migración.

#### Reiniciar una ingesta de prueba

1. Ejecuta el flujo `lab_stream` hasta terminar.
2. Vuelve a ejecutarlo con la misma ruta de checkpoint y destino.
3. Comprueba el conteo si no agregaste archivos.

**Resultado esperado** El conteo sigue en 8; se recupera el progreso anterior.

### foreachBatch, joins y deduplicación

**Clave** `foreachbatch-joins-y-deduplicacion`

**Definición** foreachBatch aplica lógica a cada microbatch; los joins de streaming y la deduplicación requieren gestionar estado y tiempo según el tipo de unión.

**Búsqueda** foreachBatch, streaming join, dropDuplicatesWithinWatermark

**Para recordar** foreachBatch ofrece ejecución al menos una vez: haz idempotente la escritura.

#### Planear un merge por microbatch

1. Define una función que reciba batch_df y batch_id.
2. Deduplica por clave y orden de evento dentro del lote.
3. Aplica MERGE en Delta con lógica idempotente.
4. Conecta la función con foreachBatch y un checkpoint único.

**Resultado esperado** Reejecutar un microbatch no duplica pedidos cuando las reglas de merge son idempotentes.

### Monitoreo de streaming

**Clave** `monitoreo-de-streaming`

**Definición** El progreso de una consulta expone filas recibidas, velocidades y tiempos; los jobs/pipelines muestran fallos y métricas de backlog cuando están disponibles.

**Búsqueda** lastProgress, throughput, latency, backlog

**Para recordar** Distingue una fuente sin eventos de un flujo atrasado.

**Nota** Usa q del ejemplo readStream/writeStream; no todos los campos aparecen en todos los entornos.

#### Consultar progreso de una ejecución

```python
print(q.lastProgress)
```

**Resultado esperado** Un diccionario de progreso de la última actualización, o None si aún no existe.

## Lakeflow Spark Declarative Pipelines

**Clave** `lakeflow-spark-declarative-pipelines`

### Definición

**Clave** `definicion`

**Definición** Lakeflow Spark Declarative Pipelines (antes Delta Live Tables) define datasets y flujos en SQL o Python. El servicio construye las dependencias y ejecuta las actualizaciones.

**Búsqueda** Lakeflow, DLT, SDP, declarative pipeline

**Para recordar** Describe qué tablas producir, no una secuencia manual de writes.

**Nota** Código de archivo SQL de un pipeline configurado con catálogo y esquema de destino; sustituye <catalogo>.

#### Crear una materialized view en un pipeline

```sql
CREATE OR REFRESH MATERIALIZED VIEW lab_pipeline_totals AS
SELECT customer_id,SUM(amount) AS total FROM <catalogo>.alldoc_lab.orders WHERE status='completed' GROUP BY customer_id;
```

**Resultado esperado** Cuatro filas de totales (300,450,100,100).

### Streaming tables y materialized views

**Clave** `streaming-tables-y-materialized-views`

**Definición** Una streaming table procesa entradas incrementales; una materialized view representa el resultado persistido de una consulta con refresh administrado.

**Búsqueda** streaming table, materialized view, refresh

**Para recordar** Una actualización de materialized view no siempre es incremental.

**Nota** Requiere pipeline y archivos del ejemplo de ingesta; sustituye <catalogo>.

#### Definir una tabla de streaming desde archivos

```sql
CREATE OR REFRESH STREAMING TABLE lab_pipeline_raw AS
SELECT * FROM STREAM read_files('/Volumes/<catalogo>/alldoc_lab/lab_files/orders_csv',format=>'csv',header=>true);
```

**Resultado esperado** En una primera actualización, 8 filas de origen.

### API Python pyspark.pipelines y DAG

**Clave** `api-python-pyspark-pipelines-y-dag`

**Definición** El módulo pyspark.pipelines (dp) permite declarar datasets mediante decoradores; las lecturas generan relaciones que forman un DAG de dependencias.

**Búsqueda** dp, @dp.table, @dp.materialized_view, DAG

**Para recordar** Una función decorada debe devolver un DataFrame; no ejecutar write ni collect dentro.

**Nota** Usa un archivo Python del pipeline y sustituye <catalogo>; la API antigua dlt es heredada.

#### Declarar una tabla derivada

```python
from pyspark import pipelines as dp
@dp.materialized_view
def lab_pipeline_completed():
    return spark.table('<catalogo>.alldoc_lab.orders').filter("status='completed'")
```

**Resultado esperado** Al ejecutar el pipeline se publica un resultado de 6 filas.

### Expectations: warn, drop y fail

**Clave** `expectations-warn-drop-y-fail`

**Definición** Las expectations verifican condiciones de calidad. Pueden registrar incumplimientos, descartar filas inválidas o detener la actualización según la política.

**Búsqueda** expect, expect_or_drop, expect_or_fail, data quality

**Para recordar** Elige la política según criticidad y conserva datos rechazados si se necesitan auditar.

**Nota** Archivo de pipeline Databricks; expectations son extensiones de Lakeflow.

#### Descartar importes negativos

```python
from pyspark import pipelines as dp
@dp.materialized_view
@dp.expect_or_drop('monto_valido','amount >= 0')
def lab_valid_orders():
    return spark.table('<catalogo>.alldoc_lab.orders')
```

**Resultado esperado** 8 filas válidas; una fila de prueba negativa sería descartada y registrada en métricas.

### AUTO CDC y snapshots

**Clave** `auto-cdc-y-snapshots`

**Definición** AUTO CDC aplica cambios ordenados por clave y secuencia; puede mantener SCD1 o SCD2. AUTO CDC FROM SNAPSHOT compara snapshots en la API compatible.

**Búsqueda** AUTO CDC, APPLY CHANGES, SCD2, snapshots

**Para recordar** No ordenes cambios por hora de llegada si existe una secuencia fiable de origen.

**Nota** Requiere Lakeflow compatible con AUTO CDC; consulta la referencia SQL/Python para la configuración concreta.

#### Actualizar una dimensión con eventos fuera de orden

1. Configura una streaming table destino y un origen con customer_id, país, secuencia y operación.
2. Define un flujo AUTO CDC con KEYS(customer_id) y SEQUENCE BY secuencia; usa SCD Type 2 si necesitas historial.
3. Envía secuencias 2 y 1 para el mismo cliente.

**Resultado esperado** El historial se construye según la secuencia de negocio, no según el orden de llegada.

### Actualización incremental, full refresh y event log

**Clave** `actualizacion-incremental-full-refresh-y-event-log`

**Definición** El pipeline puede actualizar de forma incremental o recomputar según definición y configuración. El event log recoge información de progreso, expectativas y errores.

**Búsqueda** full refresh, update, event log, pipeline monitoring

**Para recordar** Full refresh puede perder datos históricos si la fuente ya no los conserva.

#### Inspeccionar una actualización

1. Ejecuta el pipeline de laboratorio.
2. Abre el gráfico de dependencias y selecciona un dataset.
3. Revisa estado, filas y métricas de expectations en el historial o event log.

**Resultado esperado** Se observa el estado de cada dataset y la política aplicada a filas inválidas.

## Lakeflow Jobs

**Clave** `lakeflow-jobs`

### Definición

**Clave** `definicion`

**Definición** Lakeflow Jobs (antes Workflows) orquesta tareas y sus dependencias. Una ejecución puede contener notebooks, SQL, pipelines y otros tipos de tarea.

**Búsqueda** jobs, workflows, task, DAG

**Para recordar** Un job coordina; una task realiza una unidad de trabajo.

#### Crear un job de prueba

1. Crea un job desde Jobs & Pipelines.
2. Añade una tarea de notebook con `print('ok')` y compute autorizado.
3. Ejecuta Run now.

**Resultado esperado** Una ejecución exitosa con salida ok.

### Dependencias y ejecución paralela

**Clave** `dependencias-y-ejecucion-paralela`

**Definición** Una tarea puede depender de otras. Las tareas independientes pueden ejecutarse en paralelo si existen recursos.

**Búsqueda** depends on, DAG, parallel, task dependency

**Para recordar** Las dependencias definen qué debe terminar antes de empezar.

#### Orquestar Bronze, Silver y Gold

1. Añade tareas bronze, silver y gold.
2. Configura silver dependiendo de bronze y gold dependiendo de silver.
3. Ejecuta el job y abre su DAG.

**Resultado esperado** Las tres tareas se ejecutan en ese orden si terminan correctamente.

### Schedules y triggers

**Clave** `schedules-y-triggers`

**Definición** Un schedule ejecuta un job en horarios; otros triggers pueden reaccionar a eventos admitidos, como llegada de archivos.

**Búsqueda** schedule, cron, timezone, file arrival trigger

**Para recordar** Configura la zona horaria explícitamente.

#### Programar la actualización diaria

1. Abre el job de prueba y añade un schedule diario a las 06:00.
2. Selecciona America/Mexico_City si corresponde.
3. Comprueba la próxima ejecución mostrada.

**Resultado esperado** El horario se expresa en la zona seleccionada; no depende de la hora de la notebook.

### Job parameters y task values

**Clave** `job-parameters-y-task-values`

**Definición** Los parámetros configuran ejecuciones; los task values transmiten valores pequeños entre tareas. Las referencias dinámicas recuperan estos valores en la configuración.

**Búsqueda** job parameters, task values, dynamic value references

**Para recordar** Para datasets grandes comparte una tabla, no un task value.

**Nota** Ejecuta en contexto de job; sustituye task_key por la clave real.

#### Pasar el conteo a una tarea siguiente

```python
dbutils.jobs.taskValues.set(key='n_orders',value=spark.table('orders').count())
```

**Resultado esperado** Dentro de una tarea de job, n_orders queda en 8; otra tarea puede usar `{{tasks.<task_key>.values.n_orders}}`.

### Retries, timeouts y repair runs

**Clave** `retries-timeouts-y-repair-runs`

**Definición** Retries reintenta fallos; timeout limita duración; repair run permite reparar ejecuciones elegibles sin repetir necesariamente las tareas exitosas.

**Búsqueda** retry, timeout, repair run, failure

**Para recordar** Un retry seguro requiere tareas idempotentes.

#### Reparar una tarea fallida

1. Crea un job con dos tareas dependientes y provoca un error controlado en la segunda.
2. Corrige el notebook.
3. Usa Repair run y revisa qué tareas se repiten.

**Resultado esperado** Se completa la ejecución reparada según dependencias y configuración.

### Condiciones, For each y compute de jobs

**Clave** `condiciones-for-each-y-compute-de-jobs`

**Definición** Las tareas If/else y For each expresan control de flujo; job compute o serverless ejecutan las tareas según su compatibilidad.

**Búsqueda** if else, for each, job compute, serverless, task values

**Para recordar** El control de flujo del job no sustituye las reglas de datos dentro de Spark.

#### Saltar una exportación vacía

1. En una tarea calcula n_orders como task value.
2. Configura If/else para comparar ese valor con 0.
3. Conecta la exportación solo a la rama verdadera.

**Resultado esperado** Con n_orders=8 se ejecuta la exportación; con 0 se omite.

### Run history, logs, notificaciones e integración

**Clave** `run-history-logs-notificaciones-e-integracion`

**Definición** El historial muestra tiempos, resultados y errores; las notificaciones alertan a responsables. Jobs puede iniciarse desde API o un orquestador externo.

**Búsqueda** run history, logs, notifications, Airflow, jobs API

**Para recordar** Registra run_id para rastrear una ejecución.

#### Inspeccionar un fallo de job

1. Abre Runs y selecciona una ejecución fallida.
2. Abre la tarea con error y revisa su salida.
3. Configura una notificación de fallo a un destino autorizado.

**Resultado esperado** Se identifica la tarea causante y se configura el aviso para futuras ejecuciones.

## Rendimiento y optimización

**Clave** `rendimiento-y-optimizacion`

### Definición

**Clave** `definicion`

**Definición** Optimizar consiste en reducir trabajo, lectura de datos y costos sin cambiar la semántica del resultado. Mide un escenario representativo antes y después.

**Búsqueda** optimization, performance, query profile

**Para recordar** No confundas resultados correctos con resultados rápidos.

#### Inspeccionar el plan de un filtro

```sql
EXPLAIN FORMATTED SELECT * FROM orders WHERE customer_id=1;
```

**Resultado esperado** Plan con una lectura y filtro; los operadores concretos dependen del entorno.

### Catalyst, AQE y Photon

**Clave** `catalyst-aqe-y-photon`

**Definición** Catalyst optimiza planes Spark SQL; Adaptive Query Execution ajusta decisiones usando estadísticas de ejecución. Photon es un motor nativo que acelera operaciones compatibles.

**Búsqueda** Catalyst, adaptive query execution, AQE, Photon

**Para recordar** Photon no acelera necesariamente toda UDF ni toda operación.

#### Comparar planes y ejecución

1. Ejecuta una agregación representativa.
2. Abre Query Profile o Spark UI.
3. Observa operadores y si se empleó Photon donde se indique.

**Resultado esperado** Se obtiene evidencia del motor y plan ejecutado, no una mejora supuesta.

### Partitions, shuffle y data skew

**Clave** `partitions-shuffle-y-data-skew`

**Definición** Una partición es una unidad de datos procesada por tareas. Shuffle redistribuye datos y skew aparece cuando pocas claves concentran demasiadas filas.

**Búsqueda** partition, shuffle, skew, exchange

**Para recordar** Una clave muy frecuente puede concentrar trabajo en pocas tareas.

#### Detectar una clave concentrada

```python
spark.table('orders').groupBy('customer_id').count().orderBy(F.desc('count')).show()
```

**Resultado esperado** Cliente 1 tiene 3 filas, 2 y 3 tienen 2, 4 tiene 1; es una distribución pequeña ilustrativa.

### Broadcast, sort-merge y shuffle hash joins

**Clave** `broadcast-sort-merge-y-shuffle-hash-joins`

**Definición** Broadcast replica un lado pequeño a los executors; sort-merge ordena y combina claves; shuffle hash construye tablas hash por partición. El optimizador elige según estadísticas y condiciones.

**Búsqueda** broadcast, sort merge, shuffle hash, join strategy

**Para recordar** No fuerces broadcast de una tabla que no cabe en memoria.

**Nota** AQE y el compute pueden modificar el plan efectivo.

#### Sugerir broadcast de una dimensión pequeña

```python
spark.table('orders').join(F.broadcast(spark.table('customers')),'customer_id').explain()
```

**Resultado esperado** Plan con broadcast join si el motor admite el hint para esa unión.

### Cache, persist y spilling

**Clave** `cache-persist-y-spilling`

**Definición** Cache y persist pueden reutilizar resultados; spilling escribe datos temporales cuando la memoria no alcanza. Cache no es persistencia de negocio.

**Búsqueda** cache, persist, unpersist, spill

**Para recordar** Cachea solo datos reutilizados y libera recursos al terminar.

**Nota** Usa compute que soporte cache de DataFrames; serverless puede restringirlo.

#### Reutilizar un DataFrame filtrado

```python
d=spark.table('orders').filter("status='completed'").cache()
print(d.count(),d.agg(F.sum('amount')).first()[0])
d.unpersist()
```

**Resultado esperado** 6 y 950.00.

### Small files, data skipping y predictive optimization

**Clave** `small-files-data-skipping-y-predictive-optimization`

**Definición** Muchos archivos pequeños elevan overhead. Data skipping evita archivos mediante estadísticas; predictive optimization automatiza mantenimiento en tablas managed elegibles.

**Búsqueda** small files, compaction, data skipping, predictive optimization

**Para recordar** Evalúa el tamaño real de datos antes de optimizar.

**Nota** En tablas managed elegibles, verifica si predictive optimization está habilitada antes de programar mantenimiento manual.

#### Inspeccionar distribución física

```sql
DESCRIBE DETAIL orders;
```

**Resultado esperado** Se observan numFiles y sizeInBytes; no hay un valor universal de archivos.

### Autoscaling, sizing y auto-termination

**Clave** `autoscaling-sizing-y-auto-termination`

**Definición** Autoscaling ajusta recursos; sizing elige capacidad según carga; auto-termination detiene compute clásico inactivo cuando se configura.

**Búsqueda** autoscaling, cluster sizing, auto termination, SQL warehouse

**Para recordar** Reducir tamaño puede aumentar duración y costo total.

#### Configurar un entorno de desarrollo económico

1. Abre un compute de laboratorio autorizado.
2. Selecciona límites de escalado y apagado por inactividad compatibles.
3. Ejecuta una consulta y observa tiempos y uso.

**Resultado esperado** El entorno queda limitado según la política y termina cuando cumple las condiciones de inactividad.

### Query Profile, Spark UI y métricas

**Clave** `query-profile-spark-ui-y-metricas`

**Definición** Query Profile muestra operadores y tiempos SQL; Spark UI ofrece stages, tasks, shuffle y otros indicadores donde esté disponible.

**Búsqueda** query profile, Spark UI, execution plan, spill

**Para recordar** Empieza por el operador que concentra tiempo o datos.

#### Localizar una operación costosa

1. Ejecuta una consulta JOIN con agregación.
2. Abre su perfil de ejecución.
3. Revisa filas de entrada/salida y operadores de mayor duración.

**Resultado esperado** Se identifican puntos para investigar; una consulta pequeña puede no presentar cuellos de botella.

## Databricks AI/BI

**Clave** `databricks-ai-bi`

### Definición

**Clave** `definicion`

**Definición** AI/BI reúne consultas, dashboards y experiencias de análisis asistido. Databricks SQL ejecuta las consultas sobre datos gobernados.

**Búsqueda** AI/BI, dashboards, SQL Warehouse, business intelligence

**Para recordar** Un dashboard consume resultados; las reglas de negocio deben ser consistentes.

#### Crear el indicador de ventas completadas

```sql
SELECT SUM(amount) AS ventas FROM orders WHERE status='completed';
```

**Resultado esperado** 950.00.

### SQL Warehouses y SQL Editor

**Clave** `sql-warehouses-y-sql-editor`

**Definición** Un warehouse ejecuta SQL con recursos dedicados a análisis. SQL Editor permite escribir, guardar y visualizar consultas.

**Búsqueda** warehouse, SQL editor, query history, parameters

**Para recordar** Selecciona el warehouse antes de ejecutar.

**Nota** Configura el parámetro de texto en el editor compatible.

#### Guardar una consulta parametrizada

```sql
SELECT COUNT(*) AS n FROM orders WHERE status = :estado;
```

**Resultado esperado** Con estado=completed, n=6; con cancelled, n=2.

### Dashboards, datasets y filtros

**Clave** `dashboards-datasets-y-filtros`

**Definición** Un dashboard contiene datasets, visualizaciones y filtros que cambian las filas o métricas mostradas.

**Búsqueda** dashboard, visualization, filter, dataset

**Para recordar** Comprueba que un filtro afecte a las visualizaciones previstas.

#### Crear un gráfico por estado

1. Crea un AI/BI dashboard y un dataset con `SELECT status,COUNT(*) AS n FROM orders GROUP BY status`.
2. Añade un gráfico de barras con status y n.
3. Añade un filtro de status conectado al dataset.

**Resultado esperado** Dos barras: cancelled=2 y completed=6; al elegir completed solo queda la barra 6.

### Metric views y KPIs

**Clave** `metric-views-y-kpis`

**Definición** Las metric views definen dimensiones y medidas reutilizables de manera gobernada. Un KPI mide un objetivo de negocio con reglas explícitas.

**Búsqueda** metric views, measures, dimensions, semantic layer, KPI

**Para recordar** No dupliques la definición de ventas netas en cada dashboard.

**Nota** Consulta la referencia de metric views para el YAML y la versión de especificación compatibles.

#### Definir una medida reutilizable

1. En un esquema de laboratorio crea una metric view desde orders.
2. Define status como dimensión y SUM(amount) como medida de importe.
3. Consulta la medida agrupada por status en un entorno compatible.

**Resultado esperado** Completed=950, cancelled=220, con una definición centralizada.

### SQL Alerts

**Clave** `sql-alerts`

**Definición** Una alerta ejecuta una evaluación programada y notifica si cumple una condición.

**Búsqueda** SQL alerts, threshold, notification

**Para recordar** La condición debe corresponder al dato y periodo esperado.

#### Alertar si hay demasiadas cancelaciones

1. Guarda `SELECT COUNT_IF(status='cancelled') AS n FROM orders`.
2. Crea una alerta cuyo umbral sea n>1.
3. Configura y prueba un destino autorizado.

**Resultado esperado** El conteo de 2 cumple la condición.

### Genie y validación de preguntas

**Clave** `genie-y-validacion-de-preguntas`

**Definición** Genie permite consultar datos mediante lenguaje natural usando activos e instrucciones del espacio. Las respuestas deben validarse contra las definiciones de negocio y SQL.

**Búsqueda** Genie, natural language, space, benchmarks

**Para recordar** Una respuesta generada no sustituye la comprobación del resultado.

#### Preguntar por ventas reales

1. Crea un espacio Genie de prueba con orders.
2. Define ventas como SUM(amount) solo para status completed.
3. Pregunta cuánto se vendió y compara la consulta generada con el SQL de referencia.

**Resultado esperado** El resultado de referencia es 950; si difiere, corrige instrucciones o lógica.

### Publicación, programación y permisos

**Clave** `publicacion-programacion-y-permisos`

**Definición** Los dashboards pueden compartirse, publicarse y actualizarse según permisos y configuración. La identidad de ejecución determina el acceso a los datos.

**Búsqueda** publish, refresh, dashboard permissions

**Para recordar** Comprueba el acceso con la identidad del destinatario.

#### Publicar para un grupo de analistas

1. Publica el dashboard de práctica.
2. Concede acceso de visualización al grupo autorizado.
3. Revisa credenciales y schedule según la configuración elegida.

**Resultado esperado** El grupo puede ver el dashboard publicado dentro de los permisos previstos.

### Power BI, Tableau, Excel y conectividad

**Clave** `power-bi-tableau-excel-y-conectividad`

**Definición** Herramientas BI y clientes SQL se conectan mediante conectores nativos, JDBC, ODBC o Databricks SQL Connector for Python.

**Búsqueda** Power BI, Tableau, Excel, JDBC, ODBC, SQL connector

**Para recordar** Usa el hostname y HTTP path del warehouse, no la URL de un notebook.

#### Conectar un cliente BI

1. Copia los detalles de conexión del warehouse autorizado.
2. Configura el conector de Databricks con OAuth y los datos solicitados.
3. Selecciona la tabla orders y valida el conteo.

**Resultado esperado** El cliente puede obtener 8 filas si usa el dataset y permisos correctos.

## Administración de Databricks

**Clave** `administracion-de-databricks`

### Definición

**Clave** `definicion`

**Definición** La administración configura cuentas, workspaces, identidades y recursos. Los permisos de cuenta y workspace tienen alcances distintos.

**Búsqueda** account console, account admin, workspace admin

**Para recordar** No uses un rol de administrador para tareas diarias de análisis.

#### Ubicar los ámbitos de administración

1. Accede al Account Console con una identidad autorizada.
2. Revisa la lista de workspaces.
3. Abre la configuración administrativa de un workspace de prueba.

**Resultado esperado** Se distinguen configuraciones de cuenta y configuraciones locales.

### Workspace y entornos

**Clave** `workspace-y-entornos`

**Definición** Un workspace organiza colaboración y recursos de trabajo. Separar desarrollo, pruebas y producción ayuda a aislar cambios y permisos.

**Búsqueda** workspace, dev, staging, prod, isolation

**Para recordar** Un workspace separado no reemplaza los permisos de datos.

#### Aislar un despliegue de prueba

1. Define un workspace de desarrollo y un destino de producción autorizado.
2. Asigna catálogos y grupos a cada ámbito.
3. Verifica que el grupo de desarrollo no pueda escribir en producción.

**Resultado esperado** La prueba de escritura no autorizada se deniega.

### Identity federation, SCIM y SSO

**Clave** `identity-federation-scim-y-sso`

**Definición** Identity federation centraliza identidades de cuenta; SCIM automatiza aprovisionamiento; SSO delega el inicio de sesión al proveedor de identidad.

**Búsqueda** SCIM, SSO, identity federation, IdP

**Para recordar** Autenticación y aprovisionamiento son funciones diferentes.

#### Incorporar un grupo del proveedor de identidad

1. Configura el mecanismo de aprovisionamiento admitido.
2. Sincroniza un grupo de prueba.
3. Asígnalo al workspace y revisa sus permisos.

**Resultado esperado** Los miembros sincronizados tienen el acceso asignado; no se les conceden permisos de tablas automáticamente.

### Compute policies, instance pools y access modes

**Clave** `compute-policies-instance-pools-y-access-modes`

**Definición** Las policies limitan configuraciones; los pools reutilizan instancias en compute clásico compatible. Access modes determinan aislamiento y capacidades de acceso.

**Búsqueda** compute policy, instance pool, standard, dedicated, access mode

**Para recordar** El modo de acceso afecta compatibilidad de librerías y APIs.

**Nota** Pools y opciones de nodos dependen del proveedor y tipo de compute.

#### Limitar compute de laboratorio

1. Crea una policy que restrinja tipos de nodos y máximos workers.
2. Asigna la policy al grupo de laboratorio.
3. Intenta elegir una configuración fuera del límite.

**Resultado esperado** La configuración no permitida se bloquea o no aparece.

### Cuotas, límites y Runtime

**Clave** `cuotas-limites-y-runtime`

**Definición** Los recursos tienen límites de cuenta, workspace, API o cloud. Una versión LTS facilita estabilidad, aunque las funciones recientes pueden exigir otra versión.

**Búsqueda** quota, limits, LTS, runtime version

**Para recordar** No asumas que una función de la documentación existe en tu compute.

#### Investigar un error de capacidad

1. Revisa el mensaje del job o warehouse que no inicia.
2. Comprueba cuota cloud, policy y límites del workspace.
3. Ajusta capacidad o solicita ampliación por el canal autorizado.

**Resultado esperado** Se identifica si el bloqueo es de capacidad, permisos o configuración.

### Migración de Hive Metastore a Unity Catalog

**Clave** `migracion-de-hive-metastore-a-unity-catalog`

**Definición** Migrar implica registrar o copiar tablas, ajustar rutas y permisos, y actualizar dependencias. No es solo cambiar el nombre de una tabla.

**Búsqueda** Hive Metastore, UC migration, upgrade, external tables

**Para recordar** Valida datos y permisos antes de retirar el origen.

#### Migrar una tabla de prueba

1. Inventaría ubicación, formato, propietarios y consultas dependientes.
2. Migra mediante el mecanismo soportado para su tipo de tabla.
3. Compara conteos y sumas y prueba permisos en Unity Catalog.

**Resultado esperado** Origen y destino producen métricas equivalentes antes del corte.

## Seguridad y cumplimiento

**Clave** `seguridad-y-cumplimiento`

### Definición

**Clave** `definicion`

**Definición** La seguridad protege identidad, datos, red y ejecución. Aplica mínimo privilegio y controles acordes al modelo de responsabilidad compartida.

**Búsqueda** security, least privilege, compliance

**Para recordar** Permitir acceso al workspace no implica acceso a datos.

#### Verificar acceso de solo lectura

1. Asigna a una identidad de prueba USE CATALOG, USE SCHEMA y SELECT sobre una tabla.
2. Consulta la tabla.
3. Intenta modificar una copia para la que no tenga MODIFY.

**Resultado esperado** La lectura autorizada funciona y la modificación no autorizada se rechaza.

### OAuth, PAT y service principals

**Clave** `oauth-pat-y-service-principals`

**Definición** OAuth permite obtener tokens de acceso; PAT es un token personal cuando está habilitado. Las identidades de servicio soportan automatización con métodos autorizados.

**Búsqueda** OAuth, PAT, M2M, service principal, SSO

**Para recordar** Prefiere OAuth y credenciales administradas frente a tokens personales incrustados.

**Nota** Sustituye el hostname y usa el flujo soportado por tu cuenta.

#### Autenticar la CLI de forma interactiva

```bash
databricks auth login --host "https://<workspace-host>"
databricks current-user me
```

**Resultado esperado** Tras autenticarte, se muestra la identidad de sesión.

### RBAC, ABAC y governed tags

**Clave** `rbac-abac-y-governed-tags`

**Definición** RBAC concede permisos a identidades o roles; ABAC aplica políticas según atributos, como etiquetas gobernadas.

**Búsqueda** RBAC, ABAC, governed tags, access control

**Para recordar** Un tag descriptivo por sí solo no aplica una política de acceso.

**Nota** Verifica disponibilidad, requisitos de compute y permisos de administración.

#### Aplicar una política de clasificación

1. Clasifica una columna de prueba como dato personal con un tag gobernado.
2. Configura una política ABAC compatible que enmascare a un grupo restringido.
3. Consulta con las identidades de prueba.

**Resultado esperado** La política controla los valores según grupo y etiqueta.

### VPC, VNet, PrivateLink y firewalls

**Clave** `vpc-vnet-privatelink-y-firewalls`

**Definición** Los controles de red restringen conexiones entre clientes, compute, almacenamiento y servicios. AWS usa VPC y PrivateLink; Azure usa VNet y Private Link; GCP ofrece mecanismos propios.

**Búsqueda** VPC, VNet, PrivateLink, firewall, private connectivity

**Para recordar** La red privada no sustituye autenticación ni autorización.

#### Comprobar acceso a un endpoint privado

1. Configura conectividad privada según el cloud y arquitectura admitidos.
2. Prueba una conexión desde una red autorizada.
3. Comprueba que el origen no permitido no puede acceder por la ruta restringida.

**Resultado esperado** La conexión funciona únicamente según las reglas configuradas.

### Cifrado y customer-managed keys

**Clave** `cifrado-y-customer-managed-keys`

**Definición** El cifrado en tránsito protege conexiones; el cifrado en reposo protege datos almacenados. CMK permite usar claves administradas por el cliente en recursos compatibles.

**Búsqueda** TLS, encryption at rest, CMK, key rotation

**Para recordar** Planifica rotación y acceso a claves antes de activarlas.

#### Revisar cobertura de cifrado

1. Identifica almacenamiento, discos y servicios gestionados del workspace.
2. Revisa qué recursos admiten CMK.
3. Verifica política de rotación y recuperación de claves.

**Resultado esperado** Inventario con alcance de cifrado y responsables definidos.

### PII, clasificación, privacidad y auditoría

**Clave** `pii-clasificacion-privacidad-y-auditoria`

**Definición** PII identifica datos personales; clasificación, minimización, masking y auditoría ayudan a protegerlos. Las obligaciones de retención y eliminación dependen de política y normativa.

**Búsqueda** PII, GDPR, anonymization, data classification, audit

**Para recordar** Enmascarar una consulta no elimina el dato subyacente.

**Nota** Un agregado pequeño puede seguir permitiendo la reidentificación; aplica reglas de privacidad adicionales en producción.

#### Crear un conjunto sin nombres para análisis

```sql
SELECT country,COUNT(*) AS clientes FROM customers GROUP BY country ORDER BY country;
```

**Resultado esperado** MX=2, US=2, NULL=1; el resultado no contiene nombres.

### Disaster Recovery, RPO y RTO

**Clave** `disaster-recovery-rpo-y-rto`

**Definición** RPO define pérdida de datos tolerable; RTO define tiempo objetivo de restauración. La recuperación incluye datos, metadatos, código, permisos y compute.

**Búsqueda** disaster recovery, RPO, RTO, business continuity

**Para recordar** Prueba la recuperación, no solo la creación de copias.

#### Diseñar una prueba de restauración

1. Define RPO y RTO de las ventas Gold.
2. Restaura datos y configuración en un entorno aislado autorizado.
3. Ejecuta el informe de referencia y mide el tiempo.

**Resultado esperado** Se documenta si la recuperación cumple objetivos y conserva la métrica de ventas.

## Lakehouse Federation

**Clave** `lakehouse-federation`

### Definición

**Clave** `definicion`

**Definición** Lakehouse Federation permite consultar fuentes externas gobernadas sin copiar necesariamente sus datos. Puede federar consultas a bases o acceder a catálogos externos según conector.

**Búsqueda** federation, foreign catalog, query federation

**Para recordar** Federar no convierte el origen en una tabla Delta local.

#### Elegir entre federación e ingesta

1. Identifica una base operacional con una tabla de clientes.
2. Usa federación para una consulta ocasional autorizada.
3. Evalúa una copia incremental para análisis intensivo repetido.

**Resultado esperado** Se define una estrategia según latencia, carga y gobierno.

### Connections y foreign catalogs

**Clave** `connections-y-foreign-catalogs`

**Definición** CREATE CONNECTION registra una conexión; CREATE FOREIGN CATALOG expone un catálogo externo gobernado. Opciones y permisos dependen del tipo de fuente.

**Búsqueda** CREATE CONNECTION, CREATE FOREIGN CATALOG, PostgreSQL, MySQL, SQL Server, Snowflake

**Para recordar** No publiques credenciales de conexión en el código de ejemplo.

#### Registrar una conexión de prueba

1. En Catalog Explorer crea una connection a PostgreSQL con credenciales autorizadas.
2. Crea el foreign catalog que represente la base remota.
3. Concede acceso de lectura y consulta una tabla registrada.

**Resultado esperado** La tabla remota se resuelve como catálogo.esquema.tabla cuando la conexión funciona.

### Pushdown, latencia y transferencia

**Clave** `pushdown-latencia-y-transferencia`

**Definición** Pushdown delega operaciones compatibles al origen. Otras operaciones pueden ejecutarse en Databricks y transferir más filas.

**Búsqueda** query pushdown, latency, external query, performance

**Para recordar** No presupongas que todo filtro o JOIN se delega.

#### Comprobar un filtro federado

1. Ejecuta una consulta con filtro selectivo sobre una tabla extranjera autorizada.
2. Abre EXPLAIN y Query Profile cuando estén disponibles.
3. Comprueba filtros remotos y volumen transferido.

**Resultado esperado** Se observa qué parte ejecutó el origen y qué parte Databricks.

### Catalog federation: Hive Metastore y AWS Glue

**Clave** `catalog-federation-hive-metastore-y-aws-glue`

**Definición** Catalog federation permite integrar metadatos externos compatibles para acceder a sus tablas, con reglas de gobierno y soporte según origen.

**Búsqueda** catalog federation, Hive Metastore, Glue, external metadata

**Para recordar** No confundas federar metadatos con enviar SQL a una base remota.

#### Consultar un catálogo externo existente

1. Registra una conexión de catálogo admitida con permisos adecuados.
2. Crea un foreign catalog.
3. Compara nombres de tablas y una lectura con el origen.

**Resultado esperado** Los objetos compatibles son visibles sin migrar todos los archivos previamente.

## Apache Iceberg e interoperabilidad

**Clave** `apache-iceberg-e-interoperabilidad`

### Definición

**Clave** `definicion`

**Definición** Iceberg, Delta e Hudi son formatos de tabla abiertos con mecanismos distintos para gestionar metadatos y cambios. El soporte de lectura/escritura depende del motor.

**Búsqueda** Iceberg, Delta, Hudi, open table format

**Para recordar** No son tres extensiones de archivo intercambiables.

#### Identificar el formato de una tabla

```sql
DESCRIBE DETAIL orders;
```

**Resultado esperado** format=delta; una tabla Iceberg debe verificarse con los comandos admitidos para ese formato.

### Snapshots, manifests y evolución de Iceberg

**Clave** `snapshots-manifests-y-evolucion-de-iceberg`

**Definición** Iceberg usa snapshots y manifests para describir archivos y estados de la tabla. Schema evolution y partition evolution permiten cambios compatibles sin reinterpretar archivos anteriores de forma incorrecta.

**Búsqueda** snapshot, manifest, metadata, schema evolution, partition evolution

**Para recordar** La evolución de esquema no significa que todos los clientes soporten todas las características.

#### Revisar metadatos de una tabla Iceberg

1. Crea o registra una tabla Iceberg de prueba compatible.
2. Inserta datos y revisa el historial disponible.
3. Añade una columna compatible e inspecciona las filas anteriores.

**Resultado esperado** Se observa una nueva versión del estado; las filas antiguas tienen el campo nuevo ausente o NULL según esquema.

### Managed Iceberg, foreign Iceberg y REST Catalog

**Clave** `managed-iceberg-foreign-iceberg-y-rest-catalog`

**Definición** Unity Catalog admite modalidades Iceberg administradas y extranjeras según disponibilidad. Iceberg REST Catalog permite a motores compatibles descubrir y acceder a tablas mediante una API estándar.

**Búsqueda** managed Iceberg, foreign Iceberg, Iceberg REST catalog

**Para recordar** Comprueba permisos y capacidades de lectura/escritura del cliente.

#### Conectar un lector Iceberg externo

1. Registra una tabla Iceberg de prueba en Unity Catalog.
2. Configura un cliente compatible con el endpoint REST, credenciales y permisos.
3. Lee el conteo y compáralo con Databricks.

**Resultado esperado** El lector autorizado obtiene el mismo snapshot lógico si soporta las características usadas.

### Delta UniForm

**Clave** `delta-uniform`

**Definición** UniForm genera metadatos de interoperabilidad para que lectores Iceberg compatibles puedan acceder a datos de determinadas tablas Delta.

**Búsqueda** UniForm, Iceberg compatibility, external engines

**Para recordar** No equivale a habilitar escritura arbitraria por todos los motores.

#### Validar interoperabilidad de lectura

1. En una tabla Delta de prueba verifica requisitos de protocolo y versión.
2. Habilita compatibilidad Iceberg mediante la configuración documentada.
3. Espera a que los metadatos se actualicen y consulta desde un lector autorizado.

**Resultado esperado** El lector accede a los datos compatibles con las limitaciones de sincronización documentadas.

### CONVERT TO DELTA

**Clave** `convert-to-delta`

**Definición** CONVERT TO DELTA registra archivos o tablas de formatos compatibles como Delta sin necesitar una reescritura completa en casos admitidos.

**Búsqueda** convert to delta, migration, Parquet, Iceberg

**Para recordar** No ejecutes la conversión sobre datos compartidos sin revisar efectos y requisitos.

**Nota** Requiere acceso a la ruta y compute compatible; la conversión de Iceberg tiene requisitos distintos.

#### Convertir una copia Parquet

1. Escribe una copia Parquet de orders en una ruta exclusiva de laboratorio.
2. Ejecuta ``CONVERT TO DELTA parquet.`/ruta/de/prueba` `` con la ruta real.
3. Lee la ubicación con formato delta y cuenta filas.

**Resultado esperado** 8 filas y un log Delta en la ubicación convertida.

## Lakebase

**Clave** `lakebase`

### Definición

**Clave** `definicion`

**Definición** Lakebase ofrece PostgreSQL administrado para cargas operacionales OLTP integradas en Databricks. El lakehouse se orienta principalmente a análisis OLAP.

**Búsqueda** Lakebase, PostgreSQL, OLTP, OLAP

**Para recordar** No uses sintaxis Delta como si fuera PostgreSQL.

#### Elegir almacenamiento para una aplicación

1. Usa Lakebase para registrar y actualizar pedidos individuales de una app.
2. Sincroniza datos necesarios para análisis en el lakehouse por un mecanismo compatible.
3. Consulta agregaciones en el entorno analítico.

**Resultado esperado** La aplicación opera sobre transacciones y el equipo analítico consume datos preparados.

### Proyectos, branches y compute

**Clave** `proyectos-branches-y-compute`

**Definición** Lakebase proporciona entornos PostgreSQL administrados; sus modalidades compatibles permiten branches para aislar cambios y compute con escalado.

**Búsqueda** Lakebase project, branch, serverless, autoscaling

**Para recordar** Un branch de desarrollo no debe confundirse con una copia de seguridad permanente.

#### Probar un cambio de esquema aislado

1. Crea un proyecto de prueba y un branch compatible.
2. Conéctate al branch de desarrollo.
3. Crea una tabla de prueba y verifica que no aparece en el branch de origen.

**Resultado esperado** El cambio queda aislado según las reglas de branching de la modalidad elegida.

### Conectividad PostgreSQL y autenticación

**Clave** `conectividad-postgresql-y-autenticacion`

**Definición** Lakebase admite clientes PostgreSQL compatibles y autenticación según configuración. El endpoint PostgreSQL es diferente del HTTP path de un SQL Warehouse.

**Búsqueda** psycopg, psql, postgres driver, connection string

**Para recordar** Usa TLS y credenciales de corta duración cuando corresponda.

**Nota** Ejecuta desde un cliente PostgreSQL conectado a Lakebase, no desde Databricks SQL.

#### Comprobar una sesión PostgreSQL

```sql
SELECT current_database(),current_user;
```

**Resultado esperado** Una fila con base e identidad activas.

### Synced tables y aplicaciones

**Clave** `synced-tables-y-aplicaciones`

**Definición** Las synced tables acercan datos analíticos a PostgreSQL para servir aplicaciones en escenarios compatibles. Evalúa dirección, frecuencia y restricciones de sincronización.

**Búsqueda** synced tables, operational serving, Lakebase app

**Para recordar** Una réplica sincronizada no es necesariamente bidireccional ni instantánea.

**Nota** No modifiques el destino sincronizado salvo que el mecanismo lo permita expresamente.

#### Servir un catálogo de productos

1. Selecciona products como fuente en el lakehouse.
2. Configura sincronización hacia Lakebase si la modalidad la admite.
3. Consulta el destino desde PostgreSQL y comprueba el estado de sincronización.

**Resultado esperado** Se muestran los 3 productos después de una sincronización exitosa.

## Calidad y observabilidad de datos

**Clave** `calidad-y-observabilidad-de-datos`

### Definición

**Clave** `definicion`

**Definición** La calidad verifica si los datos cumplen reglas de negocio. La observabilidad ayuda a detectar cambios, fallos y retrasos en los productos de datos.

**Búsqueda** data quality, observability, checks

**Para recordar** Una consulta exitosa no demuestra que los datos sean correctos.

#### Comprobar calidad de identificadores

```sql
SELECT COUNT(*) AS filas,COUNT(DISTINCT order_id) AS ids,COUNT_IF(order_id IS NULL) AS nulos FROM orders;
```

**Resultado esperado** filas=8, ids=8, nulos=0.

### Completitud, unicidad, validez y consistencia

**Clave** `completitud-unicidad-validez-y-consistencia`

**Definición** Completitud mide campos presentes, unicidad claves no repetidas, validez reglas de dominio y consistencia relaciones entre datos.

**Búsqueda** completeness, uniqueness, validity, consistency

**Para recordar** Define qué campos deben ser obligatorios; no todos los NULL son errores.

#### Medir calidad de clientes

```sql
SELECT COUNT(*) AS filas,COUNT_IF(country IS NULL) AS sin_pais,COUNT(DISTINCT customer_id) AS ids FROM customers;
```

**Resultado esperado** 5 filas, 1 sin país, 5 IDs distintos.

### Constraints y quarantine tables

**Clave** `constraints-y-quarantine-tables`

**Definición** Las restricciones de tabla rechazan ciertas escrituras inválidas; una cuarentena conserva registros para investigación. Expectations permiten controlar calidad en pipelines.

**Búsqueda** constraint, check, not null, quarantine, expectations

**Para recordar** Las PK/FK informativas de Unity Catalog no sustituyen pruebas de unicidad.

#### Separar un registro inválido

```sql
SELECT * FROM VALUES (1,100),(2,-5) AS x(id,amount) WHERE amount<0;
```

**Resultado esperado** (2,-5); puede persistirse en una tabla de cuarentena de laboratorio.

### Freshness, profiling y drift

**Clave** `freshness-profiling-y-drift`

**Definición** Freshness mide antigüedad de datos; profiling resume distribución, nulos y otras métricas. Drift indica cambio en distribuciones respecto a una referencia.

**Búsqueda** freshness, profiling, drift, anomaly detection

**Para recordar** Una anomalía requiere contexto antes de clasificarse como error.

**Nota** La fecha fija simula una evaluación reproducible; en producción usarías una fecha de referencia acordada.

#### Medir la última fecha de pedidos

```sql
SELECT MAX(order_date) AS ultimo,DATEDIFF(DATE'2026-09-12',MAX(order_date)) AS atraso FROM orders;
```

**Resultado esperado** ultimo=2026-09-10, atraso=2 días.

### Data contracts, SLA y SLO

**Clave** `data-contracts-sla-y-slo`

**Definición** Un contrato de datos fija esquema, semántica, calidad y responsabilidades; SLA/SLO definen compromisos u objetivos medibles de servicio.

**Búsqueda** data contract, SLA, SLO, alert

**Para recordar** Una métrica debe tener ventana, unidad y umbral explícitos.

#### Establecer un objetivo de frescura

1. Define que pedidos Silver debe actualizarse cada día antes de las 07:00.
2. Mide el último commit o marcador de ingesta confirmado.
3. Emite una alerta si el retraso excede el umbral acordado.

**Resultado esperado** El incumplimiento queda registrado con responsable y hora de detección.

## System Tables y FinOps

**Clave** `system-tables-y-finops`

### Definición

**Clave** `definicion`

**Definición** Las system tables exponen telemetría de uso, auditoría y recursos según cuenta y región. FinOps usa esa información para controlar y atribuir costos.

**Búsqueda** system tables, FinOps, billing, DBU

**Para recordar** El acceso depende de permisos y disponibilidad de cada tabla.

#### Explorar los esquemas del sistema

```sql
SHOW SCHEMAS IN system;
```

**Resultado esperado** Lista de esquemas de sistema visibles; no se garantiza acceso a todos.

### Billing usage y list prices

**Clave** `billing-usage-y-list-prices`

**Definición** system.billing.usage contiene consumo facturable; system.billing.list_prices registra precios de lista con vigencia y SKU. Una DBU mide consumo de plataforma según producto.

**Búsqueda** system.billing.usage, list_prices, DBU, cost

**Para recordar** Consumo DBU no es costo monetario ni incluye necesariamente infraestructura externa.

**Nota** Para estimar precio de lista cruza SKU, cloud, unidad y vigencia; descuentos reales pueden diferir.

#### Resumir consumo por SKU

```sql
SELECT sku_name,usage_unit,SUM(usage_quantity) AS consumo FROM system.billing.usage
WHERE usage_date>=CURRENT_DATE()-INTERVAL 7 DAYS GROUP BY sku_name,usage_unit ORDER BY consumo DESC;
```

**Resultado esperado** Filas de consumo por SKU y unidad del periodo; valores dependen de la cuenta.

### Auditoría, query history y lineage

**Clave** `auditoria-query-history-y-lineage`

**Definición** Las tablas de auditoría, historial de consultas y linaje permiten investigar acciones, consultas y dependencias registradas.

**Búsqueda** system.access.audit, system.query.history, table_lineage

**Para recordar** No concedas acceso de auditoría a quien no lo necesite.

#### Inspeccionar metadatos de auditoría

```sql
DESCRIBE system.access.audit;
```

**Resultado esperado** Columnas y tipos disponibles; requiere privilegios de lectura sobre el esquema y la tabla.

### Historial de compute y Lakeflow Jobs

**Clave** `historial-de-compute-y-lakeflow-jobs`

**Definición** Los esquemas de sistema disponibles contienen metadatos o timelines de compute y jobs para analizar ejecuciones, estados y uso.

**Búsqueda** system.compute, system.lakeflow, job_run_timeline

**Para recordar** No todas las tablas tienen la misma retención o alcance regional.

#### Encontrar las tablas de historial de jobs

```sql
SHOW TABLES IN system.lakeflow;
```

**Resultado esperado** Lista de tablas visibles, como timelines de ejecución cuando están disponibles.

### Budgets, tags, chargeback y showback

**Clave** `budgets-tags-chargeback-y-showback`

**Definición** Presupuestos y etiquetas ayudan a asignar consumo por equipo o proyecto. Showback informa costo; chargeback lo imputa internamente.

**Búsqueda** budget, cost allocation, tags, chargeback, showback

**Para recordar** Una alerta de presupuesto no equivale necesariamente a un límite de gasto.

#### Atribuir consumo a un proyecto

1. Aplica una etiqueta de costo a recursos compatibles del proyecto.
2. Agrupa el uso facturable por etiqueta y SKU.
3. Compara con el presupuesto y revisa recursos no etiquetados.

**Resultado esperado** Se produce un reporte de atribución y se identifican costos sin asignar.

## SQL avanzado

**Clave** `sql-avanzado`

### Definición

**Clave** `definicion`

**Definición** Databricks SQL incorpora extensiones para transformar datos, parametrizar consultas y ejecutar lógica procedural. Comprueba la disponibilidad por Runtime y warehouse.

**Búsqueda** SQL avanzado, SQL scripting, parameter markers

**Para recordar** La referencia indica qué entorno admite cada sentencia.

**Nota** Configura el parameter marker en un cliente compatible.

#### Construir un resultado parametrizable

```sql
SELECT :importe * 2 AS resultado;
```

**Resultado esperado** Con importe numérico 10, resultado=20.

### SQL scripting, variables y control de flujo

**Clave** `sql-scripting-variables-y-control-de-flujo`

**Definición** SQL scripting agrupa sentencias en bloques y permite variables, condiciones y bucles. Sirve para lógica secuencial sin salir de SQL.

**Búsqueda** BEGIN END, DECLARE, SET VAR, IF, WHILE, FOR, LOOP

**Para recordar** Un bloque procedural no implica por sí mismo atomicidad de todas las operaciones.

**Nota** Ejecuta el bloque completo en entorno compatible con SQL scripting; los condition handlers y algunas características requieren versiones más recientes.

#### Calcular un indicador mediante variable local

```sql
BEGIN
  DECLARE n INT DEFAULT 0;
  SET n = (SELECT COUNT(*) FROM orders);
  IF n > 0 THEN
    SELECT n AS pedidos;
  END IF;
END;
```

**Resultado esperado** Una fila pedidos=8.

### CREATE PROCEDURE, CALL y condition handlers

**Clave** `create-procedure-call-y-condition-handlers`

**Definición** Los procedimientos encapsulan lógica SQL invocable con CALL; los condition handlers gestionan excepciones dentro de bloques compatibles.

**Búsqueda** CREATE PROCEDURE, CALL, handlers, exceptions

**Para recordar** No ocultes errores que deberían detener un proceso.

**Nota** Consulta sintaxis y privilegios actuales de CREATE PROCEDURE; no está disponible en todos los Runtime.

#### Definir un procedimiento de conteo

1. En un esquema de laboratorio con soporte de procedimientos, crea un procedimiento que ejecute `SELECT COUNT(*) FROM orders`.
2. Invócalo con CALL usando el nombre registrado.
3. Configura un handler solo para errores que tengan una recuperación definida.

**Resultado esperado** El procedimiento devuelve el conteo 8 según su implementación y cliente.

### UDF y UDTF SQL

**Clave** `udf-y-udtf-sql`

**Definición** Una UDF escalar devuelve un valor; una UDTF devuelve un conjunto de filas. Pueden registrar reglas reutilizables con permisos.

**Búsqueda** create function, UDF, UDTF, table function

**Para recordar** No crees una función cuando una expresión nativa ya resuelve el problema.

**Nota** Requiere CREATE FUNCTION en el esquema; es una tasa ilustrativa, no una regla fiscal aplicable a toda venta.

#### Registrar una función de impuesto de práctica

```sql
CREATE OR REPLACE FUNCTION lab_tax(x DECIMAL(10,2)) RETURNS DECIMAL(12,2) RETURN x*0.16;
SELECT lab_tax(100.00) AS impuesto;
```

**Resultado esperado** 16.00.

### Parameter markers e IDENTIFIER

**Clave** `parameter-markers-e-identifier`

**Definición** Los parameter markers enlazan valores; IDENTIFIER convierte una expresión permitida en un identificador SQL, por ejemplo el nombre de una tabla.

**Búsqueda** :param, ?, IDENTIFIER, parameter binding

**Para recordar** Un nombre de tabla no se usa como un valor literal normal.

**Nota** Requiere entorno compatible con IDENTIFIER y parámetros nombrados.

#### Seleccionar una tabla y filtrar un monto

```python
q='SELECT COUNT(*) AS n FROM IDENTIFIER(:tabla) WHERE amount >= :monto'
print(spark.sql(q,args={'tabla':'orders','monto':200}).first()['n'])
```

El parámetro tabla identifica el objeto; monto se enlaza como valor, sin construir SQL mediante concatenación.

**Resultado esperado** 2.

### PIVOT y UNPIVOT

**Clave** `pivot-y-unpivot`

**Definición** PIVOT transforma valores de una dimensión en columnas con una agregación. UNPIVOT convierte columnas seleccionadas en filas.

**Búsqueda** pivot, unpivot, wide, long

**Para recordar** PIVOT cambia el grano y puede producir columnas NULL.

#### Obtener columnas por estado

```sql
SELECT * FROM (SELECT status,amount FROM orders)
PIVOT (SUM(amount) FOR status IN ('completed' AS completados,'cancelled' AS cancelados));
```

PIVOT convierte cada estado especificado en una columna de suma.

**Resultado esperado** Una fila completados=950.00 y cancelados=220.00.

### Higher-order functions y lambdas

**Clave** `higher-order-functions-y-lambdas`

**Definición** Las funciones de orden superior aplican una expresión lambda a elementos de colecciones, como transform y filter. Evitan explotar filas cuando no es necesario.

**Búsqueda** transform, filter, aggregate, lambda, array

**Para recordar** Una lambda sobre un array conserva la colección como valor.

#### Duplicar montos de un arreglo

```sql
SELECT transform(array(10,20,30),x -> x*2) AS valores;
```

**Resultado esperado** [20,40,60].

### Metadatos: SHOW, DESCRIBE y INFORMATION_SCHEMA

**Clave** `metadatos-show-describe-y-information-schema`

**Definición** SHOW enumera objetos; DESCRIBE expone estructura y detalles; information schema permite consultar metadatos con SQL.

**Búsqueda** show, describe extended, information_schema, metadata

**Para recordar** Los metadatos visibles dependen de tus privilegios.

#### Contar columnas de customers

```sql
SELECT COUNT(*) AS columnas FROM information_schema.columns WHERE table_schema='alldoc_lab' AND table_name='customers';
```

**Resultado esperado** 4 columnas.

## Análisis especializado

**Clave** `analisis-especializado`

### Definición

**Clave** `definicion`

**Definición** Databricks admite análisis estadístico, geoespacial, temporal y de datos no estructurados con funciones y servicios especializados. Selecciona el tipo y motor adecuados.

**Búsqueda** advanced analytics, geospatial, time series, unstructured data

**Para recordar** No asumas que todas las funciones están disponibles en todos los entornos.

#### Calcular un resumen estadístico

```sql
SELECT MIN(amount),MAX(amount),AVG(amount) FROM orders;
```

**Resultado esperado** 70.00, 300.00, 146.25.

### Geoespacial: GEOMETRY, GEOGRAPHY, ST y H3

**Clave** `geoespacial-geometry-geography-st-y-h3`

**Definición** GEOMETRY modela coordenadas planas según referencia espacial; GEOGRAPHY representa coordenadas geográficas en entornos compatibles. H3 indexa el espacio en celdas jerárquicas.

**Búsqueda** geometry, geography, ST_, H3, SRID

**Para recordar** No interpretes grados como metros.

**Nota** Verifica disponibilidad de H3 y de los tipos GEOMETRY/GEOGRAPHY por separado; longitud va antes de latitud.

#### Obtener el índice H3 de un punto

```sql
SELECT h3_longlatash3(-99.1332,19.4326,8) AS celda;
```

**Resultado esperado** Un entero H3 de resolución 8 para esas coordenadas.

### Series temporales y resampling

**Clave** `series-temporales-y-resampling`

**Definición** El análisis temporal agrupa por intervalos y calcula comparaciones; resampling ajusta la frecuencia de observaciones. Para fechas faltantes puede necesitarse un calendario.

**Búsqueda** time series, date_trunc, moving average, resampling

**Para recordar** Un día sin fila no equivale a ventas de cero sin una regla explícita.

#### Comparar ventas mensuales

```sql
WITH m AS (SELECT date_trunc('MONTH',order_date) AS mes,SUM(amount) AS ventas FROM orders WHERE status='completed' GROUP BY 1)
SELECT mes,ventas,ventas-LAG(ventas) OVER(ORDER BY mes) AS cambio FROM m ORDER BY mes;
```

**Resultado esperado** Agosto 300, cambio NULL; septiembre 650, cambio 350.

### Estadística y percentiles

**Clave** `estadistica-y-percentiles`

**Definición** Correlación mide asociación lineal, desviación estándar dispersión y percentiles posición en una distribución. La correlación no prueba causalidad.

**Búsqueda** corr, stddev, percentile, percentile_approx

**Para recordar** Distingue muestra y población cuando uses desviación estándar.

#### Calcular mediana exacta

```sql
SELECT percentile(amount,0.5) AS mediana FROM orders;
```

**Resultado esperado** 125.00 (promedio de los valores centrales 100 y 150).

### Cohortes, retención y funnels

**Clave** `cohortes-retencion-y-funnels`

**Definición** Las cohortes agrupan entidades por evento inicial; retención mide regreso a un periodo posterior; un funnel mide progresión por pasos definidos.

**Búsqueda** cohort, retention, funnel, conversion

**Para recordar** Cada paso necesita población y denominador explícitos.

**Nota** Para retención une estas cohortes con compras posteriores; no confundas pedidos con clientes.

#### Identificar primera compra y cohortes

```sql
WITH primeras AS (SELECT customer_id,MIN(order_date) AS primera FROM orders WHERE status='completed' GROUP BY customer_id)
SELECT date_format(primera,'yyyy-MM') AS cohorte,COUNT(*) AS clientes FROM primeras GROUP BY 1 ORDER BY 1;
```

**Resultado esperado** 2026-08: 1; 2026-09: 3.

### Datos no estructurados y AI Functions

**Clave** `datos-no-estructurados-y-ai-functions`

**Definición** Documentos, imágenes y audio pueden almacenarse en volumes y procesarse con modelos o AI Functions compatibles. Conserva referencias al original y resultados derivados.

**Búsqueda** unstructured files, binaryFile, ai_parse_document, ai functions

**Para recordar** Valida salidas generadas y protege datos sensibles.

**Nota** El resultado depende del documento, función, modelo y disponibilidad.

#### Diseñar extracción de facturas

1. Guarda PDFs de prueba sin datos sensibles en un volumen autorizado.
2. Usa la función de análisis de documentos disponible para extraer campos.
3. Compara importes extraídos con facturas conocidas y registra errores.

**Resultado esperado** Tabla de resultados con referencia de archivo, campos extraídos y estado de validación.

### Tiempo real y baja latencia

**Clave** `tiempo-real-y-baja-latencia`

**Definición** El procesamiento de baja latencia reduce el tiempo entre evento y resultado. Las capacidades real-time, endpoints y compute de servicio tienen requisitos específicos.

**Búsqueda** real-time, streaming, low latency, concurrency

**Para recordar** Mide latencia de extremo a extremo, no solo tiempo de SQL.

#### Definir prueba de latencia

1. Envía eventos con timestamp de origen a un flujo de prueba.
2. Registra el instante en que son consultables en destino.
3. Calcula la distribución de latencia y compara con el objetivo.

**Resultado esperado** Se obtiene una medición reproducible de retraso, sin asumir que un producto garantiza una latencia fija.

### Retención por cohorte

**Clave** `retencion-por-cohorte`

**Definición** La retención mide cuántas entidades de una población inicial regresan en un periodo posterior. Cuenta clientes distintos, no pedidos.

**Búsqueda** retention, cohort, active customers, denominator

**Para recordar** Incluye en el denominador a todos los integrantes de la cohorte inicial.

#### Medir retención de agosto a septiembre

```sql
WITH a AS (SELECT DISTINCT customer_id FROM orders WHERE status='completed' AND date_format(order_date,'yyyy-MM')='2026-08'),
s AS (SELECT DISTINCT customer_id FROM orders WHERE status='completed' AND date_format(order_date,'yyyy-MM')='2026-09')
SELECT COUNT(*) AS inicial,COUNT(s.customer_id) AS regreso,100.0*COUNT(s.customer_id)/COUNT(*) AS pct FROM a LEFT JOIN s USING(customer_id);
```

La unión izquierda conserva a quienes compraron en agosto aunque no vuelvan en septiembre.

**Resultado esperado** inicial=1, regreso=0, pct=0.

### Funnel de conversión

**Clave** `funnel-de-conversion`

**Definición** Un funnel calcula la progresión de entidades entre etapas definidas. Si el orden temporal es importante, comprueba que cada etapa ocurra después de la anterior.

**Búsqueda** funnel, conversion rate, stages

**Para recordar** Define el evento de entrada y la ventana antes de contar.

#### Medir el paso de clientes registrados a compradores

```sql
SELECT COUNT(*) AS registrados,COUNT_IF(n>0) AS compradores FROM (SELECT c.customer_id,COUNT(o.order_id) AS n FROM customers c LEFT JOIN orders o ON c.customer_id=o.customer_id AND o.status='completed' GROUP BY c.customer_id);
```

**Resultado esperado** registrados=5, compradores=4; conversión=80%.

## DevOps y DataOps

**Clave** `devops-y-dataops`

### Definición

**Clave** `definicion`

**Definición** DevOps y DataOps gestionan cambios reproducibles de código, infraestructura y datos. Incluyen versionado, pruebas, despliegue y operación.

**Búsqueda** devops, dataops, CI/CD, source control

**Para recordar** El código y configuración deben poder reproducirse sin cambios manuales ocultos.

#### Versionar una transformación

1. Guarda la consulta de lab_gold en un archivo SQL de un Git folder.
2. Crea una rama y un commit con el cambio.
3. Revisa el diff antes de integrar.

**Resultado esperado** El cambio queda identificable por commit y puede revisarse.

### Git y CI/CD

**Clave** `git-y-ci-cd`

**Definición** Git registra cambios; CI valida código con pruebas; CD despliega versiones aprobadas a entornos. GitHub, GitLab y Azure DevOps pueden ejecutar estos flujos.

**Búsqueda** git, branch, commit, pull request, CI/CD

**Para recordar** No despliegues desde una rama sin pruebas ni revisión.

#### Validar una modificación de ventas

1. Abre un pull request que cambia el filtro de ventas.
2. Ejecuta pruebas de conteo y suma con los datos de práctica.
3. Bloquea el merge si las pruebas fallan.

**Resultado esperado** El pipeline verifica el cambio antes del despliegue.

### Declarative Automation Bundles

**Clave** `declarative-automation-bundles`

**Definición** Los bundles (antes Asset Bundles) definen recursos Databricks y código con configuración YAML versionada. Permiten validar, desplegar y ejecutar por target.

**Búsqueda** bundles, databricks.yml, asset bundles, deploy, YAML

**Para recordar** Valida y usa un target no productivo para practicar.

**Nota** Ejecuta en un proyecto inicializado con `databricks bundle init`, target dev y permisos; revisa recursos antes de desplegar.

#### Validar y desplegar un bundle de desarrollo

```bash
databricks bundle validate -t dev
databricks bundle deploy -t dev
```

**Resultado esperado** La validación comprueba configuración; el despliegue crea o actualiza recursos declarados.

### Variables, targets y configuración YAML

**Clave** `variables-targets-y-configuracion-yaml`

**Definición** Los targets permiten variar configuración por entorno; variables parametrizan valores como catálogo y tamaño. YAML representa recursos y dependencias declarativas.

**Búsqueda** bundle targets, variables, YAML, environments

**Para recordar** Separa nombres de entorno de lógica del pipeline.

**Nota** Fragmento de databricks.yml; reemplaza catálogos por los autorizados. Un bundle funcional añade resources y archivos.

#### Definir una variable por entorno

```yaml
bundle:
  name: alldoc_lab
variables:
  catalog:
    default: main
targets:
  dev:
    mode: development
    variables:
      catalog: lab_catalog
```

**Resultado esperado** Configuración con variable catalog=lab_catalog al seleccionar dev.

### Terraform e infraestructura como código

**Clave** `terraform-e-infraestructura-como-codigo`

**Definición** Terraform declara recursos y conserva estado para reconciliar infraestructura. Se usa para configurar recursos cloud y Databricks con providers compatibles.

**Búsqueda** Terraform, IaC, state, provider, plan

**Para recordar** Revisa el plan antes de aplicar; protege el estado.

**Nota** Requiere proyecto Terraform configurado, provider Databricks y credenciales autorizadas.

#### Inspeccionar cambios de infraestructura

```bash
terraform init
terraform plan
```

**Resultado esperado** Plan de recursos por crear, modificar o eliminar; todavía no aplica cambios.

### Testing: unit, integration y data quality

**Clave** `testing-unit-integration-y-data-quality`

**Definición** Las pruebas unitarias verifican reglas aisladas, las de integración conectan componentes y las de calidad verifican datos resultantes.

**Búsqueda** unit test, integration test, pytest, assert

**Para recordar** Prueba casos normales, nulos y ausencia de coincidencias.

#### Verificar una métrica conocida

```python
d=spark.table('orders').filter("status='completed'")
assert d.count()==6
assert d.agg(F.sum('amount')).first()[0]==950
```

**Resultado esperado** Las aserciones pasan con el dataset inicial; fallan si cambia una regla o el origen.

### Autenticación de automatización y SDK

**Clave** `autenticacion-de-automatizacion-y-sdk`

**Definición** CLI, SDK y REST automatizan operaciones; OAuth M2M con service principals es una opción para procesos no interactivos.

**Búsqueda** Databricks SDK, REST API, OAuth M2M, PAT

**Para recordar** No reutilices una credencial personal como dependencia de producción.

**Nota** Instala databricks-sdk y configura autenticación unificada fuera del código.

#### Listar jobs desde Python

```python
from databricks.sdk import WorkspaceClient
w=WorkspaceClient()
for job in w.jobs.list(limit=5):
    print(job.job_id,job.settings.name)
```

**Resultado esperado** Se muestran IDs y nombres de jobs visibles para la identidad; puede no haber ninguno.

### Logging, auditoría y observabilidad de despliegues

**Clave** `logging-auditoria-y-observabilidad-de-despliegues`

**Definición** Los logs registran eventos operativos; la auditoría registra acciones de seguridad; la observabilidad relaciona ejecuciones, datos y métricas.

**Búsqueda** logging, audit, run_id, system tables

**Para recordar** Registra contexto sin almacenar credenciales ni PII innecesaria.

#### Registrar una ejecución de laboratorio

```python
import logging
logging.basicConfig(level=logging.INFO)
logging.getLogger('alldoc').warning('pedidos_procesados=%s',spark.table('orders').count())
```

**Resultado esperado** Mensaje de log con pedidos_procesados=8; el formato depende del entorno.

## Machine Learning y MLflow

**Clave** `machine-learning-y-mlflow`

### Definición

**Clave** `definicion`

**Definición** Databricks integra entrenamiento, seguimiento de experimentos, registro y despliegue de modelos. MLflow permite registrar información del ciclo de vida del modelo.

**Búsqueda** machine learning, MLflow, MLOps

**Para recordar** No confundas métrica de entrenamiento con rendimiento en producción.

#### Definir una evaluación de ejemplo

1. Divide un dataset histórico etiquetado en entrenamiento y validación.
2. Entrena un modelo de predicción con los datos de entrenamiento.
3. Evalúa en validación y registra la métrica.

**Resultado esperado** Una métrica de validación separada de la de entrenamiento.

### Entrenamiento, evaluación e inferencia

**Clave** `entrenamiento-evaluacion-e-inferencia`

**Definición** Entrenar ajusta parámetros; evaluar estima calidad con datos reservados; inferir genera predicciones sobre entradas nuevas. scikit-learn, XGBoost y Spark MLlib cubren distintos escenarios.

**Búsqueda** training, evaluation, inference, sklearn, XGBoost, MLlib

**Para recordar** Evita leakage: no uses información futura como variable de entrenamiento.

**Nota** Ejemplo sintético de API, no evaluación estadística de un modelo real; requiere scikit-learn.

#### Entrenar una regresión mínima

```python
from sklearn.linear_model import LinearRegression
m=LinearRegression().fit([[1],[2],[3]],[10,20,30])
print(round(m.predict([[4]])[0],2))
```

**Resultado esperado** 40.00.

### MLflow experiments, runs y artifacts

**Clave** `mlflow-experiments-runs-y-artifacts`

**Definición** Un experiment reúne runs. Cada run puede guardar parámetros, métricas y artefactos, además de referencias al modelo.

**Búsqueda** mlflow, experiment, start_run, log_param, log_metric, artifact

**Para recordar** Registra también versión de datos y código cuando sea relevante.

**Nota** Configura un experimento con permisos; la métrica es ilustrativa, no medida de una evaluación real.

#### Registrar un experimento de prueba

```python
import mlflow
with mlflow.start_run(run_name='all_doc_demo'):
    mlflow.log_param('model','baseline')
    mlflow.log_metric('mae',2.5)
    mlflow.log_text('dataset de ejemplo','contexto.txt')
```

**Resultado esperado** Un run con parámetro model=baseline, métrica mae=2.5 y artefacto contexto.txt.

### Model Registry, versiones y aliases

**Clave** `model-registry-versiones-y-aliases`

**Definición** El registro identifica modelos y sus versiones; los aliases permiten referenciar versiones por una etiqueta reutilizable, por ejemplo champion.

**Búsqueda** registered model, model version, alias, Unity Catalog

**Para recordar** Un alias puede cambiar: conserva la versión concreta en auditoría.

#### Promover una versión validada

1. Registra un modelo de laboratorio en Unity Catalog con firma de entrada/salida.
2. Valida una versión nueva con un dataset de prueba.
3. Asigna un alias de despliegue a esa versión.

**Resultado esperado** El alias referencia la versión validada y puede actualizarse cuando exista otra aprobada.

### Feature engineering y Feature Store

**Clave** `feature-engineering-y-feature-store`

**Definición** Las feature tables contienen variables reutilizables con claves y, cuando aplica, timestamps para entrenamiento e inferencia.

**Búsqueda** feature engineering, feature table, feature store, point-in-time

**Para recordar** Las features temporales deben calcularse con información disponible en el momento de predicción.

**Nota** Para registrar como feature table, añade requisitos de claves y metadatos del servicio compatible.

#### Preparar variables de cliente

```sql
SELECT customer_id,COUNT(*) AS n,SUM(amount) AS monto FROM orders WHERE status='completed' AND order_date<DATE'2026-09-01' GROUP BY customer_id;
```

**Resultado esperado** (1,2,300).

### AutoML y selección de modelos

**Clave** `automl-y-seleccion-de-modelos`

**Definición** AutoML automatiza pruebas de candidatos y genera resultados de experimentación según configuración y disponibilidad. No sustituye la elección correcta de variable objetivo y evaluación.

**Búsqueda** AutoML, hyperparameters, experiment, model selection

**Para recordar** No uses datos de validación para seleccionar y evaluar indefinidamente sin una prueba final.

#### Comparar candidatos de regresión

1. Selecciona un dataset etiquetado y el objetivo numérico.
2. Configura un experimento AutoML compatible con una métrica y presupuesto.
3. Compara candidatos y valida el elegido en datos reservados.

**Resultado esperado** Lista de candidatos con métricas, si la ejecución termina correctamente.

### Model Serving y endpoints

**Clave** `model-serving-y-endpoints`

**Definición** Model Serving ofrece endpoints administrados para inferencia. Los clientes envían entradas según la firma y reciben predicciones.

**Búsqueda** model serving, endpoint, inference, REST

**Para recordar** Valida esquema, permisos y costos antes de publicar.

#### Probar un endpoint de laboratorio

1. Despliega una versión de modelo registrada en un endpoint de prueba.
2. Envía una entrada conforme a su firma.
3. Revisa el resultado y latencia desde la interfaz de prueba.

**Resultado esperado** Respuesta de inferencia o error explícito de esquema/autenticación.

### MLOps, data drift y model drift

**Clave** `mlops-data-drift-y-model-drift`

**Definición** MLOps organiza despliegue, monitoreo y reentrenamiento. Data drift detecta cambios de entradas y model drift cambios en comportamiento o rendimiento del modelo.

**Búsqueda** MLOps, monitoring, drift, retraining

**Para recordar** El cambio de distribución no prueba por sí solo que el modelo empeoró.

#### Detectar deterioro de un modelo

1. Registra métricas y distribución de entradas en un periodo de referencia.
2. Compara producción con la referencia y usa etiquetas reales cuando estén disponibles.
3. Si hay deterioro confirmado, evalúa un candidato antes de promoverlo.

**Resultado esperado** Se distingue alerta de distribución, caída de calidad y decisión de reentrenamiento.

## Inteligencia artificial generativa

**Clave** `inteligencia-artificial-generativa`

### Definición

**Clave** `definicion`

**Definición** La IA generativa produce respuestas o contenido mediante modelos. Databricks integra APIs, búsqueda, despliegue, evaluación y gobernanza para aplicaciones de IA.

**Búsqueda** LLM, generative AI, Mosaic AI, AI platform

**Para recordar** Una salida generada puede ser incorrecta aunque suene convincente.

#### Definir una prueba de respuesta

1. Escribe una pregunta de negocio con respuesta conocida.
2. Envía al modelo un prompt con el contexto permitido.
3. Compara respuesta y referencias con el resultado de SQL.

**Resultado esperado** Se registra si la respuesta coincide con la referencia, no una garantía de acierto.

### LLMs, prompting e inferencia

**Clave** `llms-prompting-e-inferencia`

**Definición** Un LLM genera texto condicionado por un prompt. Los parámetros de inferencia afectan comportamiento, longitud y costos.

**Búsqueda** LLM, prompt, temperature, max tokens

**Para recordar** No incluyas secretos ni datos no autorizados en prompts.

#### Solicitar un resumen controlado

1. Usa un endpoint de modelo autorizado en la interfaz de prueba.
2. Envía: «Resume en una oración: completed=6, cancelled=2».
3. Comprueba que mantenga ambos conteos.

**Resultado esperado** Texto de salida variable; el criterio de éxito es preservar 6 completados y 2 cancelados.

### Foundation Model APIs y AI Functions

**Clave** `foundation-model-apis-y-ai-functions`

**Definición** Foundation Model APIs permiten consumir modelos compatibles mediante endpoints; las AI Functions incorporan inferencia y transformaciones de IA en SQL según disponibilidad.

**Búsqueda** Foundation Model APIs, ai_query, AI Functions

**Para recordar** Verifica firma del modelo, permisos y costo antes de ejecutar.

**Nota** No se presupone un nombre de endpoint universal ni una salida determinista.

#### Clasificar texto con una función compatible

1. Selecciona un modelo de clasificación autorizado.
2. Envía un texto de prueba mediante la función SQL o API soportada.
3. Guarda etiqueta y versión de modelo y compáralas con un ejemplo etiquetado.

**Resultado esperado** Una etiqueta o respuesta del modelo y un registro de evaluación.

### Embeddings y AI Search

**Clave** `embeddings-y-ai-search`

**Definición** Un embedding representa contenido como vector numérico. AI Search (búsqueda vectorial) indexa datos y recupera elementos similares con métricas y filtros compatibles.

**Búsqueda** embeddings, vector search, AI Search, vector index

**Para recordar** Similitud vectorial no significa igualdad ni relevancia garantizada.

#### Indexar descripciones de productos

1. Crea un dataset de productos con texto descriptivo e ID único.
2. Configura embeddings e índice AI Search compatible.
3. Busca «monitor para oficina» y revisa los IDs recuperados.

**Resultado esperado** Lista de productos ordenados por relevancia según índice y modelo; valida manualmente la pertinencia.

### RAG

**Clave** `rag`

**Definición** Retrieval-Augmented Generation recupera evidencia externa y la incorpora al contexto de generación. Se usa para responder con información específica del dominio.

**Búsqueda** RAG, retrieval, chunks, grounded answers

**Para recordar** RAG reduce algunas alucinaciones, pero no las elimina.

#### Responder con políticas de devolución

1. Divide documentos de prueba en fragmentos con referencia de origen.
2. Indexa y recupera fragmentos relevantes a una pregunta.
3. Pasa esos fragmentos al modelo y pide citar la fuente.

**Resultado esperado** Una respuesta con referencias verificables si la recuperación y generación son correctas.

### Agentes y tool calling

**Clave** `agentes-y-tool-calling`

**Definición** Un agente puede invocar herramientas autorizadas para obtener datos o ejecutar acciones, bajo reglas de control. Tool calling estructura las solicitudes a funciones externas.

**Búsqueda** agent, tool calling, workflow, function calling

**Para recordar** Valida argumentos y permisos antes de ejecutar una acción.

#### Diseñar una herramienta de consulta de ventas

1. Expón una función de solo lectura con parámetro de estado validado.
2. Permite al agente consultarla para responder sobre pedidos.
3. Rechaza argumentos ajenos a la lista admitida.

**Resultado esperado** Para completed se obtiene 6; una solicitud inválida no ejecuta SQL arbitrario.

### Evaluación, costos y Unity Gateway

**Clave** `evaluacion-costos-y-unity-gateway`

**Definición** Evalúa exactitud, seguridad, relevancia, latencia y costo; Unity Gateway (antes Unity AI Gateway) ayuda a aplicar controles y observabilidad según endpoints y configuración.

**Búsqueda** AI evaluation, Unity Gateway, Unity AI Gateway, guardrails, latency, cost

**Para recordar** Una métrica de calidad no sustituye controles de acceso.

#### Evaluar un conjunto de preguntas

1. Prepara preguntas con respuestas SQL de referencia.
2. Ejecuta el modelo autorizado y registra calidad, latencia y uso.
3. Revisa casos incorrectos y límites del endpoint/gateway.

**Resultado esperado** Reporte de calidad y consumo, sin afirmar que la evaluación garantiza todas las respuestas futuras.

### Databricks Apps

**Clave** `databricks-apps`

**Definición** Databricks Apps permite desplegar aplicaciones que usan recursos y datos autorizados de la plataforma. La identidad de la aplicación y del usuario determinan permisos según configuración.

**Búsqueda** Databricks Apps, app deployment, application resources

**Para recordar** No delegues privilegios de escritura innecesarios a una app de consulta.

#### Publicar una app de métricas

1. Crea una app de prueba con una interfaz para ventas completadas.
2. Asocia el warehouse y configura acceso mínimo a la tabla.
3. Despliega y prueba como usuario autorizado.

**Resultado esperado** La app muestra 950 para el dataset de referencia; un usuario sin permisos no obtiene acceso no autorizado.

## Integraciones externas

**Clave** `integraciones-externas`

### Definición

**Clave** `definicion`

**Definición** Databricks se conecta con herramientas de extracción, transformación, BI, orquestación y desarrollo. Selecciona conectores por responsabilidad, autenticación y soporte.

**Búsqueda** integration, connectors, interoperability

**Para recordar** Evita duplicar la orquestación y transformación en varias herramientas sin motivo.

#### Diseñar una integración de negocio

1. Define ingesta desde PostgreSQL.
2. Transforma en Databricks con SQL o PySpark.
3. Consume Gold desde Power BI.

**Resultado esperado** Cada componente tiene un propósito y permisos definidos.

### dbt

**Clave** `dbt`

**Definición** dbt transforma datos con modelos SQL, dependencias y pruebas. El adaptador de Databricks ejecuta modelos sobre compute compatible.

**Búsqueda** dbt, dbt-databricks, models, ref, tests

**Para recordar** ref() define una dependencia entre modelos; no extrae datos del origen.

**Nota** Fragmento de modelo dbt, no SQL directo; declara la fuente lab.orders y configura el adaptador.

#### Crear un modelo de pedidos completados

```sql
SELECT order_id,amount FROM {{ source('lab','orders') }} WHERE status='completed'
```

**Resultado esperado** El modelo contiene 6 filas cuando dbt compila y ejecuta contra los datos compartidos.

### Airflow y Azure Data Factory

**Clave** `airflow-y-azure-data-factory`

**Definición** Airflow y ADF orquestan procesos externos y pueden iniciar jobs o notebooks Databricks. Lakeflow Jobs también puede gestionar dependencias internas.

**Búsqueda** Airflow, ADF, orchestration, DatabricksRunNowOperator

**Para recordar** Un orquestador no reemplaza las transformaciones de Spark.

#### Lanzar un job desde un orquestador

1. Configura la conexión Databricks con identidad autorizada.
2. Define una tarea que ejecute el job de laboratorio por su ID.
3. Espera el resultado y registra el run_id.

**Resultado esperado** El orquestador informa éxito o fallo de la ejecución real del job.

### Fivetran, Airbyte y Kafka

**Clave** `fivetran-airbyte-y-kafka`

**Definición** Fivetran y Airbyte aportan conectores de ingesta; Kafka transporta eventos. Evalúa capacidades de CDC, latencia, costo y recuperación.

**Búsqueda** Fivetran, Airbyte, Kafka, data ingestion

**Para recordar** Un conector puede replicar datos sin aplicar reglas de negocio.

#### Replicar una tabla de origen

1. Configura un conector de prueba hacia un destino autorizado.
2. Ejecuta una carga inicial.
3. Modifica una fila de origen y verifica la propagación.

**Resultado esperado** La copia refleja el cambio según el modo y frecuencia de sincronización.

### Clientes BI y SQL Connector for Python

**Clave** `clientes-bi-y-sql-connector-for-python`

**Definición** Power BI, Tableau y Looker pueden usar conectores compatibles; SQL Connector for Python ejecuta consultas en un warehouse. JDBC/ODBC ofrecen interfaces estándar para otros clientes.

**Búsqueda** SQL connector, JDBC, ODBC, Python, Looker

**Para recordar** Usa el conector SQL para consultas; no es una sesión Spark distribuida.

**Nota** Requiere databricks-sql-connector; el ejemplo usa un token autorizado vía entorno, prefiere OAuth para producción.

#### Consultar desde Python externo

```python
import os
from databricks import sql
with sql.connect(server_hostname=os.environ['DATABRICKS_SERVER_HOSTNAME'],http_path=os.environ['DATABRICKS_HTTP_PATH'],access_token=os.environ['DATABRICKS_TOKEN']) as conn:
    with conn.cursor() as cur:
        cur.execute('SELECT 1 AS prueba')
        print(cur.fetchone()[0])
```

**Resultado esperado** 1, si el warehouse y credenciales son válidos.

### CI/CD externo y Terraform

**Clave** `ci-cd-externo-y-terraform`

**Definición** GitHub Actions, Azure DevOps y Jenkins pueden ejecutar validaciones, bundles y Terraform. Las credenciales deben gestionarse mediante identidades y secretos autorizados.

**Búsqueda** GitHub Actions, Azure DevOps, Jenkins, Terraform, CI/CD

**Para recordar** Separa permisos de validación de permisos de despliegue.

#### Definir etapas de entrega

1. Configura una etapa que ejecute pruebas y bundle validate.
2. Exige aprobación para el target de producción.
3. Despliega con identidad de servicio limitada.

**Resultado esperado** Solo una versión aprobada se despliega a producción.

### Migraciones de Snowflake, Redshift, Teradata y Hadoop

**Clave** `migraciones-de-snowflake-redshift-teradata-y-hadoop`

**Definición** Migrar implica inventario de fuentes, conversión de SQL, movimiento de datos y validación de semántica, costos y permisos.

**Búsqueda** migration, Snowflake, Redshift, Teradata, Hadoop

**Para recordar** Una consulta que compila puede devolver una métrica diferente.

#### Validar un informe migrado

1. Selecciona un informe y registra su resultado en origen para un periodo fijo.
2. Adapta funciones, tipos y nombres al dialecto Databricks.
3. Compara filas, agregados y casos de NULL.

**Resultado esperado** Se documentan equivalencias y diferencias antes de retirar el origen.

## Arquitectura empresarial

**Clave** `arquitectura-empresarial`

### Definición

**Clave** `definicion`

**Definición** La arquitectura empresarial define cómo se organizan datos, servicios, equipos y controles para cumplir requisitos a escala. Incluye diseño lógico y operativo.

**Búsqueda** enterprise architecture, lakehouse, data platform

**Para recordar** Diseña desde necesidades de negocio, no desde una lista de productos.

#### Diseñar un dominio de ventas

1. Identifica fuentes y responsables de pedidos y clientes.
2. Define contratos Bronze/Silver/Gold y permisos.
3. Elige compute, orquestación y métricas de calidad.

**Resultado esperado** Diseño con responsabilidades, flujos y controles verificables.

### Star schema, Snowflake schema y Data Vault

**Clave** `star-schema-snowflake-schema-y-data-vault`

**Definición** Star schema organiza hechos y dimensiones; snowflake schema normaliza dimensiones relacionadas; Data Vault separa claves de negocio, relaciones e históricos en hubs, links y satellites.

**Búsqueda** star schema, snowflake schema, Data Vault, hub, link, satellite

**Para recordar** Elige modelo según consumo, trazabilidad e historial necesarios.

#### Comparar modelados para pedidos

1. Define order_id como grano de hechos de pedido.
2. En estrella conecta dimensiones cliente y fecha.
3. En Data Vault representa claves de cliente/pedido en hubs, su relación en un link y atributos históricos en satellites.

**Resultado esperado** Dos modelos con objetivos distintos, no dos nombres para la misma estructura.

### Data Mesh, Data Fabric y data products

**Clave** `data-mesh-data-fabric-y-data-products`

**Definición** Data Mesh enfatiza responsabilidad por dominio y productos de datos; Data Fabric busca integrar acceso, metadatos y automatización a través de sistemas.

**Búsqueda** data mesh, data fabric, domain, data product

**Para recordar** Una estructura de catálogos no crea por sí sola responsabilidad de dominio.

#### Publicar un producto de datos de ventas

1. Asigna un dominio propietario de ventas Gold.
2. Publica contrato, descripción, permisos y objetivos de frescura.
3. Registra consumidores y canal de soporte.

**Resultado esperado** Producto de datos identificable con responsable y criterios de calidad.

### Data ownership y stewardship

**Clave** `data-ownership-y-stewardship`

**Definición** Ownership asigna responsabilidad por decisiones y acceso; stewardship mantiene definiciones, calidad y políticas. Las responsabilidades pueden distribuirse por dominio.

**Búsqueda** owner, steward, governance, responsibility

**Para recordar** El propietario técnico de una tabla no siempre es su responsable de negocio.

#### Asignar responsabilidades a una métrica

1. Identifica al responsable de la definición de ventas completadas.
2. Asigna a un steward la revisión de calidad y documentación.
3. Registra quién aprueba cambios de permisos y lógica.

**Resultado esperado** Responsabilidades explícitas para definición, operación y acceso.

### Escalabilidad, disponibilidad y resiliencia

**Clave** `escalabilidad-disponibilidad-y-resiliencia`

**Definición** Escalabilidad mantiene servicio al crecer la carga; disponibilidad mide acceso; resiliencia permite recuperarse de fallos. Diseña mecanismos de recuperación y pruebas.

**Búsqueda** scalability, availability, resilience, backup, disaster recovery

**Para recordar** No confíes en Time Travel como única estrategia de backup.

#### Probar recuperación del informe Gold

1. Conserva entradas, código y configuración recuperables.
2. Simula una pérdida de la tabla Gold en un entorno aislado.
3. Reconstrúyela y compara con las métricas esperadas.

**Resultado esperado** Se recuperan los totales de 950 y se mide el tiempo de recuperación.

### Lakebridge y modernización

**Clave** `lakebridge-y-modernizacion`

**Definición** Lakebridge ofrece herramientas para evaluar y asistir migraciones hacia Databricks. La conversión automatizada necesita revisión, pruebas y planificación del corte.

**Búsqueda** Lakebridge, migration assessment, transpilation, modernization

**Para recordar** No confundas conversión sintáctica con equivalencia semántica.

#### Planificar migración de consultas heredadas

1. Inventaría consultas y funciones específicas del motor de origen.
2. Evalúa conversiones con herramientas compatibles como Lakebridge.
3. Ejecuta validación de resultados y rendimiento por lote.

**Resultado esperado** Inventario de consultas convertidas, pendientes y verificadas.

### Well-Architected Lakehouse

**Clave** `well-architected-lakehouse`

**Definición** El enfoque Well-Architected revisa decisiones de seguridad, operación, confiabilidad, rendimiento, costos y otros aspectos de arquitectura.

**Búsqueda** well-architected, architecture review, best practices

**Para recordar** Revisa compromisos y riesgos de cada decisión, no solo una lista de servicios.

#### Revisar arquitectura de ventas

1. Evalúa permisos y red, recuperación, calidad y rendimiento del pipeline.
2. Mide consumo y define alertas operativas.
3. Registra riesgos, responsables y pruebas pendientes.

**Resultado esperado** Una revisión documentada con acciones concretas y criterios de aceptación.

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

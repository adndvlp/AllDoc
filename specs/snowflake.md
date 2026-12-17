> Las fichas se editan en [content/analisis-de-datos/snowflake](../content/analisis-de-datos/snowflake). Este archivo conserva los datos y las fuentes de la versión 1.

# Snowflake

**Clave** `snowflake`

**Área** Análisis de datos e Ingeniería de datos (ubicación propuesta; no consta en el catálogo entregado).

**Resumen** Plataforma de datos en la nube para consultar, almacenar, transformar, compartir y gobernar datos con SQL y APIs.

**Alcance** Fundamentos, SQL del dialecto Snowflake, carga y ELT, almacenamiento, rendimiento, costos, seguridad, colaboración, Python/Snowpark, desarrollo y servicios especializados. Complementa las fichas de SQL de AllDoc: recupera lo común con ejemplos Snowflake y profundiza en las diferencias. Las fichas avanzadas con infraestructura externa enseñan el flujo y su comprobación, no sustituyen un laboratorio de administración.

**Entorno** Snowflake (servicio cloud), Snowsight o cliente SQL conectado a una cuenta; no MySQL Workbench ni SQLite. Los ejemplos son de elaboración propia y sus resultados son esperados, no ejecutados contra una cuenta. Algunas funcionalidades requieren permisos, edición, región, integraciones, paquetes o consumo de créditos. Revisar la disponibilidad antes de habilitarlas.

## Datos compartidos

Los ejemplos SQL usan `ALLDOC_LAB.PRACTICE` y `ALLDOC_WH`. En una cuenta de pruebas, un administrador puede crear estos recursos o asignar equivalentes. No ejecutar DDL sobre producción. Para cada ficha, ejecutar solo su ejemplo tras esta preparación. Los objetos auxiliares con prefijo `DEMO_` se crean en la ficha correspondiente; cuando una ficha depende de otra se indica. Los ejemplos administrativos son procedimientos condicionados a permisos, no requisitos para leer las fichas.

### Preparación del laboratorio

```sql
-- Un rol autorizado debe disponer de CREATE WAREHOUSE y CREATE DATABASE.
CREATE WAREHOUSE IF NOT EXISTS ALLDOC_WH
  WAREHOUSE_SIZE = 'XSMALL' AUTO_SUSPEND = 60 AUTO_RESUME = TRUE
  INITIALLY_SUSPENDED = TRUE;
CREATE DATABASE IF NOT EXISTS ALLDOC_LAB;
CREATE SCHEMA IF NOT EXISTS ALLDOC_LAB.PRACTICE;
USE WAREHOUSE ALLDOC_WH;
USE DATABASE ALLDOC_LAB;
USE SCHEMA PRACTICE;
ALTER SESSION SET TIMEZONE = 'UTC';

CREATE OR REPLACE TABLE CUSTOMERS (
  CUSTOMER_ID NUMBER PRIMARY KEY, NAME VARCHAR NOT NULL,
  COUNTRY VARCHAR, SIGNUP_DATE DATE
);
INSERT INTO CUSTOMERS VALUES
 (1,'Ana','Mexico','2026-01-01'),(2,'Luis','Mexico','2026-01-05'),
 (3,'Marta','Spain','2026-01-10'),(4,'John','USA','2026-01-15'),
 (5,'Pedro','Mexico','2026-02-01'),(6,'Diego',NULL,'2026-02-02');
CREATE OR REPLACE TABLE ORDERS (
 ORDER_ID NUMBER PRIMARY KEY, CUSTOMER_ID NUMBER NOT NULL REFERENCES CUSTOMERS(CUSTOMER_ID),
 AMOUNT NUMBER(12,2) NOT NULL, ORDER_DATE DATE, STATUS VARCHAR, COUPON VARCHAR
);
INSERT INTO ORDERS VALUES
 (101,1,100,'2026-02-01','completed',NULL),
 (102,1,200,'2026-02-03','completed','SAVE'),
 (103,2,300,'2026-02-03','completed',NULL),
 (104,2,100,'2026-02-04','cancelled',NULL),
 (105,3,200,'2026-03-01','completed','SAVE'),
 (106,3,100,'2026-03-02','completed',NULL),
 (107,4,400,'2026-03-03','completed',NULL),
 (108,1,50,'2026-03-04','pending',NULL);
CREATE OR REPLACE TABLE PRODUCTS (PRODUCT_ID NUMBER PRIMARY KEY, NAME VARCHAR, CATEGORY VARCHAR, PRICE NUMBER(12,2));
INSERT INTO PRODUCTS VALUES (1,'Mouse','Electronics',100),(2,'Chair','Furniture',200),(3,'Desk','Furniture',300),(4,'Lamp','Furniture',50);
CREATE OR REPLACE TABLE ORDER_ITEMS (ITEM_ID NUMBER PRIMARY KEY, ORDER_ID NUMBER REFERENCES ORDERS(ORDER_ID), PRODUCT_ID NUMBER REFERENCES PRODUCTS(PRODUCT_ID), QUANTITY NUMBER, UNIT_PRICE NUMBER(12,2));
INSERT INTO ORDER_ITEMS VALUES (1,101,1,1,100),(2,102,2,1,200),(3,103,3,1,300),(4,104,1,1,100),(5,105,1,2,100),(6,106,1,1,100),(7,107,2,2,200),(8,108,4,1,50);
CREATE OR REPLACE TABLE LEADS (LEAD_ID NUMBER, EMAIL VARCHAR, SOURCE VARCHAR);
INSERT INTO LEADS VALUES (1,'ana@example.com','ads'),(2,'ana@example.com','organic'),(3,'luis@example.com','ads'),(4,NULL,'ads');
CREATE OR REPLACE TABLE EVENTS (EVENT_ID NUMBER, PAYLOAD VARIANT);
INSERT INTO EVENTS SELECT 1, PARSE_JSON('{"customer_id":1,"event":"purchase","items":[{"sku":"A","qty":2},{"sku":"B","qty":1}]}');
INSERT INTO EVENTS SELECT 2, PARSE_JSON('{"customer_id":2,"event":"visit","items":[]}');
```

Preparación reproducible: 6 clientes, 8 pedidos, 4 productos, 8 líneas, 4 leads y 2 eventos. Los seis pedidos completados suman 1300; febrero 600 y marzo 700. Pedro y Diego no tienen pedidos. Los importes de Ana, Luis y Marta empatan en 300 de ventas completadas; John suma 400. Las fechas están fijadas para no depender del día real. Las restricciones PK/FK en estas tablas estándar son informativas. Volver a ejecutar la preparación repone las tablas de muestra; no elimina otros objetos del laboratorio.

Para las fichas de carga, crear localmente `ventas.csv` con el siguiente contenido (UTF-8):

```csv
order_id,customer_id,amount,order_date,status,coupon
201,1,80,2026-03-05,completed,
202,2,120,2026-03-06,completed,SAVE
```

Para Python: `pip install "snowflake-connector-python[pandas]" snowflake-snowpark-python` en un entorno virtual. Configurar una conexión llamada `alldoc` en `connections.toml` con la cuenta, usuario, rol, warehouse, base y esquema anteriores y un método de autenticación permitido (por ejemplo SSO con `externalbrowser` si la organización lo admite). No guardar credenciales en los apuntes. Cada ejemplo Python que use `session` requiere una sesión abierta: `from snowflake.snowpark import Session; session = Session.builder.config("connection_name", "alldoc").create()`. Ejecuta la ficha antes de `session.close()`. Los ejemplos del conector abren y cierran su propia conexión.

## Fuentes

Documentación oficial consultada y referencias para ampliar las fichas. Los ejemplos y el dataset son originales. Las guías de producto avanzado son necesarias para adaptar los procedimientos a la cuenta real.

- [Key concepts and architecture](https://docs.snowflake.com/en/user-guide/intro-key-concepts): capas, cuentas, almacenamiento y servicios.
- [Snowflake editions](https://docs.snowflake.com/en/user-guide/intro-editions): diferencias de edición y disponibilidad.
- [Virtual warehouses](https://docs.snowflake.com/en/user-guide/warehouses): tamaños, clústeres, suspensión y cómputo.
- [Micro-partitions and data clustering](https://docs.snowflake.com/en/user-guide/tables-micro-partitions): metadatos físicos y pruning.
- [SQL reference](https://docs.snowflake.com/en/sql-reference) y [SQL commands](https://docs.snowflake.com/en/sql-reference-commands): sintaxis, DDL, DML, sesión, metadatos y transacciones.
- [SELECT](https://docs.snowflake.com/en/sql-reference/sql/select): EXCLUDE, REPLACE, RENAME y proyección.
- [SQL functions](https://docs.snowflake.com/en/sql-reference/functions): funciones escalares, agregaciones, tipos y conversiones.
- [JOIN](https://docs.snowflake.com/en/sql-reference/constructs/join) y [ASOF JOIN](https://docs.snowflake.com/en/sql-reference/constructs/asof-join): coincidencias, cardinalidad y series temporales.
- [QUALIFY](https://docs.snowflake.com/en/sql-reference/constructs/qualify) y [Window function syntax](https://docs.snowflake.com/en/sql-reference/functions-window-syntax): orden lógico, particiones, marcos y ranking.
- [Set operators](https://docs.snowflake.com/en/sql-reference/operators-query): UNION, BY NAME, INTERSECT, EXCEPT.
- [Constraints](https://docs.snowflake.com/en/sql-reference/constraints) y [release 10.12 (abril 2026)](https://docs.snowflake.com/en/release-notes/2026/10_12): restricciones y aplicación de CHECK.
- [Temporary and transient tables](https://docs.snowflake.com/en/user-guide/tables-temp-transient): persistencia y retención.
- [Databases, tables and views](https://docs.snowflake.com/en/guides-overview-db): objetos, tablas externas, formatos abiertos, hybrid y vistas.
- [Time Travel](https://docs.snowflake.com/en/user-guide/data-time-travel), [data availability](https://docs.snowflake.com/en/user-guide/data-availability) y [cloning](https://docs.snowflake.com/en/user-guide/object-clone): recuperación y copias.
- [Transactions](https://docs.snowflake.com/en/sql-reference/transactions): autocommit, DDL y aislamiento.
- [Snowflake Scripting](https://docs.snowflake.com/en/developer-guide/snowflake-scripting/index): variables, bloques, control, cursores y excepciones.
- [Data loading overview](https://docs.snowflake.com/en/user-guide/data-load-overview) y [loading data](https://docs.snowflake.com/en/user-guide/data-load-considerations-load): stages, COPY, historial, validación, formatos.
- [Data loading/unloading DDL](https://docs.snowflake.com/en/sql-reference/ddl-stage): stages, formatos e integraciones.
- [Semi-structured data](https://docs.snowflake.com/en/user-guide/semistructured-concepts) y [FLATTEN](https://docs.snowflake.com/en/sql-reference/functions/flatten): VARIANT, estructuras y expansión.
- [Snowpipe](https://docs.snowflake.com/en/user-guide/data-load-snowpipe-intro): pipes, COPY y Snowpipe Streaming.
- [Streams and Tasks](https://docs.snowflake.com/en/user-guide/data-pipelines-intro): CDC, tareas y pipelines.
- [Dynamic tables](https://docs.snowflake.com/en/user-guide/dynamic-tables/overview), [target lag](https://docs.snowflake.com/en/user-guide/dynamic-tables/best-practices) y [refresh modes](https://docs.snowflake.com/en/user-guide/dynamic-tables/refresh-modes): refresco y frescura.
- [Data quality](https://docs.snowflake.com/en/user-guide/data-quality-intro): Data Metric Functions y observación de calidad.
- [Optimizing query performance](https://docs.snowflake.com/en/user-guide/performance-query-options): clustering, search optimization y query acceleration.
- [Managing Snowflake](https://docs.snowflake.com/en/user-guide-manage): historial, diagnóstico, warehouses y administración.
- [Cost management](https://docs.snowflake.com/en/user-guide/cost-management-overview): créditos, presupuestos y control de consumo.
- [Securing Snowflake](https://docs.snowflake.com/en/guides-overview-secure), [access control best practices](https://docs.snowflake.com/en/user-guide/security-access-control-considerations) y [privileges](https://docs.snowflake.com/en/user-guide/security-access-control-privileges): RBAC, redes, autenticación y privilegios.
- [Join policies](https://docs.snowflake.com/en/user-guide/join-policies): interacción entre políticas de gobernanza.
- [User guide](https://docs.snowflake.com/en/user-guide): gobernanza, auditoría, colaboración, replicación y servicios de la plataforma.
- [Using the Python Connector](https://docs.snowflake.com/en/developer-guide/python-connector/python-connector-example) y [Python Connector API](https://docs.snowflake.com/en/developer-guide/python-connector/python-connector-api): conexión, bindings, cursores y pandas.
- [Snowpark developer guide](https://docs.snowflake.com/en/developer-guide/snowpark/python) y [Session API](https://docs.snowflake.com/en/developer-guide/snowpark/reference/python/latest/snowpark/api/snowflake.snowpark.Session): DataFrames, conexión y acciones.
- [Developer documentation](https://docs.snowflake.com/en/developer): CLI, APIs, aplicaciones, procedimientos y UDFs, Streamlit y Cortex.
- [Snowflake Python APIs](https://docs.snowflake.com/en/developer-guide/snowflake-python-api/snowflake-python-overview): administración de recursos desde Python.
- [Cortex Agents](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-agents): Analyst, Search y servicios de IA.
- [dbt Snowflake setup](https://docs.getdbt.com/docs/core/connect-data-platform/snowflake-setup): adaptador dbt y conexión.
- [Apache Airflow Snowflake provider](https://airflow.apache.org/docs/apache-airflow-providers-snowflake/stable/): conexión y operadores.
- [Terraform Snowflake provider](https://registry.terraform.io/providers/snowflakedb/snowflake/latest/docs): recursos de infraestructura como código.

### Cierre del laboratorio

Detén o elimina únicamente recursos creados para practicar. Comprueba primero que no son compartidos: tasks (incluidas raíces e hijos), dynamic tables, pipes, servicios de IA, runtimes y compute pools pueden generar consumo independiente del warehouse. Suspender ALLDOC_WH no detiene necesariamente esos servicios. Si toda la base y el warehouse son exclusivos y ya no necesitas los datos, un administrador autorizado puede eliminar `ALLDOC_LAB` y `ALLDOC_WH`; revisa además objetos a nivel de cuenta (roles, monitores, integraciones y demás) creados en pruebas. No elimines recursos de terceros.

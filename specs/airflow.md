> Las fichas se editan en [content/analisis-de-datos/airflow](../content/analisis-de-datos/airflow). Este archivo conserva los datos y las fuentes de la versión 1.

# Apache Airflow

**Clave** `airflow`

**Área** Ingeniería de datos / Orquestación (ubicación propuesta; no consta en la guía).

**Resumen** Define, programa, ejecuta y supervisa flujos de trabajo de datos mediante Python.

**Alcance** Fundamentos, instalación, DAGs, tareas, programación temporal y por eventos, integraciones, configuración, ejecución dinámica, pipelines ETL/ELT, pruebas, observabilidad, seguridad, despliegue y extensiones. Incluye compatibilidad con Airflow 2 y conceptos avanzados de producción; no es un inventario exhaustivo de todos los providers.

**Entorno** Apache Airflow 3.1.7 y Python 3.11 como base reproducible. Se indican variantes de Airflow 2.10 y funcionalidades posteriores cuando corresponde. Los ejemplos requieren un entorno Airflow real; no se ejecutan con Python de navegador ni con el editor SQLite de AllDoc. Los resultados son esperados, no ejecuciones verificadas en un servidor Airflow.

## Datos compartidos

### Laboratorio local

Usa Linux, macOS o WSL2; para Windows nativo utiliza WSL2 o contenedores. En una terminal, crea un entorno aislado y una instalación de práctica (no producción):

```bash
python3.11 -m venv .venv
source .venv/bin/activate
export AIRFLOW_HOME="$HOME/airflow-alldoc"
V=3.1.7
C="https://raw.githubusercontent.com/apache/airflow/constraints-$V/constraints-3.11.txt"
pip install "apache-airflow==$V" --constraint "$C"
mkdir -p "$AIRFLOW_HOME/dags"
mkdir -p /tmp/alldoc_airflow
```

En la misma terminal ejecuta `airflow standalone`. Abre `http://localhost:8080` e inicia sesión con las credenciales indicadas por la instalación. SQLite y standalone son para aprendizaje. En otra terminal activa el mismo entorno y exporta el mismo `AIRFLOW_HOME`.

### Dataset de práctica: pedidos

```bash
cat > /tmp/alldoc_airflow/orders.csv <<'CSV'
order_id,customer_id,country,amount,status,order_date
101,1,MX,800,completed,2026-09-01
102,1,MX,300,completed,2026-09-01
103,2,ES,1200,completed,2026-09-02
104,3,MX,450,cancelled,2026-09-02
105,2,ES,700,completed,2026-09-03
CSV
```

Hay 5 pedidos, 4 completados por 3000, 2 clientes con compras completadas y 1 cancelación. MX genera 1100 y ES 1900 en ventas completadas. El archivo se usa solo para ejemplos locales; en workers distribuidos se necesita almacenamiento accesible para todos. Los nombres de países son códigos de dos letras.

### Convención de los ejemplos Python

Salvo indicación contraria, los fragmentos Python son **cuerpos de un DAG**: copia el encabezado siguiente en un archivo independiente de `dags/`, cambia `dag_id` por uno único y sustituye `pass` por el fragmento, respetando la indentación. Cada ficha es independiente. Los imports del encabezado están disponibles en esos fragmentos; los imports adicionales aparecen donde se necesitan. Los ejemplos que declaran su propio `DAG`, `@dag`, clases, callbacks o funciones de prueba se identifican como código completo o de nivel superior; no los anides dentro del DAG salvo cuando se indique. No ejecutes todos los ejemplos como un solo archivo.

```python
import csv
import logging
from datetime import timedelta
from pathlib import Path
import pendulum
from airflow.sdk import DAG, dag, task, task_group, TaskGroup, get_current_context, Variable, Connection, Asset, Param
from airflow.providers.standard.operators.empty import EmptyOperator
from airflow.providers.standard.operators.bash import BashOperator
from airflow.providers.standard.operators.python import PythonOperator

with DAG(
    dag_id="alldoc_ejemplo",
    start_date=pendulum.datetime(2026, 9, 1, tz="UTC"),
    schedule=None,
    catchup=False,
) as demo:
    pass
```

En ejemplos que dicen «cambia la configuración del DAG», sustituye el argumento del encabezado, no lo repitas dentro del cuerpo. Para un DAG que utiliza otro DAG, crea cada definición en su propio archivo con el ID indicado y actívalos. Para probar, activa el DAG en la UI y pulsa Trigger DAG; revisa las tareas en Grid y Logs. También puedes usar `airflow dags test alldoc_ejemplo` en el laboratorio. Los comandos shell se ejecutan en la terminal con el entorno activado, no dentro del archivo Python, salvo los comandos explícitos de BashOperator.

Las fichas de producción utilizan ejemplos de configuración o procedimientos en lugar de fingir que un servicio externo existe. Para integraciones instala el provider compatible con la versión base, manteniendo el pin de Airflow, por ejemplo `pip install "apache-airflow==3.1.7" apache-airflow-providers-postgres --constraint "$C"`. Consulta la versión del provider instalada con `airflow providers list`. Configura las conexiones y recursos indicados antes de probar; nunca copies secretos reales al código. Los ejemplos con `/tmp` no son válidos como transporte entre workers independientes.

## Fuentes

Referencias oficiales organizadas por comportamiento. Las páginas de providers con ruta `stable` pueden corresponder a una versión más reciente que la instalada: selecciona su versión exacta al implementar un ejemplo.

- [Instalación y laboratorio](https://airflow.apache.org/docs/apache-airflow/3.1.7/start.html)
- [Instalación con constraints y métodos soportados](https://airflow.apache.org/docs/apache-airflow/3.1.7/installation.html)
- [Arquitectura y componentes](https://airflow.apache.org/docs/apache-airflow/3.1.7/core-concepts/overview.html)
- [DAGs, dependencias, documentación y trigger rules](https://airflow.apache.org/docs/apache-airflow/3.1.7/core-concepts/dags.html)
- [Tasks, estados, timeouts y sensores](https://airflow.apache.org/docs/apache-airflow/3.1.7/core-concepts/tasks.html)
- [TaskFlow API](https://airflow.apache.org/docs/apache-airflow/3.1.7/tutorial/taskflow.html)
- [Task SDK e interfaces públicas](https://airflow.apache.org/docs/apache-airflow/3.1.7/public-airflow-interface.html)
- [Task SDK, clases y contexto](https://airflow.apache.org/docs/task-sdk/stable/)
- [Programación y timetables](https://airflow.apache.org/docs/apache-airflow/3.1.7/authoring-and-scheduling/index.html)
- [DAG Runs, intervalos, catchup y backfill](https://airflow.apache.org/docs/apache-airflow/3.1.7/core-concepts/dag-run.html)
- [CLI y variables de entorno](https://airflow.apache.org/docs/apache-airflow/3.1.7/cli-and-env-variables-ref.html)
- [XCom](https://airflow.apache.org/docs/apache-airflow/3.1.7/core-concepts/xcoms.html)
- [Variables](https://airflow.apache.org/docs/apache-airflow/3.1.7/core-concepts/variables.html)
- [Params](https://airflow.apache.org/docs/apache-airflow/3.1.7/core-concepts/params.html)
- [Jinja y macros](https://airflow.apache.org/docs/apache-airflow/3.1.7/templates-ref.html)
- [Connections y secretos](https://airflow.apache.org/docs/apache-airflow/3.1.7/howto/connection.html)
- [Sensors](https://airflow.apache.org/docs/apache-airflow/3.1.7/core-concepts/sensors.html)
- [Deferrable operators y triggers](https://airflow.apache.org/docs/apache-airflow/3.1.7/authoring-and-scheduling/deferring.html)
- [Setup y teardown](https://airflow.apache.org/docs/apache-airflow/3.1.7/howto/setup-and-teardown.html)
- [Callbacks](https://airflow.apache.org/docs/apache-airflow/3.1.7/administration-and-deployment/logging-monitoring/callbacks.html)
- [Deadline Alerts, experimental desde 3.1](https://airflow.apache.org/docs/apache-airflow/3.1.7/howto/deadline-alerts.html)
- [Dynamic DAG Generation](https://airflow.apache.org/docs/apache-airflow/3.1.7/howto/dynamic-dag-generation.html)
- [Dynamic Task Mapping](https://airflow.apache.org/docs/apache-airflow/3.1.7/authoring-and-scheduling/dynamic-task-mapping.html)
- [Assets y alias](https://airflow.apache.org/docs/apache-airflow/3.1.7/authoring-and-scheduling/assets.html)
- [Programación por assets](https://airflow.apache.org/docs/apache-airflow/3.1.7/authoring-and-scheduling/asset-scheduling.html)
- [Programación por eventos](https://airflow.apache.org/docs/apache-airflow/3.1.7/authoring-and-scheduling/event-scheduling.html)
- [Assets y particiones en versiones recientes](https://airflow.apache.org/docs/apache-airflow/stable/authoring-and-scheduling/index.html)
- [Pools](https://airflow.apache.org/docs/apache-airflow/3.1.7/administration-and-deployment/pools.html)
- [Executors](https://airflow.apache.org/docs/apache-airflow/3.1.7/core-concepts/executor/index.html)
- [Best Practices: idempotencia, watcher, pruebas y parsing](https://airflow.apache.org/docs/apache-airflow/3.1.7/best-practices.html)
- [Tutorial y pruebas CLI](https://airflow.apache.org/docs/apache-airflow/3.1.7/tutorial/fundamentals.html)
- [Administración y despliegue](https://airflow.apache.org/docs/apache-airflow/3.1.7/administration-and-deployment/index.html)
- [Logging y métricas](https://airflow.apache.org/docs/apache-airflow/3.1.7/administration-and-deployment/logging-monitoring/index.html)
- [Producción](https://airflow.apache.org/docs/apache-airflow/3.1.7/administration-and-deployment/production-deployment.html)
- [Base de metadatos](https://airflow.apache.org/docs/apache-airflow/3.1.7/howto/initialize-database.html)
- [Seguridad](https://airflow.apache.org/docs/apache-airflow/3.1.7/security/index.html)
- [API REST estable](https://airflow.apache.org/docs/apache-airflow/3.1.7/stable-rest-api-ref.html)
- [Actualización a Airflow 3](https://airflow.apache.org/docs/apache-airflow/3.1.7/installation/upgrading_to_airflow3.html)
- [Documentación Airflow 2.10.5](https://airflow.apache.org/docs/apache-airflow/2.10.5/)
- [Providers y versiones](https://airflow.apache.org/docs/apache-airflow-providers/)
- [Standard: Bash, Python, sensores y otros operadores](https://airflow.apache.org/docs/apache-airflow-providers-standard/stable/)
- [Common SQL: operators, hooks y checks](https://airflow.apache.org/docs/apache-airflow-providers-common-sql/stable/)
- [PostgreSQL](https://airflow.apache.org/docs/apache-airflow-providers-postgres/stable/)
- [HTTP](https://airflow.apache.org/docs/apache-airflow-providers-http/stable/)
- [Object Storage XCom Backend](https://airflow.apache.org/docs/apache-airflow-providers-common-io/stable/xcom_backend.html)
- [AWS y S3](https://airflow.apache.org/docs/apache-airflow-providers-amazon/stable/)
- [Google Cloud](https://airflow.apache.org/docs/apache-airflow-providers-google/stable/)
- [Azure](https://airflow.apache.org/docs/apache-airflow-providers-microsoft-azure/stable/)
- [Snowflake](https://airflow.apache.org/docs/apache-airflow-providers-snowflake/stable/)
- [Spark](https://airflow.apache.org/docs/apache-airflow-providers-apache-spark/stable/)
- [Databricks](https://airflow.apache.org/docs/apache-airflow-providers-databricks/stable/)
- [Docker](https://airflow.apache.org/docs/apache-airflow-providers-docker/stable/)
- [Kubernetes](https://airflow.apache.org/docs/apache-airflow-providers-cncf-kubernetes/stable/)
- [OpenLineage](https://airflow.apache.org/docs/apache-airflow-providers-openlineage/stable/)
- [Helm chart oficial](https://airflow.apache.org/docs/helm-chart/stable/)
- [dbt build](https://docs.getdbt.com/reference/commands/build)

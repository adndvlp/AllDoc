// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {MarkdownCatalog, NoteMeta} from '../authoring/contracts.ts';
export const areaIds = [] as const;
const notes: NoteMeta[] = [];
type Row = [slug:string, titulo:string, descripcion:string, orden:number, perfil:NoteMeta["practiceProfileId"]];
function group(path:string, rows:Row[]) {
  for (const [slug,titulo,descripcion,orden,practiceProfileId] of rows) {
    notes.push({id:path+"/"+slug,titulo,descripcion,orden,practiceProfileId});
  }
}
group("analisis-de-datos/airflow/orquestacion",[
  ["definicion","Orquestación y DAGs","Airflow coordina tareas con dependencias y condiciones de ejecución; delega el trabajo a Python, SQL u otros servicios.",10,false],
  ["dag-y-aciclicidad","DAG y aciclicidad","Un DAG representa tareas conectadas por dependencias dirigidas que no forman ciclos.",20,false],
  ["etl-y-elt","ETL y ELT","ETL transforma antes de cargar; ELT carga datos crudos y transforma en el destino.",30,false],
  ["procesamiento-batch","Procesamiento batch","Procesa conjuntos delimitados de datos en ejecuciones independientes, en lugar de mantener un proceso de streaming continuo.",40,false],
]);
group("analisis-de-datos/airflow/instalacion",[
  ["definicion","Instalación y entorno","Airflow necesita un entorno Python, una base de metadatos y servicios de ejecución.",10,false],
  ["airflow-home-y-configuracion","AIRFLOW_HOME y configuración","AIRFLOW_HOME determina el directorio base del entorno; airflow.cfg y variables de entorno controlan su comportamiento.",20,false],
  ["standalone","Standalone","Inicia los componentes necesarios de un entorno local en un solo comando.",30,false],
  ["providers-y-constraints","Providers y constraints","Los providers aportan operadores, hooks y sensores para servicios específicos; constraints ayuda a fijar dependencias compatibles.",40,false],
  ["docker-compose","Docker Compose","Ejecuta los componentes de un entorno de desarrollo en contenedores coordinados.",50,false],
]);
group("analisis-de-datos/airflow/arquitectura",[
  ["definicion","Arquitectura y componentes","Los componentes de Airflow separan definición, planificación, ejecución, estado y acceso web.",10,false],
  ["scheduler-y-executor","Scheduler y executor","El scheduler identifica tareas elegibles; el executor determina cómo se despachan a procesos o workers.",20,false],
  ["dag-processor-y-serializacion","DAG Processor y serialización","El procesador importa los archivos de DAGs y genera representaciones que otros componentes pueden consultar.",30,false],
  ["api-server-y-task-execution-api","API Server y Task Execution API","Airflow 3 usa un servidor API para la UI y para servicios de ejecución; el Task SDK evita que las tareas dependan directamente de la base de metadatos.",40,false],
  ["metadata-database","Metadata Database","Conserva DAG Runs, estados de tareas, configuración y otros metadatos de orquestación.",50,false],
  ["triggerer","Triggerer","Gestiona esperas asíncronas de tareas diferibles y comunica eventos de reanudación.",60,false],
]);
group("analisis-de-datos/airflow/definir-dag",[
  ["definicion","Definir un DAG","DAG() contiene las tareas, programación y parámetros que describen un flujo.",10,false],
  ["dag","@dag","El decorador convierte una función que construye tareas en una fábrica de DAGs.",20,false],
  ["identificadores-y-tags","Identificadores y tags","dag_id identifica el flujo, task_id identifica una tarea y tags permite clasificar DAGs.",30,false],
  ["default-args","Default args","default_args aporta valores comunes a las tareas que no los sobrescriben.",40,false],
  ["documentacion-del-dag-y-tareas","Documentación del DAG y tareas","doc_md permite añadir documentación contextual; description resume el DAG.",50,false],
]);
group("analisis-de-datos/airflow/tareas-dependencias",[
  ["definicion","Tareas y dependencias","Una tarea es un paso definido en el DAG; una Task Instance es su ejecución en un DAG Run concreto.",10,false],
  ["dependencias-y","Dependencias >> y <<","Los operadores de desplazamiento declaran qué tareas deben preceder a otras.",20,false],
  ["set-upstream-y-set-downstream","set_upstream y set_downstream","Métodos explícitos para declarar dependencias sin operadores simbólicos.",30,false],
  ["fan-out-y-fan-in","Fan-out y fan-in","Fan-out abre varias ramas; fan-in reúne las ramas antes de continuar.",40,false],
  ["taskgroup","TaskGroup","Agrupa tareas visualmente y organiza sus identificadores sin crear un DAG independiente.",50,false],
]);
group("analisis-de-datos/airflow/taskflow",[
  ["definicion","TaskFlow API","@task transforma una función Python en una tarea y representa su retorno mediante XComArg.",10,false],
  ["argumentos-y-dependencias-implicitas","Argumentos y dependencias implícitas","Pasar el resultado de una tarea a otra establece la dependencia y resuelve el valor en ejecución.",20,false],
  ["multiples-salidas","Múltiples salidas","multiple_outputs=True publica las entradas de un diccionario con claves separadas en XCom.",30,false],
  ["task-group","@task_group","El decorador permite construir grupos de tareas reutilizables.",40,false],
]);
group("analisis-de-datos/airflow/operators",[
  ["definicion","Operators","Un operator encapsula una acción que Airflow puede ejecutar como tarea.",10,false],
  ["emptyoperator","EmptyOperator","Crea un nodo sin trabajo de negocio, útil para marcar puntos de unión.",20,false],
  ["pythonoperator","PythonOperator","Ejecuta una función Python tradicional con argumentos opcionales.",30,false],
  ["bashoperator-y-task-bash","BashOperator y @task.bash","Ejecutan un comando de shell; la variante decorada devuelve el comando a ejecutar.",40,false],
  ["sqlexecutequeryoperator","SQLExecuteQueryOperator","Ejecuta SQL contra una conexión configurada mediante el provider de base de datos.",50,false],
  ["pythonvirtualenvoperator-y-externalpythonoperator","PythonVirtualenvOperator y ExternalPythonOperator","Permiten ejecutar una función con dependencias distintas del entorno principal, creando un entorno o usando uno existente.",60,false],
  ["task-bash","@task.bash","El decorador convierte una función que devuelve un comando de shell en una tarea Bash.",70,false],
  ["externalpythonoperator","ExternalPythonOperator","Usa un intérprete Python de un entorno previamente existente.",80,false],
]);
group("analisis-de-datos/airflow/connections-hooks",[
  ["definicion","Hooks, Connections y secretos","Una Connection describe cómo acceder a un servicio; un Hook proporciona métodos para interactuar con él.",10,false],
  ["crear-una-conexion","Crear una conexión","Las conexiones se pueden registrar en la UI, CLI, variables de entorno o backends de secretos.",20,false],
  ["postgreshook","PostgresHook","Expone métodos para ejecutar SQL o recuperar filas de PostgreSQL.",30,false],
  ["airflow-conn","AIRFLOW_CONN_*","Una variable AIRFLOW_CONN_<ID> puede resolver una conexión sin crearla en la base de metadatos.",40,false],
  ["secrets-backends","Secrets Backends","Resuelven conexiones y variables desde un sistema externo, como Vault o un servicio de secretos cloud.",50,false],
]);
group("analisis-de-datos/airflow/schedule",[
  ["definicion","Programación temporal","schedule define cuándo se crean ejecuciones automáticas del DAG.",10,false],
  ["cron-y-presets","Cron y presets","Cron expresa un calendario de cinco campos; presets como @daily y @hourly representan frecuencias comunes.",20,false],
  ["intervalos-timedelta","Intervalos timedelta","Un timedelta representa una duración entre intervalos, no necesariamente una hora fija del calendario.",30,false],
  ["start-date-y-end-date","start_date y end_date","Delimitan la elegibilidad temporal del calendario; start_date no es una instrucción para ejecutar una tarea a esa hora exacta.",40,false],
  ["zonas-horarias","Zonas horarias","Pendulum permite especificar la zona horaria del calendario.",50,false],
  ["timetables","Timetables","Un timetable calcula las fechas e intervalos de los runs; permite calendarios no representables con cron.",60,false],
]);
group("analisis-de-datos/airflow/dag-runs",[
  ["definicion","DAG Runs, intervalos y backfill","Un DAG Run es una ejecución concreta del flujo, manual, programada o iniciada por un evento.",10,false],
  ["logical-date-e-intervalo-de-datos","logical_date e intervalo de datos","logical_date representa la referencia temporal lógica del run; data_interval_start y data_interval_end delimitan el lote cuando existen.",20,false],
  ["catchup","Catchup","Controla si el scheduler genera ejecuciones de intervalos pasados que faltan.",30,false],
  ["backfill","Backfill","Crea ejecuciones históricas para un rango de fechas de un DAG con calendario temporal.",40,false],
  ["reprocesamiento-y-clearing","Reprocesamiento y clearing","Backfill crea runs según una política; clearing reinicia el estado de instancias existentes para que puedan volver a ejecutarse.",50,false],
]);
group("analisis-de-datos/airflow/xcom",[
  ["definicion","XCom y almacenamiento de resultados","XCom intercambia valores pequeños y metadatos entre tareas de un run.",10,false],
  ["xcom-push-y-xcom-pull","xcom_push y xcom_pull","Permiten publicar y recuperar valores con claves explícitas desde el contexto de una tarea.",20,false],
  ["output-y-xcomarg",".output y XComArg",".output de un operator representa el XCom de retorno; XComArg permite referenciarlo antes de ejecutarse.",30,false],
  ["almacenamiento-compartido","Almacenamiento compartido","Para resultados grandes, almacena datos fuera de XCom y pasa solo URI, clave o conteo.",40,false],
  ["object-storage-xcom-backend","Object Storage XCom Backend","Permite guardar XCom que supera un umbral en almacenamiento de objetos y mantener una referencia en la base de metadatos.",50,false],
  ["serializacion","Serialización","Los valores compartidos deben poder serializarse y reconstruirse por Airflow; tipos simples son los más portables.",60,false],
]);
group("analisis-de-datos/airflow/configuracion-tareas",[
  ["definicion","Variables, Params y contexto","Variables contienen configuración global; Params describen entradas de un run; el contexto ofrece metadatos de ejecución.",10,false],
  ["variables-y-entorno","Variables y entorno","AIRFLOW_VAR_<KEY> permite definir un valor sin guardarlo mediante UI.",20,false],
  ["params-y-validacion","Params y validación","Param permite definir valores predeterminados y restricciones JSON Schema para entradas del DAG.",30,false],
  ["dag-run-conf","dag_run.conf","Contiene configuración aportada al disparar una ejecución; no sustituye automáticamente la validación de Params.",40,false],
  ["get-current-context","get_current_context","Devuelve el contexto de ejecución de una tarea.",50,false],
]);
group("analisis-de-datos/airflow/templates",[
  ["definicion","Templates Jinja y macros","Airflow renderiza campos templados con valores del contexto mediante Jinja.",10,false],
  ["intervalos-ds-y-ts","Intervalos, ds y ts","ds y ts formatean la fecha lógica cuando existe; para filtrar datos usa los límites del intervalo.",20,false],
  ["macros","Macros","macros contiene utilidades disponibles durante el renderizado Jinja.",30,false],
  ["renderizado-y-tipos","Renderizado y tipos","render_template_as_native_obj permite conservar tipos nativos en campos templados cuando corresponda.",40,false],
]);
group("analisis-de-datos/airflow/sensors",[
  ["definicion","Sensores y esperas","Un sensor espera hasta que una condición externa se cumpla o se alcance su límite de espera.",10,false],
  ["filesensor","FileSensor","Espera que exista un archivo o patrón en el filesystem configurado.",20,false],
  ["httpsensor","HttpSensor","Consulta un endpoint HTTP hasta recibir una respuesta que cumpla una condición.",30,false],
  ["sqlsensor","SqlSensor","Ejecuta una consulta periódicamente y evalúa la condición devuelta.",40,false],
  ["poke-y-reschedule","Poke y reschedule","poke conserva el slot mientras espera; reschedule libera el slot entre comprobaciones.",50,false],
  ["deferrable-operators","Deferrable operators","Delegan la espera a un trigger asíncrono; cuando hay un evento la tarea vuelve a ser elegible para ejecución.",60,false],
]);
group("analisis-de-datos/airflow/control-ejecucion",[
  ["definicion","Control de ejecución y recuperación","Airflow decide el estado de cada instancia según resultado, dependencias, política de reintentos y límites de tiempo.",10,false],
  ["retries-y-retry-delay","Retries y retry_delay","retries indica intentos adicionales después del primero; retry_delay fija la espera base.",20,false],
  ["retry-exponential-backoff","Retry exponential backoff","Aumenta la espera entre reintentos para no saturar un servicio que está fallando.",30,false],
  ["execution-timeout","Execution timeout","Limita la duración de cada intento de una tarea.",40,false],
  ["depends-on-past","Depends on past","Exige que la instancia anterior de la misma tarea cumpla la condición histórica requerida.",50,false],
  ["estados-de-task-instance","Estados de Task Instance","scheduled, queued, running, success, failed, skipped, upstream_failed, up_for_retry, deferred y up_for_reschedule describen fases diferentes.",60,false],
]);
group("analisis-de-datos/airflow/trigger-rules",[
  ["definicion","Trigger rules y ramas","trigger_rule determina qué estados de los antecedentes directos permiten ejecutar una tarea.",10,false],
  ["all-done-y-one-failed","All done y one failed","all_done espera a que terminen todos los antecedentes; one_failed permite reaccionar ante un fallo sin esperar a todos.",20,false],
  ["one-success","One success","one_success permite continuar si al menos un antecedente termina correctamente.",30,false],
  ["branching","Branching","Una tarea de ramificación selecciona qué identificadores de tareas seguir; las ramas no elegidas se omiten.",40,false],
  ["unir-ramas","Unir ramas","none_failed_min_one_success permite converger cuando no hubo fallos y al menos una rama se ejecutó con éxito.",50,false],
  ["shortcircuitoperator","ShortCircuitOperator","Omite tareas posteriores cuando una condición devuelve falso.",60,false],
  ["latestonlyoperator","LatestOnlyOperator","Omite tareas dependientes en ejecuciones programadas que no son la más reciente según su lógica temporal.",70,false],
  ["setup-y-teardown","Setup y teardown","Marcan tareas de preparación y limpieza para gestionar recursos de una ejecución.",80,false],
  ["watcher-pattern","Watcher pattern","Una tarea hoja con one_failed y fallo explícito permite conservar el fallo del run cuando hay tareas de limpieza con all_done.",90,false],
]);
group("analisis-de-datos/airflow/alertas",[
  ["definicion","Callbacks, notificaciones y alertas","Los callbacks reaccionan a eventos de ejecución, como fallos y reintentos; los notifiers permiten reutilizar integraciones de alertas.",10,false],
  ["callbacks-de-exito-y-reintento","Callbacks de éxito y reintento","on_success_callback y on_retry_callback reaccionan a resultados distintos.",20,false],
  ["notifiers","Notifiers","Encapsulan la entrega de mensajes a un destino, como Slack o correo, mediante una integración.",30,false],
  ["deadline-alerts-y-sla","Deadline Alerts y SLA","Deadline Alerts permite alertar cuando un run supera un umbral relativo a una referencia temporal; SLA era la característica histórica de Airflow 2.",40,false],
]);
group("analisis-de-datos/airflow/dag-generacion",[
  ["definicion","Dynamic DAG Generation","Genera estructuras de DAG durante el parsing a partir de configuración conocida antes de ejecutar.",10,false],
  ["dag-factories","DAG factories","Una fábrica genera DAGs con una estructura reutilizable y parámetros propios.",20,false],
  ["configuracion-declarativa","Configuración declarativa","Una lista, JSON o YAML local puede representar parámetros de DAGs sin duplicar código.",30,false],
]);
group("analisis-de-datos/airflow/task-mapping",[
  ["definicion","Dynamic Task Mapping","Dynamic Task Mapping crea instancias de una tarea durante la ejecución a partir de valores obtenidos en ese run.",10,false],
  ["expand-con-resultado-upstream","expand con resultado upstream","Una tarea puede devolver una lista que determine el número de instancias de otra tarea.",20,false],
  ["partial-y-expand","partial y expand","partial fija argumentos que no cambian; expand asigna los que varían por instancia.",30,false],
  ["expand-kwargs","expand_kwargs","Expande una lista de diccionarios; cada diccionario aporta un conjunto de argumentos para una instancia.",40,false],
  ["map-zip-y-concat","Map, zip y concat","Los XComArg admiten transformaciones previas al mapping: map aplica una función, zip empareja y concat une secuencias.",50,false],
  ["map-reduce","Map-reduce","Una tarea posterior puede reunir los resultados de todas las instancias mapeadas.",60,false],
  ["mapped-taskgroups","Mapped TaskGroups","Un grupo de tareas puede expandirse para ejecutar varias etapas por cada entrada.",70,false],
  ["map-y-concat","map y concat","map transforma valores antes de expandir; concat permite combinar secuencias de XComArg.",80,false],
]);
group("analisis-de-datos/airflow/assets",[
  ["definicion","Assets y dependencias entre DAGs","Un Asset identifica un recurso de datos; un evento de actualización puede programar DAGs consumidores.",10,false],
  ["inlets-outlets-y-metadatos","Inlets, outlets y metadatos","outlets declara qué assets actualiza una tarea; inlets permite consultar metadatos de entradas.",20,false],
  ["condiciones-de-assets","Condiciones de assets","Un calendario puede exigir actualizaciones de varios assets mediante AND o aceptar cualquiera mediante OR.",30,false],
  ["assetalias","AssetAlias","Permite declarar una salida cuyo asset concreto se resuelve en tiempo de ejecución.",40,false],
  ["assetwatcher-y-eventos-externos","AssetWatcher y eventos externos","Un watcher conecta un asset con un trigger compatible con eventos externos, por ejemplo una cola de mensajes.",50,false],
  ["calendario-combinado","Calendario combinado","AssetOrTimeSchedule permite que un flujo responda a eventos de assets y a un calendario temporal.",60,false],
  ["asset-partitioning","Asset partitioning","Permite representar unidades concretas de datos, como días, dentro de un asset en versiones que lo soportan.",70,false],
  ["triggerdagrunoperator","TriggerDagRunOperator","Inicia otro DAG explícitamente y puede transmitir configuración.",80,false],
  ["externaltasksensor","ExternalTaskSensor","Espera una ejecución o tarea de otro DAG asociada a una fecha lógica compatible.",90,false],
]);
group("analisis-de-datos/airflow/concurrencia",[
  ["definicion","Concurrencia y capacidad","Airflow limita las tareas y runs simultáneos para proteger workers y servicios externos.",10,false],
  ["parallelism-y-max-active-tasks","Parallelism y max_active_tasks","parallelism limita capacidad global por scheduler; max_active_tasks limita instancias en ejecución de un DAG entre sus runs.",20,false],
  ["limites-por-tarea","Límites por tarea","max_active_tis_per_dag controla instancias simultáneas de una tarea entre runs; también hay límites por run.",30,false],
  ["pools-y-pool-slots","Pools y pool_slots","Los pools reservan una cantidad de slots para recursos compartidos; pool_slots indica cuántos consume una tarea.",40,false],
  ["priority-weight","Priority weight","priority_weight ayuda al scheduler a priorizar tareas que compiten por capacidad disponible.",50,false],
  ["queues","Queues","Con executors que soportan colas, queue selecciona una cola de trabajo.",60,false],
]);
group("analisis-de-datos/airflow/executors",[
  ["definicion","Executors y workers","Un executor conecta las decisiones del scheduler con el mecanismo de ejecución de tareas.",10,false],
  ["localexecutor","LocalExecutor","Ejecuta tareas en procesos locales de la infraestructura del scheduler.",20,false],
  ["celeryexecutor","CeleryExecutor","Distribuye trabajo a workers mediante Celery y un broker de mensajes.",30,false],
  ["kubernetesexecutor","KubernetesExecutor","Crea pods de ejecución para tareas en un clúster Kubernetes.",40,false],
]);
group("analisis-de-datos/airflow/integraciones",[
  ["definicion","Integraciones y providers","Los providers conectan Airflow con sistemas externos usando operators, sensors y hooks específicos.",10,false],
  ["rest-apis-y-httphook","REST APIs y HttpHook","Un hook HTTP ejecuta solicitudes contra una Connection HTTP.",20,false],
  ["mysql-postgresql-y-sql-server","MySQL, PostgreSQL y SQL Server","Los motores SQL usan providers y conexiones específicos, pero pueden compartir SQLExecuteQueryOperator.",30,false],
  ["object-storage-s3-gcs-y-azure-blob","Object storage: S3, GCS y Azure Blob","Almacenan archivos accesibles desde procesos distintos; Airflow puede orquestar transferencias mediante hooks y operators.",40,false],
  ["bigquery-snowflake-y-redshift","BigQuery, Snowflake y Redshift","Los warehouses ejecutan consultas y cargas dentro de sus propios motores; Airflow controla su secuencia y estado.",50,false],
  ["pandas-y-parquet","pandas y Parquet","Una tarea Python puede transformar un lote pequeño con pandas y escribir un formato de archivo.",60,false],
  ["dbt","dbt","Airflow puede ejecutar dbt para transformar datos en el warehouse y ordenar la ejecución con otras fuentes.",70,false],
  ["pyspark-y-sparksubmitoperator","PySpark y SparkSubmitOperator","Airflow puede enviar una aplicación Spark a un motor de ejecución distribuido.",80,false],
  ["databricks","Databricks","El provider de Databricks inicia o supervisa jobs en un workspace.",90,false],
  ["dockeroperator","DockerOperator","Ejecuta una tarea dentro de una imagen Docker.",100,false],
  ["kubernetespodoperator","KubernetesPodOperator","Lanza un pod de Kubernetes como tarea, incluso con un executor diferente a KubernetesExecutor.",110,false],
  ["csv-y-json","CSV y JSON","Los formatos CSV y JSON pueden ser entradas o salidas de tareas de Python.",120,false],
]);
group("analisis-de-datos/airflow/ingenieria-pipelines",[
  ["definicion","Ingeniería de pipelines","Un pipeline de datos fiable procesa lotes definidos, valida sus entradas y persiste resultados que pueden reproducirse.",10,false],
  ["full-load-e-incremental-load","Full load e incremental load","Una carga completa reemplaza o reconstruye el conjunto; una incremental procesa solo las filas nuevas o modificadas.",20,false],
  ["idempotencia","Idempotencia","Una tarea idempotente produce el mismo estado final si se repite con la misma entrada.",30,false],
  ["watermarks-y-datos-tardios","Watermarks y datos tardíos","Un watermark registra hasta qué punto se confirmó el procesamiento; datos tardíos pueden aparecer por detrás de ese punto.",40,false],
  ["deduplicacion","Deduplicación","Elimina repeticiones a partir de una clave de negocio y una regla de precedencia.",50,false],
  ["particionamiento-de-datos","Particionamiento de datos","Separa datasets por fecha u otra dimensión para limitar la lectura, escritura y recuperación.",60,false],
  ["atomicidad-y-recuperacion","Atomicidad y recuperación","Una carga atómica evita publicar resultados parciales; los efectos secundarios deben poder recuperarse o compensarse.",70,false],
]);
group("analisis-de-datos/airflow/calidad-linaje",[
  ["definicion","Calidad de datos y linaje","Data quality verifica que los datos satisfagan reglas antes de que otros procesos los consuman.",10,false],
  ["validar-esquema-nulos-y-claves","Validar esquema, nulos y claves","Comprueba columnas requeridas, presencia de valores y unicidad de identificadores.",20,false],
  ["sqlcheckoperator","SQLCheckOperator","Ejecuta una consulta que devuelve valores evaluables como verdaderos; un resultado falso hace fallar la comprobación.",30,false],
  ["data-lineage-y-openlineage","Data lineage y OpenLineage","El linaje registra relaciones entre entradas, procesos y salidas; OpenLineage ofrece un estándar para emitir eventos.",40,false],
]);
group("analisis-de-datos/airflow/testing",[
  ["definicion","Testing y debugging","Las pruebas verifican importación, estructura, lógica de tareas e integración con servicios.",10,false],
  ["prueba-unitaria-y-pytest","Prueba unitaria y pytest","Una función de negocio independiente puede probarse sin scheduler ni base de metadatos.",20,false],
  ["mocking","Mocking","Sustituye una dependencia externa por un objeto controlado para probar lógica sin red ni credenciales.",30,false],
  ["dagbag-e-importacion","DagBag e importación","DagBag fue una interfaz habitual en pruebas de importación de Airflow 2; en Airflow 3 conviene evitar depender de estructuras internas.",40,false],
  ["airflow-tasks-test","airflow tasks test","Ejecuta una tarea localmente para depurar su comportamiento sin esperar el flujo normal de dependencias.",50,false],
  ["airflow-dags-test-y-dag-test","airflow dags test y dag.test()","Ejecutan localmente un flujo completo para depurar dependencias y código.",60,false],
  ["pruebas-de-integracion","Pruebas de integración","Verifican conexiones y contratos con servicios reales de prueba, además de la lógica local.",70,false],
]);
group("analisis-de-datos/airflow/operacion",[
  ["definicion","Interfaz, CLI y REST API","La UI, CLI y API permiten inspeccionar y operar DAGs y tareas sin editar su código.",10,false],
  ["grid-y-graph","Grid y Graph","Grid organiza estados por runs y tareas; Graph representa dependencias del flujo.",20,false],
  ["logs-y-rendered-templates","Logs y rendered templates","Los logs muestran la ejecución de una instancia; las plantillas renderizadas permiten inspeccionar sus parámetros efectivos.",30,false],
  ["pause-unpause-y-trigger","Pause, unpause y trigger","Pausar deshabilita planificación normal; activar habilita la programación; trigger solicita un nuevo run.",40,false],
  ["rest-api-v2","REST API v2","La API estable permite automatizar operaciones mediante HTTP con autenticación y permisos adecuados.",50,false],
]);
group("analisis-de-datos/airflow/observabilidad",[
  ["definicion","Observabilidad y diagnóstico","Observabilidad combina logs, métricas y eventos para entender el estado del orquestador y sus pipelines.",10,false],
  ["health-checks-y-heartbeats","Health checks y heartbeats","Los heartbeats indican actividad de componentes y tareas; health checks detectan problemas de conectividad o actividad.",20,false],
  ["tareas-huerfanas-y-timeout-de-heartbeat","Tareas huérfanas y timeout de heartbeat","Una tarea puede perder contacto con su proceso de ejecución; el scheduler detecta instancias sin heartbeat según configuración y estado.",30,false],
  ["metricas-y-alertas-de-infraestructura","Métricas y alertas de infraestructura","Airflow puede emitir métricas a sistemas como StatsD u OpenTelemetry; Prometheus/Grafana pueden visualizarlas mediante integraciones adecuadas.",40,false],
  ["remote-logging","Remote logging","Permite conservar logs fuera de workers efímeros en almacenamiento remoto o servicios de logging.",50,false],
  ["analisis-de-causa-raiz","Análisis de causa raíz","Investiga el primer fallo causal, la entrada usada, el intento, los cambios recientes y los efectos secundarios antes de reejecutar.",60,false],
]);
group("analisis-de-datos/airflow/seguridad",[
  ["definicion","Seguridad","La seguridad de Airflow protege acceso a UI/API, credenciales, código ejecutable y recursos externos.",10,false],
  ["auth-managers-y-rbac","Auth Managers y RBAC","El auth manager define autenticación y autorización; RBAC organiza permisos mediante roles cuando el backend lo soporta.",20,false],
  ["fernet-y-rotacion-de-secretos","Fernet y rotación de secretos","Fernet cifra campos sensibles guardados en la base de metadatos; la clave debe protegerse y rotarse con el procedimiento oficial.",30,false],
  ["iam-service-accounts-y-minimo-privilegio","IAM, service accounts y mínimo privilegio","Las identidades de servicios conceden acceso a recursos externos sin compartir credenciales personales.",40,false],
  ["tls-masking-y-aislamiento","TLS, masking y aislamiento","TLS protege comunicaciones, masking reduce exposición accidental de secretos y el aislamiento limita alcance de tareas.",50,false],
]);
group("analisis-de-datos/airflow/despliegue",[
  ["definicion","Despliegue y administración","Un despliegue de producción combina servicios persistentes, escalabilidad, permisos, backups y gestión de versiones.",10,false],
  ["base-de-metadatos-y-migraciones","Base de metadatos y migraciones","Una base soportada y persistente permite operar varios componentes; airflow db migrate actualiza el esquema de metadatos.",20,false],
  ["kubernetes-y-helm","Kubernetes y Helm","El chart oficial permite configurar y desplegar componentes Airflow en Kubernetes.",30,false],
  ["alta-disponibilidad-y-escalamiento","Alta disponibilidad y escalamiento","HA reduce puntos únicos de fallo; el escalamiento horizontal o vertical ajusta la capacidad a la carga.",40,false],
  ["dag-bundles-y-versionado","DAG Bundles y versionado","Los bundles proporcionan una fuente de DAGs y, cuando el backend lo permite, versiones identificables de código.",50,false],
  ["backups-limpieza-y-recuperacion","Backups, limpieza y recuperación","Conserva metadatos, configuración, claves y código; aplica políticas de retención de logs y registros antiguos.",60,false],
  ["ci-cd-y-entornos","CI/CD y entornos","Automatiza pruebas y entrega de DAGs a desarrollo, staging y producción con dependencias fijadas.",70,false],
  ["servicios-administrados","Servicios administrados","MWAA, Cloud Composer y Astro administran parte de la infraestructura con restricciones y versiones propias.",80,false],
]);
group("analisis-de-datos/airflow/rendimiento",[
  ["definicion","Rendimiento y buenas prácticas","Optimizar Airflow implica limitar trabajo innecesario en parsing, scheduling y ejecución, sin trasladar grandes datasets por el orquestador.",10,false],
  ["parsing-y-codigo-de-nivel-superior","Parsing y código de nivel superior","El procesador puede importar repetidamente los archivos de DAG; operaciones pesadas allí degradan el rendimiento.",20,false],
  ["granularidad-y-paralelismo","Granularidad y paralelismo","Demasiadas tareas pequeñas aumentan costos de scheduling y metadatos; tareas enormes reducen aislamiento y recuperación.",30,false],
  ["optimizar-metadatos-y-dependencias","Optimizar metadatos y dependencias","La retención, índices administrados, conexiones y tamaño de DAGs afectan los componentes de Airflow.",40,false],
]);
group("analisis-de-datos/airflow/extensiones",[
  ["definicion","Extensiones y APIs","Airflow permite ampliar comportamiento con clases y mecanismos públicos, en lugar de modificar el núcleo.",10,false],
  ["custom-hook","Custom Hook","Un hook personalizado centraliza acceso a un servicio y configuración de conexiones.",20,false],
  ["custom-sensor","Custom Sensor","Un sensor personalizado define una condición de disponibilidad mediante poke.",30,false],
  ["custom-trigger-y-deferral","Custom Trigger y deferral","Un trigger personalizado ejecuta espera asíncrona y emite eventos que reanudan una tarea diferida.",40,false],
  ["custom-timetable","Custom Timetable","Define un calendario propio implementando la interfaz de planificación de Airflow.",50,false],
  ["plugins-listeners-y-cluster-policies","Plugins, listeners y cluster policies","Plugins integran extensiones; listeners observan eventos; cluster policies aplican reglas organizacionales a DAGs y tareas.",60,false],
  ["custom-providers-y-notifiers","Custom Providers y notifiers","Un provider empaqueta integraciones y metadatos de descubrimiento; un notifier reutilizable encapsula una acción de notificación.",70,false],
  ["task-sdk-y-python-client-sdk","Task SDK y Python Client SDK","Task SDK sirve para autoría y ejecución de tareas; un cliente de API se usa para operaciones remotas de Airflow.",80,false],
  ["excepciones-de-airflow","Excepciones de Airflow","AirflowSkipException omite una tarea; AirflowFailException marca fallo sin seguir reintentando; excepciones ordinarias siguen la política de retries.",90,false],
  ["custom-executor-y-xcom-backend","Custom Executor y XCom Backend","Un executor personalizado adapta el despacho de tareas; un XCom backend personalizado adapta su almacenamiento y serialización.",100,false],
  ["operator-extra-links","Operator Extra Links","Añade enlaces contextualizados a una tarea, por ejemplo al job externo que inició.",110,false],
]);
group("analisis-de-datos/airflow/compatibilidad",[
  ["definicion","Compatibilidad Airflow 2 y 3","Airflow 3 cambia interfaces públicas, arquitectura y algunos conceptos de programación respecto de Airflow 2.",10,false],
  ["imports-y-operators","Imports y operators","Airflow 2.10 emplea airflow.decorators y módulos clásicos; en 3 se recomienda airflow.sdk y providers standard para operadores comunes.",20,false],
  ["datasets-assets-y-scheduling","Datasets, Assets y scheduling","Datasets era el nombre de la programación por datos en Airflow 2; Airflow 3 usa Assets y amplía capacidades de eventos.",30,false],
  ["webserver-backfill-y-api","Webserver, backfill y API","Airflow 3 usa API Server, REST API v2 y un nuevo sistema de backfill; Airflow 2 tiene comandos y rutas distintos.",40,false],
  ["migracion-y-funcionalidades-removidas","Migración y funcionalidades removidas","SubDAGs, SLAs antiguos y acceso a internals requieren alternativas al migrar a Airflow 3.",50,false],
]);
group("analisis-de-datos/airflow/pipeline-ventas",[
  ["definicion","Pipeline de ventas de extremo a extremo","Un pipeline completo conecta extracción, transformación, validación y publicación con dependencias explícitas.",10,false],
  ["carga-incremental-y-reprocesamiento","Carga incremental y reprocesamiento","Combina intervalos de datos, persistencia y validaciones para que un lote pueda repetirse sin duplicar resultados.",20,false],
  ["integracion-elt-y-dashboard","Integración ELT y dashboard","Un flujo ELT puede cargar datos crudos al warehouse, ejecutar dbt, comprobar calidad y emitir un evento para consumo.",30,false],
]);
group("analisis-de-datos/alteryx/workflows-y-entorno",[
  ["definicion","Workflows y entorno","Designer construye procesos visuales conectando herramientas que reciben, transforman y entregan registros.",10,false],
  ["interfaz-y-anchors","Interfaz y anchors","Canvas contiene las herramientas; Configuration define su comportamiento y Results muestra entradas, salidas y mensajes.",20,false],
  ["archivos-de-alteryx","Archivos de Alteryx","YXMD guarda workflows, YXMC macros, YXWZ aplicaciones analíticas, YXZP paquetes y YXDB datos.",30,false],
  ["etl-elt-y-data-blending","ETL, ELT y data blending","ETL transforma antes de cargar al destino; ELT carga primero y transforma allí. Data blending integra fuentes.",40,false],
  ["documentacion-y-contenedores","Documentación y contenedores","Comment explica etapas; las anotaciones identifican herramientas y Tool Container agrupa partes del canvas.",50,false],
]);
group("analisis-de-datos/alteryx/entrada-y-salida",[
  ["definicion","Entrada y salida","Las herramientas de entrada leen archivos, tablas o registros manuales; las de salida escriben el resultado.",10,false],
  ["text-input","Text Input","Introduce pequeñas tablas directamente en el workflow.",20,false],
  ["input-data","Input Data","Lee un archivo o una fuente compatible mediante su configuración de conexión.",30,false],
  ["output-data","Output Data","Escribe el flujo en un archivo o tabla.",40,false],
  ["browse-y-results","Browse y Results","Permiten examinar datos, tipos y mensajes de ejecución; Browse ofrece inspección más completa según el tipo de dato.",50,false],
  ["directory-y-archivos-multiples","Directory y archivos múltiples","Directory lista archivos; un patrón puede restringir la extensión. No lee el contenido de los archivos.",60,false],
  ["dynamic-input","Dynamic Input","Lee archivos o fuentes cuya ubicación se determina con los registros de entrada y una plantilla.",70,false],
  ["conexiones-sql-y-odbc","Conexiones SQL y ODBC","Input Data puede usar una conexión a una base y leer una tabla o una consulta.",80,false],
]);
group("analisis-de-datos/alteryx/tipos-de-datos-y-select",[
  ["definicion","Tipos de datos y Select","Select conserva, descarta, reordena, renombra y cambia tipos de campos.",10,false],
  ["renombrar-y-reordenar","Renombrar y reordenar","Select permite cambiar nombres y orden sin cambiar valores.",20,false],
  ["tipos-y-tamanos","Tipos y tamaños","Int16/32/64 representan enteros, Double números aproximados, Fixed Decimal decimales de precisión definida; String/V_String y WString/V_WString distinguen longitud y codificación.",30,false],
  ["date-datetime-time-y-bool","Date, DateTime, Time y Bool","Los tipos temporales y booleanos permiten interpretar fechas, horas y condiciones de manera consistente.",40,false],
  ["auto-field","Auto Field","Estima tipos y tamaños apropiados a partir de los datos que recibe.",50,false],
]);
group("analisis-de-datos/alteryx/filter-y-logica",[
  ["definicion","Filter y lógica","Filter divide registros según una condición en salida T (verdadero) y F (no verdadero).",10,false],
  ["operadores-y-condiciones","Operadores y condiciones","Custom Filter permite comparar campos y valores mediante expresiones.",20,false],
  ["and-or-y-not","AND, OR y NOT","AND exige todas las condiciones, OR al menos una, NOT invierte una condición lógica.",30,false],
  ["rangos-y-listas","Rangos y listas","Combina comparaciones para un rango; IN compara con una lista de alternativas.",40,false],
  ["patrones-de-texto","Patrones de texto","Contains, StartsWith, EndsWith y RegEx permiten filtrar texto según su estructura.",50,false],
]);
group("analisis-de-datos/alteryx/formula-y-expresiones",[
  ["definicion","Formula y expresiones","Formula crea o actualiza campos evaluando expresiones por registro.",10,false],
  ["condiciones-if-e-iif","Condiciones IF e IIF","IF THEN ELSEIF ELSE ENDIF permite elegir resultados; IIF expresa una condición y dos alternativas.",20,false],
  ["switch","Switch","Switch compara una expresión con alternativas y devuelve un valor por defecto si no coincide.",30,false],
  ["matematicas-y-redondeo","Matemáticas y redondeo","Abs, Ceil, Floor, Mod, Pow, Sqrt y Round transforman números.",40,false],
  ["division-y-ratios","División y ratios","Una división calcula una proporción; protege los denominadores cero con una condición.",50,false],
  ["conversiones","Conversiones","ToNumber y ToString convierten expresiones; Select también modifica tipos. ToDate y ToDateTime interpretan entradas compatibles.",60,false],
  ["operadores-matematicos","Operadores matemáticos","Formula admite suma, resta, multiplicación, división y funciones matemáticas sobre expresiones numéricas.",70,false],
  ["iif","IIF","IIF recibe condición, valor si es verdadera y valor si es falsa.",80,false],
]);
group("analisis-de-datos/alteryx/funciones-de-texto",[
  ["definicion","Funciones de texto","Las funciones de texto permiten estandarizar etiquetas, extraer partes y formar cadenas.",10,false],
  ["uppercase-y-lowercase","UpperCase y LowerCase","Normalizan la capitalización de una cadena.",20,false],
  ["left-right-y-substring","Left, Right y Substring","Extraen partes de cadenas; Substring usa posición inicial desde cero.",30,false],
  ["replace-y-length","Replace y Length","Replace sustituye texto literal; Length cuenta caracteres.",40,false],
  ["concatenacion","Concatenación","El operador + concatena cadenas; convierte números explícitamente si es necesario.",50,false],
  ["regex-en-expresiones","RegEx en expresiones","REGEX_Match comprueba un patrón, REGEX_Replace sustituye coincidencias y REGEX_CountMatches las cuenta.",60,false],
  ["contains-startswith-y-endswith","Contains, StartsWith y EndsWith","Estas funciones comprueban si el texto contiene, comienza o termina con una cadena.",70,false],
  ["regex-match-y-regex-countmatches","REGEX_Match y REGEX_CountMatches","REGEX_Match valida una expresión y REGEX_CountMatches cuenta coincidencias del patrón.",80,false],
]);
group("analisis-de-datos/alteryx/fechas-y-horas",[
  ["definicion","Fechas y horas","Las funciones DateTime interpretan, formatean y calculan con fechas.",10,false],
  ["datetimeformat","DateTimeFormat","Convierte una fecha a texto según un patrón.",20,false],
  ["datetimeyear-month-y-day","DateTimeYear, Month y Day","Extraen componentes de la fecha.",30,false],
  ["datetimeadd","DateTimeAdd","Desplaza una fecha por un número de unidades.",40,false],
  ["datetimediff","DateTimeDiff","Calcula la diferencia entre dos instantes en una unidad indicada.",50,false],
  ["datetime-now-y-datetimenow","DateTime Now y DateTimeNow","La herramienta Date Time Now genera una fila temporal; la función DateTimeNow devuelve la fecha y hora actual en una expresión.",60,false],
]);
group("analisis-de-datos/alteryx/null-y-limpieza",[
  ["definicion","NULL y limpieza","Null representa ausencia de valor; no es cero ni una cadena vacía.",10,false],
  ["isempty-e-isnull","IsEmpty e IsNull","IsNull comprueba ausencia; IsEmpty permite comprobar cadenas vacías o nulas.",20,false],
  ["reemplazar-nulos","Reemplazar nulos","IF IsNull permite asignar un valor alternativo conservando los demás.",30,false],
  ["data-cleansing-y-data-cleanse-pro","Data Cleansing y Data Cleanse Pro","Aplican transformaciones de limpieza a campos seleccionados, como eliminar espacios y tratar valores ausentes.",40,false],
  ["imputation","Imputation","Sustituye valores faltantes mediante una estrategia estadística o constante.",50,false],
]);
group("analisis-de-datos/alteryx/sort-sample-y-record-id",[
  ["definicion","Sort, Sample y Record ID","Sort ordena filas; Sample reduce su cantidad; Record ID añade identificadores secuenciales.",10,false],
  ["sort-por-varios-campos","Sort por varios campos","Ordena por el primer campo y usa los siguientes para desempatar.",20,false],
  ["sample-y-select-records","Sample y Select Records","Sample toma primeras, últimas o ciertas proporciones de filas; Select Records selecciona rangos por posición.",30,false],
  ["random-sample","Random % Sample","Selecciona una muestra aleatoria según cantidad o porcentaje configurado.",40,false],
  ["record-id","Record ID","Añade un número secuencial a cada fila en el orden recibido.",50,false],
  ["tile-y-multi-field-binning","Tile y Multi-Field Binning","Tile divide filas en grupos; Multi-Field Binning crea intervalos para campos numéricos.",60,false],
]);
group("analisis-de-datos/alteryx/unique-y-duplicados",[
  ["definicion","Unique y duplicados","Unique divide la primera aparición de cada clave (U) y sus repeticiones (D).",10,false],
  ["duplicados-por-varios-campos","Duplicados por varios campos","La clave puede ser una combinación de columnas.",20,false],
  ["conservar-el-mas-reciente","Conservar el más reciente","Sort antes de Unique controla cuál aparición se conserva.",30,false],
]);
group("analisis-de-datos/alteryx/summarize-y-agregaciones",[
  ["definicion","Summarize y agregaciones","Summarize reduce registros a resultados agregados; Group By define los grupos.",10,false],
  ["count-y-count-records","Count y Count Records","Count cuenta registros en Summarize; Count Records devuelve el tamaño del flujo, incluso cuando no contiene filas.",20,false],
  ["count-distinct-y-count-non-null","Count Distinct y Count Non Null","Count Distinct cuenta valores distintos; Count Non Null ignora nulos. Para contar valores distintos sin nulos usa Count Distinct Non Null cuando esté disponible.",30,false],
  ["sum-average-min-y-max","Sum, Average, Min y Max","Calculan suma, media y extremos de un campo numérico dentro de cada grupo.",40,false],
  ["median-percentile-y-mode","Median, Percentile y Mode","Mediana y percentiles describen posiciones de la distribución; moda es el valor más frecuente.",50,false],
  ["varianza-y-desviacion-estandar","Varianza y desviación estándar","Miden dispersión; el cálculo puede usar una fórmula muestral o poblacional según la herramienta.",60,false],
  ["concatenate","Concatenate","Summarize combina texto de varias filas usando separador configurable.",70,false],
  ["group-by-y-varios-campos","Group By y varios campos","Cada combinación distinta de campos agrupados produce una fila.",80,false],
  ["filtrar-agregados","Filtrar agregados","Filter después de Summarize equivale a la lógica de HAVING en SQL.",90,false],
  ["weighted-average","Weighted Average","Calcula una media que da peso distinto a cada registro.",100,false],
]);
group("analisis-de-datos/alteryx/join-y-relaciones",[
  ["definicion","Join y relaciones","Join combina registros de dos entradas usando campos o posiciones; produce L (solo izquierda), J (coincidencias) y R (solo derecha).",10,false],
  ["join-por-varios-campos","Join por varios campos","Cada par de campos configurado forma parte de la clave de coincidencia.",20,false],
  ["left-right-y-full-outer-join","LEFT, RIGHT y FULL OUTER JOIN","Se reconstruyen con Union de los anchors correspondientes, alineando campos por nombre.",30,false],
  ["anti-join","Anti-join","Las salidas L y R identifican registros sin coincidencia.",40,false],
  ["cardinalidad-y-multiplicacion-de-filas","Cardinalidad y multiplicación de filas","Un join uno-a-muchos repite la fila del lado uno; muchos-a-muchos multiplica coincidencias.",50,false],
  ["self-join","Self join","Conecta dos copias de la misma fuente para relacionar filas consigo mismas.",60,false],
  ["join-multiple","Join Multiple","Relaciona tres o más entradas mediante campos comunes.",70,false],
]);
group("analisis-de-datos/alteryx/union-y-otras-combinaciones",[
  ["definicion","Union y otras combinaciones","Union apila registros de varias entradas; no une por claves como Join.",10,false],
  ["union-por-nombre-y-posicion","Union por nombre y posición","Por nombre alinea campos iguales; por posición alinea según su orden.",20,false],
  ["append-fields","Append Fields","Agrega todas las combinaciones entre registros Target y Source (producto cartesiano).",30,false],
  ["find-replace","Find Replace","Busca valores de una entrada en una tabla de referencia para sustituir texto o anexar campos.",40,false],
  ["fuzzy-match","Fuzzy Match","Detecta coincidencias textuales aproximadas con reglas y umbrales configurables.",50,false],
  ["make-group","Make Group","Agrupa IDs conectados por relaciones de pares, por ejemplo resultados de Fuzzy Match.",60,false],
]);
group("analisis-de-datos/alteryx/parse-y-estructuras-anidadas",[
  ["definicion","Parse y estructuras anidadas","Las herramientas Parse convierten texto o estructuras serializadas en campos utilizables.",10,false],
  ["text-to-columns","Text To Columns","Divide texto por delimitadores en columnas o en filas.",20,false],
  ["regex-tool","RegEx Tool","Permite analizar, reemplazar, validar o tokenizar patrones.",30,false],
  ["datetime-tool","DateTime Tool","Convierte texto a fecha/hora o fecha/hora a texto según formato seleccionado.",40,false],
  ["json-parse-y-json-build","JSON Parse y JSON Build","JSON Parse descompone texto JSON; JSON Build reconstruye estructuras desde nombres/rutas y valores compatibles.",50,false],
  ["xml-parse","XML Parse","Extrae elementos y atributos del XML configurado.",60,false],
]);
group("analisis-de-datos/alteryx/transformacion-de-forma",[
  ["definicion","Transformación de forma","Cross Tab y Transpose modifican la forma de una tabla sin representar por sí mismos nuevos hechos.",10,false],
  ["transpose","Transpose","Conserva campos clave y convierte columnas de datos en pares Name/Value.",20,false],
  ["cross-tab","Cross Tab","Crea columnas a partir de los valores distintos de un campo.",30,false],
  ["arrange-y-make-columns","Arrange y Make Columns","Arrange reorganiza conjuntos de campos repetidos; Make Columns distribuye filas en varias columnas.",40,false],
]);
group("analisis-de-datos/alteryx/calculos-entre-filas-y-ventanas",[
  ["definicion","Cálculos entre filas y ventanas","Multi-Row Formula, Running Total y Rank permiten cálculos que dependen de otras filas sin perder el detalle.",10,false],
  ["multi-row-formula-y-lag","Multi-Row Formula y LAG","Las referencias [Row-1:campo] y [Row+1:campo] acceden a filas vecinas.",20,false],
  ["grupos-y-numeracion","Grupos y numeración","Group By en Multi-Row Formula o Running Total reinicia cálculos por grupo; Record ID numera globalmente.",30,false],
  ["running-total","Running Total","Suma progresivamente valores en el orden de entrada.",40,false],
  ["rank-y-dense-rank","Rank y Dense Rank","Rank permite puestos con saltos por empate; Dense Ranking enumera niveles sin saltos. Ordinal Ranking asigna posiciones individuales.",50,false],
  ["promedio-movil-y-lead","Promedio móvil y LEAD","Multi-Row Formula puede usar varias filas vecinas, por ejemplo para promedios móviles o el valor siguiente.",60,false],
  ["multi-field-formula","Multi-Field Formula","Aplica una expresión a varios campos seleccionados usando [_CurrentField_].",70,false],
  ["generate-rows","Generate Rows","Crea una secuencia aplicando inicialización, condición y actualización.",80,false],
  ["lead-y-comparacion-futura","LEAD y comparación futura","Multi-Row Formula accede a la fila siguiente mediante Row+1.",90,false],
]);
group("analisis-de-datos/alteryx/calidad-de-datos-y-pruebas",[
  ["definicion","Calidad de datos y pruebas","Valida valores, esquema, unicidad, integridad y conciliación antes de entregar datos.",10,false],
  ["field-info-y-esquema","Field Info y esquema","Field Info devuelve metadatos como nombre, tipo y tamaño de campos.",20,false],
  ["basic-data-profile-y-field-summary","Basic Data Profile y Field Summary","Describen distribución, valores faltantes y características de los campos.",30,false],
  ["validacion-y-registros-rechazados","Validación y registros rechazados","Filter separa filas válidas e inválidas usando reglas explícitas.",40,false],
  ["test-message-y-expect-equals","Test, Message y Expect Equals","Test comprueba condiciones, Message emite avisos/errores y Expect Equals compara valores o resultados de prueba según configuración.",50,false],
  ["conciliacion-y-outliers","Conciliación y outliers","Conciliar compara totales o claves entre fuentes; un outlier es una observación fuera de un criterio definido.",60,false],
]);
group("analisis-de-datos/alteryx/metricas-de-negocio",[
  ["definicion","Métricas de negocio","Una métrica combina reglas de negocio, granularidad, filtros y cálculos para responder una pregunta.",10,false],
  ["tasas-y-porcentajes","Tasas y porcentajes","Un porcentaje divide un subconjunto por una población comparable.",20,false],
  ["segmentacion-y-top-n","Segmentación y top N","Clasifica entidades según agregados y selecciona los mejores según un criterio.",30,false],
  ["comparacion-temporal","Comparación temporal","Agrupa por periodo y compara con el periodo anterior usando Multi-Row Formula.",40,false],
  ["cohortes-y-retencion","Cohortes y retención","Una cohorte agrupa entidades por fecha de inicio; retención mide cuántas regresan en un periodo posterior.",50,false],
  ["churn-y-funnel","Churn y funnel","Churn mide pérdida bajo una definición de inactividad; funnel mide avance entre etapas con población y periodo coherentes.",60,false],
  ["inventario-y-conciliacion-financiera","Inventario y conciliación financiera","Analiza movimientos, existencias y diferencias entre fuentes a una granularidad definida.",70,false],
  ["fecha-de-primera-compra-y-antiguedad","Fecha de primera compra y antigüedad","La primera compra por cliente se calcula con Min de la fecha; DateTimeDiff calcula días respecto al alta.",80,false],
]);
group("analisis-de-datos/alteryx/procesamiento-dinamico",[
  ["definicion","Procesamiento dinámico","Las herramientas dinámicas adaptan el proceso al contenido o metadatos de entrada.",10,false],
  ["dynamic-rename","Dynamic Rename","Cambia nombres de campos usando fórmulas, primeras filas o una referencia, según modo.",20,false],
  ["dynamic-select","Dynamic Select","Selecciona campos según tipo o condición sobre metadatos.",30,false],
  ["dynamic-replace","Dynamic Replace","Evalúa reglas de reemplazo recibidas desde otra entrada para actualizar campos dinámicamente.",40,false],
]);
group("analisis-de-datos/alteryx/control-de-ejecucion-y-depuracion",[
  ["definicion","Control de ejecución y depuración","Los mecanismos de control organizan cuándo o si se ejecutan ramas del workflow.",10,false],
  ["block-until-done","Block Until Done","Entrega datos por sus anchors numerados en secuencia para controlar etapas posteriores dentro de sus límites.",20,false],
  ["control-container","Control Container","Controla ejecución de grupos de herramientas mediante conexiones de control y señales de finalización.",30,false],
  ["detour-y-detour-end","Detour y Detour End","Permiten elegir entre rutas alternativas y reunir la ruta activa.",40,false],
  ["throttle-y-runner","Throttle y Runner","Throttle limita flujo de registros; Runner invoca otro workflow cuando está disponible.",50,false],
  ["workflow-configuration-constants-y-events","Workflow Configuration, Constants y Events","Runtime configura motor y recursos; constants permiten reutilizar valores; events reaccionan a momentos de ejecución.",60,false],
]);
group("analisis-de-datos/alteryx/macros",[
  ["definicion","Macros","Una macro empaqueta un workflow como herramienta reutilizable, almacenada en YXMC.",10,false],
  ["macro-input-y-macro-output","Macro Input y Macro Output","Definen los anchors de datos de una macro.",20,false],
  ["control-parameter-y-action","Control Parameter y Action","Control Parameter proporciona el valor para cada ejecución de una Batch Macro; Action actualiza una configuración interna.",30,false],
  ["batch-macro","Batch Macro","Repite un proceso para cada registro de control y reúne salidas de las ejecuciones.",40,false],
  ["iterative-macro","Iterative Macro","Realimenta una salida como entrada hasta cumplir la condición de parada o el límite de iteraciones.",50,false],
]);
group("analisis-de-datos/alteryx/analytic-apps-e-interfaz",[
  ["definicion","Analytic Apps e interfaz","Una Analytic App permite ejecutar un flujo con parámetros elegidos por el usuario sin editar el canvas.",10,false],
  ["drop-down-y-list-box","Drop Down y List Box","Drop Down selecciona un valor; List Box permite seleccionar varios.",20,false],
  ["text-box-numeric-up-down-y-date","Text Box, Numeric Up Down y Date","Recogen texto, números y fechas para parametrizar herramientas.",30,false],
  ["file-browse-y-folder-browse","File Browse y Folder Browse","Permiten elegir un archivo o una carpeta desde la interfaz.",40,false],
  ["condition-y-error-message","Condition y Error Message","Condition evalúa preguntas de interfaz y Error Message puede impedir la ejecución ante parámetros inválidos.",50,false],
  ["interface-designer","Interface Designer","Configura presentación, propiedades, pruebas y opciones de salida de apps y macros.",60,false],
  ["check-box-radio-button-y-tree","Check Box, Radio Button y Tree","Recogen selecciones booleanas, exclusivas o jerárquicas según el control.",70,false],
]);
group("analisis-de-datos/alteryx/bases-de-datos-e-in-database",[
  ["definicion","Bases de datos e In-Database","Las herramientas In-DB construyen operaciones que se ejecutan en una base compatible en vez de extraer todos los datos a Designer.",10,false],
  ["connect-in-db-y-browse-in-db","Connect In-DB y Browse In-DB","Connect In-DB establece conexión y selecciona tabla o consulta; Browse In-DB permite examinar una muestra.",20,false],
  ["filter-select-y-formula-in-db","Filter, Select y Formula In-DB","Filtran, proyectan o calculan campos mediante expresiones compatibles con el motor remoto.",30,false],
  ["join-union-y-summarize-in-db","Join, Union y Summarize In-DB","Realizan combinación y agregación dentro de la base.",40,false],
  ["data-stream-in-y-out","Data Stream In y Out","Stream In introduce datos locales en una conexión In-DB; Stream Out trae resultados al flujo local.",50,false],
  ["write-data-in-db","Write Data In-DB","Escribe resultados en una tabla del motor remoto.",60,false],
  ["dynamic-input-y-output-in-db","Dynamic Input y Output In-DB","Dynamic Input In-DB crea flujo a partir de información de conexión/consulta; Dynamic Output In-DB devuelve datos de conexión o SQL asociado.",70,false],
  ["dcm-y-credenciales","DCM y credenciales","Data Connection Manager separa fuentes, credenciales y conexiones reutilizables.",80,false],
]);
group("analisis-de-datos/alteryx/integraciones-y-desarrollo",[
  ["definicion","Integraciones y desarrollo","Los conectores, herramientas de código y APIs amplían las fuentes y operaciones de un workflow.",10,false],
  ["download-y-apis-http","Download y APIs HTTP","Download realiza peticiones HTTP usando URLs de entrada y devuelve respuesta y metadatos.",20,false],
  ["python-tool","Python Tool","Ejecuta Python en el entorno de Designer y permite leer y escribir anchors con Alteryx.read y Alteryx.write.",30,false],
  ["r-tool","R Tool","Ejecuta R sobre datos entrantes y devuelve resultados al flujo.",40,false],
  ["run-command","Run Command","Invoca un proceso externo con parámetros configurados.",50,false],
  ["blob-input-output-convert-y-base64","Blob Input, Output, Convert y Base64","Manipulan archivos binarios y sus representaciones codificadas.",60,false],
  ["json-schema","JSON Schema","Valida estructuras JSON contra un esquema definido.",70,false],
  ["sdk-xml-y-versionado","SDK, XML y versionado","SDK permite crear herramientas personalizadas; XML View muestra configuración de workflows, útil para inspección y control de versiones.",80,false],
  ["api-output-y-server-api-tool","API Output y Server API Tool","API Output entrega datos al consumidor de una ejecución mediante API compatible; Server API Tool facilita llamadas a Server.",90,false],
  ["jupyter-flow-y-apache-spark-code","Jupyter Flow y Apache Spark Code","Permiten extender procesos con notebooks o Spark en entornos que ofrecen esas herramientas.",100,false],
]);
group("analisis-de-datos/alteryx/conectores-empresariales",[
  ["definicion","Conectores empresariales","Los conectores específicos leen o publican datos en servicios externos con mecanismos de autenticación propios.",10,false],
  ["almacenamiento-cloud","Almacenamiento cloud","Amazon S3, Azure Data Lake, Google Drive, Google Sheets, Box, Dropbox, OneDrive y SharePoint Files ofrecen conectores de archivos o tablas según servicio.",20,false],
  ["crm-y-gestion-empresarial","CRM y gestión empresarial","Salesforce, Dynamics CRM, Dataverse, ServiceNow, Anaplan y SharePoint List permiten acceder a entidades compatibles.",30,false],
  ["marketing-y-analitica-digital","Marketing y analítica digital","Google Analytics 4, Adobe Analytics y Marketo ofrecen datos de actividad, campañas o leads.",40,false],
  ["bi-y-almacenes-de-datos","BI y almacenes de datos","Power BI Output, Tableau Output/Publish to Tableau Server, BigQuery Input/Output y MongoDB Input/Output integran destinos o fuentes concretas.",50,false],
  ["automatizacion-externa","Automatización externa","Power Automate y Automation Anywhere 360 integran procesos autorizados en sus plataformas.",60,false],
]);
group("analisis-de-datos/alteryx/reporting",[
  ["definicion","Reporting","Las herramientas Reporting generan fragmentos de informe que se combinan y exportan con Render.",10,false],
  ["table-y-report-text","Table y Report Text","Table transforma datos en una tabla de reporte; Report Text genera texto y puede incorporar campos.",20,false],
  ["interactive-chart","Interactive Chart","Construye gráficos sobre datos seleccionados.",30,false],
  ["layout-header-footer-e-image","Layout, Header, Footer e Image","Layout reúne fragmentos; Header/Footer e Image añaden elementos de presentación.",40,false],
  ["render-y-email","Render y Email","Render convierte fragmentos en archivos; Email envía mensajes e informes mediante configuración autorizada.",50,false],
  ["report-map","Report Map","Genera mapas para reportes usando objetos espaciales y capas.",60,false],
  ["overlay-y-leyendas","Overlay y leyendas","Overlay combina capas de presentación; Map Legend Builder y Map Legend Splitter construyen o separan leyendas de mapas.",70,false],
]);
group("analisis-de-datos/alteryx/estadistica-y-exploracion",[
  ["definicion","Estadística y exploración","Data Investigation resume patrones, relaciones y distribuciones antes de ajustar modelos.",10,false],
  ["distribuciones-y-graficos","Distribuciones y gráficos","Frequency Table, Histogram, Box/Violin Plot según herramientas disponibles y Field Summary ayudan a identificar dispersión.",20,false],
  ["association-analysis-y-correlacion","Association Analysis y correlación","Pearson mide asociación lineal, Spearman asociación por rangos; Association Analysis explora relaciones.",30,false],
  ["contingency-table-y-test-of-means","Contingency Table y Test of Means","Las tablas de contingencia cruzan categorías y las pruebas de medias comparan grupos con supuestos estadísticos.",40,false],
]);
group("analisis-de-datos/alteryx/modelos-predictivos",[
  ["definicion","Modelos predictivos","Un modelo aprende una relación entre variables de entrada y objetivo para estimar resultados nuevos.",10,false],
  ["regresion-lineal-y-logistica","Regresión lineal y logística","Linear Regression predice una magnitud; Logistic Regression estima probabilidades de clases.",20,false],
  ["decision-tree-forest-model-y-boosted-model","Decision Tree, Forest Model y Boosted Model","Árboles dividen datos según variables; bosques y boosting combinan varios árboles de formas distintas.",30,false],
  ["naive-bayes-svm-y-neural-network","Naive Bayes, SVM y Neural Network","Son familias de clasificadores con supuestos y mecanismos diferentes.",40,false],
  ["score-y-model-comparison","Score y Model Comparison","Score aplica un modelo entrenado a nuevos registros; Model Comparison compara métricas sobre evaluación común.",50,false],
  ["create-samples-y-cross-validation","Create Samples y Cross-Validation","Create Samples divide registros; Cross-Validation estima desempeño usando varios subconjuntos.",60,false],
  ["oversample-field","Oversample Field","Rebalancea clases minoritarias mediante muestreo.",70,false],
]);
group("analisis-de-datos/alteryx/clustering-y-analisis-prescriptivo",[
  ["definicion","Clustering y análisis prescriptivo","Clustering agrupa observaciones sin etiqueta objetivo; análisis prescriptivo busca decisiones óptimas bajo restricciones.",10,false],
  ["k-centroids-diagnostics-y-find-nearest-neighbors","K-Centroids Diagnostics y Find Nearest Neighbors","Diagnostics ayuda a comparar k; Nearest Neighbors encuentra observaciones cercanas en variables seleccionadas.",20,false],
  ["market-basket-y-reglas","Market basket y reglas","MB Affinity, MB Rules y MB Inspect exploran coocurrencias de productos y reglas de asociación.",30,false],
  ["principal-components","Principal Components","Reduce dimensionalidad mediante combinaciones lineales de variables.",40,false],
  ["optimization","Optimization","Busca valores de decisión que optimizan un objetivo con restricciones.",50,false],
  ["simulation-sampling-scoring-y-summary","Simulation Sampling, Scoring y Summary","Generan muestras de incertidumbre, calculan resultados y resumen distribuciones simuladas.",60,false],
]);
group("analisis-de-datos/alteryx/series-temporales-y-experimentacion",[
  ["definicion","Series temporales y experimentación","Las series temporales modelan observaciones ordenadas; A/B Testing compara tratamientos con controles.",10,false],
  ["arima-ets-y-ts-forecast","ARIMA, ETS y TS Forecast","ARIMA modela dependencias temporales; ETS usa suavizamiento de componentes; TS Forecast genera predicciones desde un modelo compatible.",20,false],
  ["ts-filler-y-ts-compare","TS Filler y TS Compare","TS Filler completa intervalos temporales ausentes; TS Compare compara modelos de series compatibles.",30,false],
  ["ab-controls-ab-treatments-y-ab-analysis","AB Controls, AB Treatments y AB Analysis","Herramientas A/B apoyan diseño de controles y estimación de efectos con métricas comparables.",40,false],
  ["ts-model-factory-y-ts-forecast-factory","TS Model Factory y TS Forecast Factory","Automatizan creación y pronóstico de modelos por grupos en formatos compatibles.",50,false],
]);
group("analisis-de-datos/alteryx/intelligence-suite-y-ml-asistido",[
  ["definicion","Intelligence Suite y ML asistido","Intelligence Suite añade herramientas de ML, minería de texto y visión; requiere habilitación e instalación compatible.",10,false],
  ["data-health-feature-types-y-build-features","Data Health, Feature Types y Build Features","Inspeccionan calidad, asignan semántica de variables y construyen características.",20,false],
  ["assisted-modeling-fit-y-predict","Assisted Modeling, Fit y Predict","Assisted Modeling guía elección de modelos; Fit ajusta un modelo y Predict lo aplica a nuevos datos compatibles.",30,false],
  ["seleccion-y-evaluacion-de-modelos","Selección y evaluación de modelos","Feature selection, ajuste de hiperparámetros y validación reducen errores de generalización.",40,false],
]);
group("analisis-de-datos/alteryx/texto-documentos-e-ia",[
  ["definicion","Texto, documentos e IA","Las herramientas especializadas extraen información de texto, PDF e imágenes o incorporan modelos de IA.",10,false],
  ["sentiment-analysis-y-text-classification","Sentiment Analysis y Text Classification","Estiman sentimiento o categoría de documentos mediante un modelo compatible.",20,false],
  ["named-entity-recognition-y-part-of-speech","Named Entity Recognition y Part-of-Speech","Detectan entidades nombradas y categorías gramaticales.",30,false],
  ["topic-modeling-y-text-summary","Topic Modeling y Text Summary","Agrupan temas latentes o resumen texto mediante herramientas compatibles.",40,false],
  ["image-input-image-to-text-y-barcode","Image Input, Image to Text y Barcode","Leen imágenes y extraen texto mediante OCR o códigos según herramientas instaladas.",50,false],
  ["extraccion-de-documentos-y-json","Extracción de documentos y JSON","Key-Value Pair Extraction y herramientas de extracción de facturas, cuando disponibles, estructuran campos; JSON Schema valida contratos.",60,false],
  ["ia-generativa-y-ask-alteryx","IA generativa y Ask Alteryx","Ask Alteryx y capacidades de prompting pueden ayudar a construir o transformar workflows donde estén habilitadas.",70,false],
]);
group("analisis-de-datos/alteryx/datos-espaciales-y-geograficos",[
  ["definicion","Datos espaciales y geográficos","Las herramientas espaciales trabajan con puntos, líneas y polígonos, además de atributos tabulares.",10,false],
  ["distance-y-spatial-info","Distance y Spatial Info","Distance calcula distancia entre geometrías; Spatial Info extrae propiedades como centro, área o coordenadas.",20,false],
  ["buffer-y-trade-area","Buffer y Trade Area","Buffer amplía una geometría por distancia; Trade Area puede construir áreas alrededor de ubicaciones según métodos y datos disponibles.",30,false],
  ["spatial-match-y-find-nearest","Spatial Match y Find Nearest","Spatial Match relaciona geometrías por predicados espaciales; Find Nearest busca cercanía.",40,false],
  ["poly-build-poly-split-generalize-y-smooth","Poly-Build, Poly-Split, Generalize y Smooth","Crean o separan geometrías y simplifican o suavizan sus vértices.",50,false],
  ["spatial-process-make-grid-y-heat-map","Spatial Process, Make Grid y Heat Map","Spatial Process combina o intersecta geometrías; Make Grid genera mallas; Heat Map representa concentración espacial.",60,false],
  ["geocoding-y-paquetes-de-datos","Geocoding y paquetes de datos","Parse Address separa componentes de direcciones; Street Geocoder y Reverse Geocoder convierten direcciones y coordenadas según cobertura.",70,false],
  ["allocate-demografia-y-calgary","Allocate, demografía y Calgary","Allocate consulta atributos demográficos según paquetes; Calgary Loader/Input/Join/Cross Count trabajan con almacenes Calgary indexados.",80,false],
]);
group("analisis-de-datos/alteryx/rendimiento-y-dependencias",[
  ["definicion","Rendimiento y dependencias","Optimizar un workflow consiste en reducir trabajo innecesario sin alterar el resultado definido.",10,false],
  ["amp-y-original-engine","AMP y Original Engine","AMP usa procesamiento multihilo; Original Engine es el motor tradicional. Algunas herramientas y ordenamientos difieren.",20,false],
  ["performance-profiling-y-memoria","Performance Profiling y memoria","El perfil identifica herramientas costosas; Runtime permite configurar recursos según entorno.",30,false],
  ["cache-and-run-workflow","Cache and Run Workflow","Guarda resultados intermedios compatibles para acelerar iteraciones de desarrollo.",40,false],
  ["rutas-y-workflow-dependencies","Rutas y Workflow Dependencies","Las dependencias incluyen archivos, macros, conexiones y otros recursos; rutas relativas facilitan portabilidad.",50,false],
  ["packaging-y-plantillas","Packaging y plantillas","YXZP empaqueta un workflow con dependencias elegidas; las plantillas reutilizan estructuras iniciales.",60,false],
]);
group("analisis-de-datos/alteryx/alteryx-server-y-automatizacion",[
  ["definicion","Alteryx Server y automatización","Server permite publicar, compartir, programar y ejecutar workflows en infraestructura administrada.",10,false],
  ["controller-worker-y-job-queue","Controller, Worker y Job Queue","Controller coordina trabajos y cola; Worker ejecuta trabajos con recursos y configuración asignados.",20,false],
  ["scheduling-y-zonas-horarias","Scheduling y zonas horarias","Los schedules lanzan workflows en fechas y frecuencias configuradas.",30,false],
  ["collections-roles-y-permisos","Collections, roles y permisos","Collections agrupan recursos para compartir; roles y permisos controlan operaciones y acceso.",40,false],
  ["credenciales-y-run-as","Credenciales y Run As","Las credenciales de ejecución controlan identidad y acceso a archivos/servicios; DCM gestiona conexiones y secretos.",50,false],
  ["server-api-monitoreo-y-logs","Server API, monitoreo y logs","La API permite consultar recursos y trabajos; logs registran resultados técnicos para diagnóstico.",60,false],
  ["gobernanza-despliegue-y-recuperacion","Gobernanza, despliegue y recuperación","Define responsables, ambientes, aprobaciones, versiones y procedimientos de respaldo/recuperación.",70,false],
]);
group("analisis-de-datos/alteryx/alteryx-one-y-cloud",[
  ["definicion","Alteryx One y cloud","Alteryx One agrupa experiencias de análisis, automatización y capacidades cloud; la disponibilidad depende de edición y workspace.",10,false],
  ["designer-cloud-y-live-query","Designer Cloud y Live Query","Designer Cloud permite crear flujos en navegador; Live Query delega operaciones compatibles al origen remoto.",20,false],
  ["workspace-execution","Workspace Execution","Ejecuta y programa workflows Desktop compatibles en infraestructura cloud vinculada mediante DCM.",30,false],
  ["app-builder","App Builder","Construye aplicaciones cloud que presentan interfaces y pueden usar workflows compatibles.",40,false],
  ["auto-insights","Auto Insights","Facilita explorar métricas y cambios a partir de datasets cargados.",50,false],
  ["machine-learning-cloud-y-colaboracion","Machine Learning cloud y colaboración","Las experiencias de ML cloud gestionan preparación, entrenamiento y evaluación; Library y permisos organizan activos compartidos.",60,false],
]);
group("analisis-de-datos/alteryx/ingenieria-de-datos-aplicada",[
  ["definicion","Ingeniería de datos aplicada","Un pipeline fiable conserva esquema, granularidad, trazabilidad y resultados reproducibles entre ejecuciones.",10,false],
  ["full-refresh-incremental-y-cdc","Full refresh, incremental y CDC","Full refresh reconstruye destino; incremental procesa cambios; CDC captura inserciones, modificaciones y bajas si la fuente lo permite.",20,false],
  ["idempotencia-y-upsert","Idempotencia y upsert","Una ejecución idempotente puede repetirse sin duplicar efectos; upsert inserta o actualiza por clave.",30,false],
  ["schema-drift-y-data-contracts","Schema drift y data contracts","Schema drift es cambio de estructura; un contrato define campos, tipos y restricciones esperados.",40,false],
  ["modelo-dimensional-y-scd","Modelo dimensional y SCD","Hechos almacenan eventos; dimensiones describen entidades; SCD gestiona cambios de atributos con o sin historial.",50,false],
  ["lineage-auditoria-y-checkpoints","Lineage, auditoría y checkpoints","Lineage describe origen y transformaciones; auditoría registra ejecución; checkpoints permiten recuperar etapas.",60,false],
  ["reintentos-orquestacion-y-ci-cd","Reintentos, orquestación y CI/CD","Orquestar coordina tareas; retry reintenta errores transitorios; CI/CD automatiza validación y despliegue autorizado.",70,false],
]);
group("analisis-de-datos/databricks/arquitectura-y-fundamentos",[
  ["definicion","Arquitectura y fundamentos","Databricks reúne almacenamiento, cómputo, análisis y gobernanza en una plataforma cloud. El almacenamiento conserva los datos y el cómputo ejecuta las consultas.",10,false],
  ["data-lake-data-warehouse-y-lakehouse","Data Lake, Data Warehouse y Lakehouse","Un lake almacena archivos de diversos formatos; un warehouse organiza datos para análisis SQL. Un lakehouse combina acceso a archivos con capacidades de tablas, transacciones y análisis.",20,false],
  ["medallion-bronze-silver-y-gold","Medallion: Bronze, Silver y Gold","Bronze conserva lo recibido, Silver aplica reglas de calidad y Gold prepara productos de datos para negocio. Son capas lógicas, no tipos especiales de tabla.",30,false],
  ["batch-streaming-e-incremental","Batch, streaming e incremental","Batch procesa un conjunto acotado; streaming consume eventos continuamente o en microbatches. Incremental significa procesar cambios en lugar de recomputar todo.",40,false],
  ["apache-spark-driver-y-executors","Apache Spark: driver y executors","El driver coordina el trabajo; los executors procesan particiones. Una acción puede originar jobs, stages separados por dependencias y tasks por partición.",50,false],
  ["control-plane-y-compute-plane","Control plane y compute plane","El plano de control gestiona servicios y metadatos de plataforma; el de cómputo ejecuta cargas. La ubicación de los recursos depende del cloud y de si se usa serverless o clásico.",60,false],
  ["almacenamiento-cloud-y-formatos","Almacenamiento cloud y formatos","S3, ADLS y GCS almacenan objetos. CSV y JSON suelen servir como intercambio; Parquet es columnar; Avro es un formato binario con esquema; Delta añade un log transaccional sobre archivos de datos.",70,false],
  ["workspace-notebooks-y-sql-warehouse","Workspace, notebooks y SQL Warehouse","El workspace contiene herramientas de trabajo. Un notebook ejecuta celdas y un SQL Warehouse proporciona cómputo para cargas SQL; el catálogo organiza los datos.",80,false],
  ["compute-clasico-serverless-y-runtime","Compute clásico, serverless y Runtime","El compute clásico permite elegir configuraciones de infraestructura; serverless delega más gestión a Databricks. Databricks Runtime determina bibliotecas y capacidades del entorno clásico.",90,false],
]);
group("analisis-de-datos/databricks/unity-catalog-y-gobernanza",[
  ["definicion","Unity Catalog y gobernanza","Unity Catalog organiza y gobierna el acceso a datos y otros activos. Usa una jerarquía de metastore, catálogo, esquema y objeto.",10,false],
  ["catalogos-esquemas-y-metadatos","Catálogos, esquemas y metadatos","Un catálogo agrupa esquemas; un esquema contiene tablas, vistas y otros objetos. Los comandos SHOW y DESCRIBE consultan su estructura.",20,false],
  ["managed-y-external-tables","Managed y external tables","Unity Catalog gestiona el ciclo de vida de datos de una tabla managed; en una external el almacenamiento y ciclo de vida físico se administran fuera.",30,false],
  ["volumes-archivos-no-tabulares","Volumes: archivos no tabulares","Los volumes permiten gestionar archivos mediante Unity Catalog sin registrarlos como tablas. Pueden ser managed o external.",40,false],
  ["storage-credentials-y-external-locations","Storage credentials y external locations","Una storage credential representa una identidad autorizada en el almacenamiento cloud; una external location vincula una ruta con esa credencial.",50,false],
  ["grant-revoke-y-ownership","GRANT, REVOKE y ownership","Los privilegios controlan operaciones sobre objetos. El propietario puede administrar el objeto y delegar acceso según las reglas de Unity Catalog.",60,false],
  ["users-groups-y-service-principals","Users, groups y service principals","Los usuarios representan personas, los grupos reúnen identidades y los service principals permiten ejecutar automatizaciones sin depender de un usuario personal.",70,false],
  ["row-filters-y-column-masks","Row filters y column masks","Un row filter limita las filas visibles y un column mask transforma los valores visibles para el usuario. Son controles aplicados al consultar.",80,false],
  ["lineage-tags-e-information-schema","Lineage, tags e information schema","El lineage registra dependencias observadas entre activos; los tags clasifican objetos y el information schema expone metadatos consultables.",90,false],
  ["delta-sharing-opensharing-marketplace-y-clean-rooms","Delta Sharing / OpenSharing, Marketplace y Clean Rooms","El intercambio de datos permite compartir activos gobernados con destinatarios; Marketplace facilita descubrir productos y Clean Rooms permite colaboración restringida entre partes.",100,false],
]);
group("analisis-de-datos/databricks/notebooks-y-desarrollo",[
  ["definicion","Notebooks y desarrollo","Un notebook combina celdas de código, documentación y resultados; permite explorar datos y desarrollar transformaciones.",10,false],
  ["magic-commands","Magic commands","Los comandos de celda como %sql, %python y %md seleccionan lenguaje; %pip instala dependencias y %sh ejecuta comandos de shell donde esté permitido.",20,false],
  ["widgets-y-parametros","Widgets y parámetros","Los widgets permiten introducir valores para reutilizar un notebook sin editar su lógica. Los parameter markers enlazan valores a consultas SQL.",30,false],
  ["utilidades-dbutils-y-displayhtml","Utilidades dbutils y displayHTML","dbutils permite acceder a utilidades del entorno como archivos y secretos. display y displayHTML muestran resultados en el notebook.",40,false],
  ["workspace-files-volumes-y-dbfs","Workspace files, Volumes y DBFS","Workspace files sirven para código y archivos pequeños; Volumes para datos gobernados. DBFS root y mounts son mecanismos heredados que no deben adoptarse para nuevos proyectos.",50,false],
  ["dependencias-y-paquetes","Dependencias y paquetes","Las bibliotecas agregan funciones al entorno. Declara sus versiones en el proyecto para reproducir ejecuciones.",60,false],
  ["secrets-y-secret-scopes","Secrets y secret scopes","Un secret scope agrupa secretos accesibles con permisos. Los notebooks recuperan valores en ejecución sin escribirlos en el código fuente.",70,false],
  ["git-folders-run-y-ejecucion-de-notebooks","Git folders, %run y ejecución de notebooks","Git folders versiona código. %run incorpora otro notebook en la sesión; dbutils.notebook.run ejecuta un notebook como tarea separada y devuelve un string.",80,false],
  ["databricks-connect-sdk-cli-y-rest","Databricks Connect, SDK, CLI y REST","Connect permite ejecutar operaciones Spark desde un entorno cliente conectado a compute compatible. SDK, CLI y REST permiten gestionar recursos de la plataforma.",90,false],
]);
group("analisis-de-datos/databricks/databricks-sql",[
  ["definicion","Databricks SQL","Databricks SQL usa el dialecto SQL de Spark con extensiones de Databricks y Delta. Permite consultar tablas del lakehouse desde un SQL Warehouse o compute compatible.",10,false],
  ["select-from-as-y-distinct","SELECT, FROM, AS y DISTINCT","SELECT elige expresiones, FROM el origen, AS da un nombre y DISTINCT elimina filas repetidas en la proyección.",20,false],
  ["where-in-between-like-y-exists","WHERE, IN, BETWEEN, LIKE y EXISTS","WHERE descarta filas cuya condición no es verdadera. IN compara con opciones, BETWEEN incluye extremos, LIKE usa patrones y EXISTS comprueba si una subconsulta devuelve filas.",30,false],
  ["order-by-y-limit","ORDER BY y LIMIT","ORDER BY establece el orden global del resultado; LIMIT restringe su cantidad de filas. Agrega un desempate para una selección reproducible.",40,false],
  ["null-coalesce-nullif-y-case","NULL, COALESCE, NULLIF y CASE","NULL representa un valor ausente o desconocido. COALESCE elige el primer valor no nulo, NULLIF devuelve NULL ante igualdad y CASE clasifica por condiciones.",50,false],
  ["cast-y-try-cast","CAST y TRY_CAST","CAST convierte tipos; TRY_CAST devuelve NULL para conversiones inválidas admitidas en lugar de fallar.",60,false],
  ["funciones-de-texto-y-matematicas","Funciones de texto y matemáticas","Las funciones escalares transforman cada valor sin agrupar filas. Entre ellas UPPER, LOWER, TRIM, SUBSTRING, CONCAT, REPLACE, ROUND, ABS y LENGTH.",70,false],
  ["fechas-y-timestamps","Fechas y timestamps","DATE representa un día y TIMESTAMP un instante según semántica de tipo y sesión. date_trunc agrupa periodos; datediff calcula días entre fechas; add_months desplaza meses.",80,false],
  ["agregaciones-y-count-distinct","Agregaciones y COUNT DISTINCT","COUNT(*) cuenta filas; COUNT(columna) excluye NULL; COUNT(DISTINCT columna) cuenta valores diferentes no nulos. SUM, AVG, MIN y MAX calculan métricas.",90,false],
  ["group-by-having-y-agregaciones-condicionales","GROUP BY, HAVING y agregaciones condicionales","GROUP BY define grupos; HAVING filtra grupos después de agregarlos. count_if o SUM(CASE...) calculan métricas bajo condiciones.",100,false],
  ["rollup-cube-y-grouping-sets","ROLLUP, CUBE y GROUPING SETS","ROLLUP produce subtotales jerárquicos; CUBE genera combinaciones de dimensiones; GROUPING SETS elige explícitamente los niveles a agregar.",110,false],
  ["join-inner-outer-cross-y-self","JOIN: inner, outer, cross y self","INNER conserva coincidencias; LEFT, RIGHT y FULL conservan filas sin match de los lados indicados. CROSS combina todas las filas; self join relaciona una tabla consigo misma.",120,false],
  ["left-semi-join-y-left-anti-join","LEFT SEMI JOIN y LEFT ANTI JOIN","SEMI devuelve las filas izquierdas que tienen coincidencia; ANTI devuelve las que no tienen coincidencia. No añade columnas derechas ni multiplica una fila por varios matches.",130,false],
  ["subconsultas-escalares-in-exists-y-correlacionadas","Subconsultas: escalares, IN, EXISTS y correlacionadas","Una subconsulta se usa dentro de otra. La escalar devuelve un valor; EXISTS comprueba filas; una correlacionada referencia columnas de la consulta exterior.",140,false],
  ["ctes-simples-multiples-y-recursivos","CTEs simples, múltiples y recursivos","WITH define resultados con nombre durante una sentencia. Puedes encadenar CTEs; la variante recursiva usa un caso base y un paso recursivo.",150,false],
  ["cte-recursivo","CTE recursivo","Un CTE recursivo repite un paso hasta cumplir una condición de terminación. Sirve para jerarquías o secuencias acotadas.",160,false],
  ["union-intersect-y-except","UNION, INTERSECT y EXCEPT","UNION combina y deduplica; UNION ALL conserva repeticiones; INTERSECT conserva valores comunes; EXCEPT resta conjuntos. Las columnas deben ser compatibles.",170,false],
  ["funciones-de-ventana-over-y-partition-by","Funciones de ventana: OVER y PARTITION BY","Las ventanas calculan valores sobre filas relacionadas sin reducir la cantidad de filas. PARTITION BY reinicia el cálculo por grupo.",180,false],
  ["rank-dense-rank-y-row-number","RANK, DENSE_RANK y ROW_NUMBER","RANK comparte puestos y deja saltos; DENSE_RANK comparte puestos sin saltos; ROW_NUMBER asigna un número distinto por fila.",190,false],
  ["lag-lead-y-marcos-de-ventana","LAG, LEAD y marcos de ventana","LAG y LEAD consultan filas anteriores o siguientes; ROWS/RANGE define el marco para funciones que lo admiten, como SUM o AVG.",200,false],
  ["qualify","QUALIFY","QUALIFY filtra después de calcular funciones de ventana. Permite obtener una fila por grupo sin una subconsulta adicional.",210,false],
  ["array-map-struct-y-variant","ARRAY, MAP, STRUCT y VARIANT","ARRAY contiene una lista, MAP pares clave-valor y STRUCT campos con nombre. VARIANT admite valores semiestructurados de estructura variable, incluido JSON.",220,false],
  ["explode-posexplode-e-inline","EXPLODE, POSEXPLODE e INLINE","EXPLODE convierte elementos de una colección en filas; POSEXPLODE añade posición; INLINE expande un array de structs en columnas y filas.",230,false],
  ["create-table-ctas-alter-y-drop","CREATE TABLE, CTAS, ALTER y DROP","DDL crea o modifica estructuras. CTAS crea una tabla a partir de una consulta; ALTER modifica sus columnas; DROP elimina el objeto.",240,false],
  ["insert-update-y-delete","INSERT, UPDATE y DELETE","DML modifica filas. INSERT agrega, UPDATE cambia valores y DELETE elimina las filas que cumplen la condición. Delta admite estas operaciones transaccionales.",250,false],
  ["views-temporary-views-y-materialized-views","Views, temporary views y materialized views","Una vista guarda una consulta; una temporary view dura lo que su sesión permite. Una materialized view mantiene resultados físicos mediante refresh gestionado.",260,false],
  ["percentiles-cohortes-retencion-y-funnels","Percentiles, cohortes, retención y funnels","Las métricas analíticas describen distribución y comportamiento. Un percentil localiza un punto de la distribución; una cohorte reúne entidades por evento inicial y un funnel mide pasos ordenados.",270,false],
  ["count-distinct-y-duplicados","COUNT DISTINCT y duplicados","DISTINCT elimina combinaciones repetidas y COUNT(DISTINCT) cuenta valores únicos no nulos. Para identificar claves duplicadas, agrupa y filtra por cantidad.",280,false],
  ["join-de-varias-tablas-y-granularidad","JOIN de varias tablas y granularidad","Al unir varias tablas, cada coincidencia puede multiplicar filas. Calcula métricas de línea con las líneas de pedido, no sumando el total del pedido repetido.",290,false],
  ["restricciones-y-claves","Restricciones y claves","Delta aplica restricciones compatibles como NOT NULL y CHECK. Las claves primarias y foráneas informativas de Unity Catalog describen relaciones pero no garantizan su cumplimiento.",300,false],
  ["orden-logico-de-ejecucion","Orden lógico de ejecución","SQL describe el resultado y su orden lógico resuelve FROM/JOIN, WHERE, GROUP BY/HAVING, expresiones y ventanas, QUALIFY, DISTINCT, ORDER BY y LIMIT. El optimizador puede elegir otro plan físico equivalente.",310,false],
]);
group("analisis-de-datos/databricks/delta-lake",[
  ["definicion","Delta Lake","Delta Lake registra cambios de una tabla en un log transaccional y usa archivos de datos columnares. Permite lecturas consistentes y operaciones como MERGE y Time Travel.",10,false],
  ["acid-y-concurrencia-optimista","ACID y concurrencia optimista","Delta valida las transacciones antes de confirmar una nueva versión. Los conflictos concurrentes pueden hacer fallar una operación en lugar de mezclar cambios incompatibles.",20,false],
  ["time-travel-history-y-restore","Time Travel, HISTORY y RESTORE","El historial identifica versiones; Time Travel consulta un snapshot anterior; RESTORE crea una nueva versión con el estado de una anterior.",30,false],
  ["merge-into","MERGE INTO","MERGE combina filas de origen y destino mediante una clave. WHEN MATCHED modifica coincidencias y WHEN NOT MATCHED inserta nuevas filas.",40,false],
  ["schema-enforcement-y-evolution","Schema enforcement y evolution","Enforcement rechaza escrituras que no cumplen el esquema. Evolution permite cambios compatibles explícitos, como añadir una columna nueva en una escritura autorizada.",50,false],
  ["change-data-feed","Change Data Feed","CDF permite leer cambios de filas entre versiones, con metadatos de tipo de cambio y commit. Sirve para propagar cambios incrementales.",60,false],
  ["optimize-y-vacuum","OPTIMIZE y VACUUM","OPTIMIZE reorganiza archivos para eficiencia; VACUUM elimina archivos que ya no se necesitan según la retención.",70,false],
  ["partitioning-liquid-clustering-y-z-order","Partitioning, liquid clustering y Z-ORDER","El particionado físico separa archivos por claves; liquid clustering reorganiza datos según claves flexibles; Z-ORDER aproxima valores de columnas en tablas Delta sin liquid clustering.",80,false],
  ["shallow-clone-y-deep-clone","Shallow clone y deep clone","Un shallow clone referencia archivos existentes; un deep clone copia los datos además de metadatos. Su soporte y comportamiento con Unity Catalog dependen del tipo de tabla.",90,false],
  ["deletion-vectors-column-mapping-y-propiedades","Deletion vectors, column mapping y propiedades","Deletion vectors representan eliminaciones o actualizaciones sin reescribir inmediatamente todos los archivos afectados. Column mapping desacopla nombres lógicos y físicos; table properties configuran características.",100,false],
  ["transacciones-y-constraints-de-delta","Transacciones y constraints de Delta","Las operaciones DML sobre Delta generan commits; una restricción CHECK o NOT NULL inválida impide confirmar una escritura. Las capacidades de transacción de varias tablas dependen del entorno y requisitos.",110,false],
]);
group("analisis-de-datos/databricks/pyspark",[
  ["definicion","PySpark","PySpark es la API Python de Apache Spark. Un DataFrame representa un conjunto distribuido con columnas y un esquema; SparkSession inicia el acceso al motor.",10,false],
  ["rdd-transformations-y-actions","RDD, transformations y actions","Un RDD es una abstracción distribuida de bajo nivel; los DataFrames permiten optimización basada en expresiones. Las transformaciones construyen un plan perezoso y las acciones lo ejecutan.",20,false],
  ["structtype-structfield-y-tipos","StructType, StructField y tipos","Un esquema explícito declara tipos y nulabilidad de las columnas y evita depender de inferencia de datos.",30,false],
  ["lectura-y-escritura","Lectura y escritura","spark.read carga datos con opciones de formato y esquema. write persiste DataFrames con modos como append y overwrite; saveAsTable registra una tabla.",40,false],
  ["select-selectexpr-y-alias","select, selectExpr y alias","select proyecta columnas y expresiones de Spark; selectExpr usa expresiones SQL como texto. alias cambia un nombre sin cambiar el valor.",50,false],
  ["filter-where-isin-y-between","filter, where, isin y between","filter y where mantienen filas que cumplen expresiones booleanas. isin comprueba pertenencia y between comprueba un intervalo inclusivo.",60,false],
  ["withcolumn-rename-y-drop","withColumn, rename y drop","withColumn crea o reemplaza una columna; withColumnRenamed cambia su nombre; drop la elimina del DataFrame resultante.",70,false],
  ["groupby-y-agg","groupBy y agg","groupBy define grupos y agg aplica expresiones de agregación. Las funciones se importan desde pyspark.sql.functions.",80,false],
  ["join-union-y-unionbyname","join, union y unionByName","join une filas por condición; union combina por posición y conserva duplicados; unionByName alinea por nombre de columna.",90,false],
  ["nulos-y-deduplicacion","Nulos y deduplicación","dropna elimina filas con nulos según condiciones; fillna reemplaza valores; replace cambia valores y dropDuplicates quita repeticiones de columnas indicadas.",100,false],
  ["when-otherwise-y-cast","when, otherwise y cast","when construye condiciones; otherwise define el valor alternativo. cast convierte el tipo de una columna.",110,false],
  ["window-partitionby-y-orderby","Window, partitionBy y orderBy","Window define cómo se agrupan y ordenan las filas que usan funciones de ventana. Permite ranking, lag y agregados sin perder detalle.",120,false],
  ["arrays-structs-maps-y-explode","Arrays, structs, maps y explode","PySpark permite acceder a campos anidados y expandir colecciones. explode crea una fila por elemento.",130,false],
  ["udf-y-pandas-udf","UDF y pandas UDF","Una UDF aplica lógica propia; una pandas UDF procesa lotes vectorizados mediante Arrow. Las funciones nativas suelen optimizarse mejor.",140,false],
  ["repartition-y-coalesce","repartition y coalesce","repartition redistribuye filas entre particiones, normalmente con shuffle; coalesce reduce particiones evitando un shuffle completo cuando es posible.",150,false],
  ["spark-sql-pandas-y-arrow","Spark SQL, pandas y Arrow","createOrReplaceTempView expone un DataFrame a SQL de sesión. toPandas recoge los datos en el cliente/driver y Arrow puede optimizar la transferencia.",160,false],
  ["funciones-de-fecha-y-texto","Funciones de fecha y texto","Las expresiones PySpark permiten convertir fechas, extraer componentes y limpiar cadenas de forma distribuida.",170,false],
  ["pandas-udf-vectorizada","Pandas UDF vectorizada","Una pandas UDF recibe Series de pandas y devuelve lotes con tipo declarado. Puede reducir la sobrecarga frente a una UDF fila por fila, aunque las funciones nativas siguen siendo preferibles.",180,false],
]);
group("analisis-de-datos/databricks/ingesta-de-datos",[
  ["definicion","Ingesta de datos","La ingesta incorpora datos de sistemas externos al lakehouse, en batch o de manera incremental. Conserva metadatos de origen para rastrear errores.",10,false],
  ["carga-de-archivos-y-tablas-externas","Carga de archivos y tablas externas","Los archivos se pueden cargar en un volumen y leer mediante SQL o Spark. Una tabla externa registra datos en una ubicación autorizada.",20,false],
  ["copy-into","COPY INTO","COPY INTO carga archivos a una tabla Delta y evita volver a cargar archivos ya procesados por defecto. Es apropiado para ingestas de archivos relativamente sencillas.",30,false],
  ["auto-loader-y-cloudfiles","Auto Loader y cloudFiles","Auto Loader detecta archivos nuevos en almacenamiento de objetos con la fuente cloudFiles. Usa un esquema conocido o una ubicación para inferir y evolucionar el esquema.",40,false],
  ["schema-evolution-y-rescued-data","Schema evolution y rescued data","Auto Loader puede detectar columnas nuevas y conservar datos que no encajan en el esquema en una columna de rescate, según opciones y formato.",50,false],
  ["lakeflow-connect-y-conectores-jdbc","Lakeflow Connect y conectores JDBC","Lakeflow Connect proporciona conectores administrados de fuentes compatibles. JDBC permite extraer datos mediante un driver y una conexión configurados.",60,false],
  ["kafka-y-event-hubs","Kafka y Event Hubs","Kafka es una fuente de eventos particionada; Event Hubs puede exponer un endpoint compatible con Kafka. Spark lee mensajes y conserva offsets en checkpoints.",70,false],
  ["cdc-e-idempotencia","CDC e idempotencia","Change Data Capture identifica inserciones, actualizaciones y eliminaciones en origen. La idempotencia evita efectos duplicados al reprocesar la misma entrada.",80,false],
]);
group("analisis-de-datos/databricks/etl-y-elt",[
  ["definicion","ETL y ELT","ETL transforma antes de cargar el destino final; ELT carga primero y transforma dentro de la plataforma. Databricks admite ambos patrones.",10,false],
  ["extraccion-de-apis-y-bases-de-datos","Extracción de APIs y bases de datos","La extracción recoge datos externos mediante APIs, archivos o conectores. Pagina las respuestas, maneja límites y conserva marcas de origen.",20,false],
  ["limpieza-validacion-y-enriquecimiento","Limpieza, validación y enriquecimiento","Silver corrige tipos, valida reglas y relaciona datos con dimensiones. El enriquecimiento añade atributos de otras fuentes sin perder la granularidad prevista.",30,false],
  ["append-overwrite-y-merge","Append, overwrite y merge","Append añade filas, overwrite reemplaza datos y merge aplica cambios por clave. Elige según el contrato del destino.",40,false],
  ["fact-tables-dimensions-y-star-schema","Fact tables, dimensions y star schema","Una fact table registra eventos o métricas con una granularidad definida; dimensiones describen entidades. Un esquema estrella conecta hechos con dimensiones; uno snowflake normaliza dimensiones relacionadas.",50,false],
  ["scd-type-1-y-type-2","SCD Type 1 y Type 2","SCD1 reemplaza atributos sin historial; SCD2 conserva versiones con vigencias para reconstruir el pasado.",60,false],
  ["watermark-de-ingesta-backfill-y-reprocesamiento","Watermark de ingesta, backfill y reprocesamiento","Una marca de ingesta guarda el último avance confirmado. Un backfill recalcula periodos históricos de forma controlada.",70,false],
]);
group("analisis-de-datos/databricks/structured-streaming",[
  ["definicion","Structured Streaming","Structured Streaming ejecuta consultas incrementales sobre fuentes no acotadas usando DataFrames. Por defecto suele procesar microbatches y mantener progreso recuperable.",10,false],
  ["readstream-y-writestream","readStream y writeStream","readStream define la fuente y writeStream configura destino, modo y trigger. start o toTable inicia la consulta.",20,false],
  ["output-modes-y-triggers","Output modes y triggers","Append emite nuevas filas finales, update emite resultados modificados y complete emite todo el resultado agregado. Los triggers controlan cuándo se procesa.",30,false],
  ["event-time-processing-time-y-ventanas","Event time, processing time y ventanas","Event time es el instante del evento; processing time es cuando se procesa. Las ventanas tumbling no se solapan, sliding pueden solaparse y session agrupa por pausas de actividad.",40,false],
  ["watermarks-y-estado","Watermarks y estado","Un watermark permite limitar el estado asociado a eventos tardíos en operaciones compatibles. Las consultas stateful conservan información entre microbatches; las stateless no necesitan ese estado.",50,false],
  ["checkpoints-y-recuperacion","Checkpoints y recuperación","Un checkpoint conserva offsets, progreso y estado necesarios para reiniciar una consulta compatible. No se comparte entre consultas distintas.",60,false],
  ["foreachbatch-joins-y-deduplicacion","foreachBatch, joins y deduplicación","foreachBatch aplica lógica a cada microbatch; los joins de streaming y la deduplicación requieren gestionar estado y tiempo según el tipo de unión.",70,false],
  ["monitoreo-de-streaming","Monitoreo de streaming","El progreso de una consulta expone filas recibidas, velocidades y tiempos; los jobs/pipelines muestran fallos y métricas de backlog cuando están disponibles.",80,false],
]);
group("analisis-de-datos/databricks/lakeflow-spark-declarative-pipelines",[
  ["definicion","Lakeflow Spark Declarative Pipelines","Lakeflow Spark Declarative Pipelines (antes Delta Live Tables) define datasets y flujos en SQL o Python. El servicio construye las dependencias y ejecuta las actualizaciones.",10,false],
  ["streaming-tables-y-materialized-views","Streaming tables y materialized views","Una streaming table procesa entradas incrementales; una materialized view representa el resultado persistido de una consulta con refresh administrado.",20,false],
  ["api-python-pyspark-pipelines-y-dag","API Python pyspark.pipelines y DAG","El módulo pyspark.pipelines (dp) permite declarar datasets mediante decoradores; las lecturas generan relaciones que forman un DAG de dependencias.",30,false],
  ["expectations-warn-drop-y-fail","Expectations: warn, drop y fail","Las expectations verifican condiciones de calidad. Pueden registrar incumplimientos, descartar filas inválidas o detener la actualización según la política.",40,false],
  ["auto-cdc-y-snapshots","AUTO CDC y snapshots","AUTO CDC aplica cambios ordenados por clave y secuencia; puede mantener SCD1 o SCD2. AUTO CDC FROM SNAPSHOT compara snapshots en la API compatible.",50,false],
  ["actualizacion-incremental-full-refresh-y-event-log","Actualización incremental, full refresh y event log","El pipeline puede actualizar de forma incremental o recomputar según definición y configuración. El event log recoge información de progreso, expectativas y errores.",60,false],
]);
group("analisis-de-datos/databricks/lakeflow-jobs",[
  ["definicion","Lakeflow Jobs","Lakeflow Jobs (antes Workflows) orquesta tareas y sus dependencias. Una ejecución puede contener notebooks, SQL, pipelines y otros tipos de tarea.",10,false],
  ["dependencias-y-ejecucion-paralela","Dependencias y ejecución paralela","Una tarea puede depender de otras. Las tareas independientes pueden ejecutarse en paralelo si existen recursos.",20,false],
  ["schedules-y-triggers","Schedules y triggers","Un schedule ejecuta un job en horarios; otros triggers pueden reaccionar a eventos admitidos, como llegada de archivos.",30,false],
  ["job-parameters-y-task-values","Job parameters y task values","Los parámetros configuran ejecuciones; los task values transmiten valores pequeños entre tareas. Las referencias dinámicas recuperan estos valores en la configuración.",40,false],
  ["retries-timeouts-y-repair-runs","Retries, timeouts y repair runs","Retries reintenta fallos; timeout limita duración; repair run permite reparar ejecuciones elegibles sin repetir necesariamente las tareas exitosas.",50,false],
  ["condiciones-for-each-y-compute-de-jobs","Condiciones, For each y compute de jobs","Las tareas If/else y For each expresan control de flujo; job compute o serverless ejecutan las tareas según su compatibilidad.",60,false],
  ["run-history-logs-notificaciones-e-integracion","Run history, logs, notificaciones e integración","El historial muestra tiempos, resultados y errores; las notificaciones alertan a responsables. Jobs puede iniciarse desde API o un orquestador externo.",70,false],
]);
group("analisis-de-datos/databricks/rendimiento-y-optimizacion",[
  ["definicion","Rendimiento y optimización","Optimizar consiste en reducir trabajo, lectura de datos y costos sin cambiar la semántica del resultado. Mide un escenario representativo antes y después.",10,false],
  ["catalyst-aqe-y-photon","Catalyst, AQE y Photon","Catalyst optimiza planes Spark SQL; Adaptive Query Execution ajusta decisiones usando estadísticas de ejecución. Photon es un motor nativo que acelera operaciones compatibles.",20,false],
  ["partitions-shuffle-y-data-skew","Partitions, shuffle y data skew","Una partición es una unidad de datos procesada por tareas. Shuffle redistribuye datos y skew aparece cuando pocas claves concentran demasiadas filas.",30,false],
  ["broadcast-sort-merge-y-shuffle-hash-joins","Broadcast, sort-merge y shuffle hash joins","Broadcast replica un lado pequeño a los executors; sort-merge ordena y combina claves; shuffle hash construye tablas hash por partición. El optimizador elige según estadísticas y condiciones.",40,false],
  ["cache-persist-y-spilling","Cache, persist y spilling","Cache y persist pueden reutilizar resultados; spilling escribe datos temporales cuando la memoria no alcanza. Cache no es persistencia de negocio.",50,false],
  ["small-files-data-skipping-y-predictive-optimization","Small files, data skipping y predictive optimization","Muchos archivos pequeños elevan overhead. Data skipping evita archivos mediante estadísticas; predictive optimization automatiza mantenimiento en tablas managed elegibles.",60,false],
  ["autoscaling-sizing-y-auto-termination","Autoscaling, sizing y auto-termination","Autoscaling ajusta recursos; sizing elige capacidad según carga; auto-termination detiene compute clásico inactivo cuando se configura.",70,false],
  ["query-profile-spark-ui-y-metricas","Query Profile, Spark UI y métricas","Query Profile muestra operadores y tiempos SQL; Spark UI ofrece stages, tasks, shuffle y otros indicadores donde esté disponible.",80,false],
]);
group("analisis-de-datos/databricks/databricks-ai-bi",[
  ["definicion","Databricks AI/BI","AI/BI reúne consultas, dashboards y experiencias de análisis asistido. Databricks SQL ejecuta las consultas sobre datos gobernados.",10,false],
  ["sql-warehouses-y-sql-editor","SQL Warehouses y SQL Editor","Un warehouse ejecuta SQL con recursos dedicados a análisis. SQL Editor permite escribir, guardar y visualizar consultas.",20,false],
  ["dashboards-datasets-y-filtros","Dashboards, datasets y filtros","Un dashboard contiene datasets, visualizaciones y filtros que cambian las filas o métricas mostradas.",30,false],
  ["metric-views-y-kpis","Metric views y KPIs","Las metric views definen dimensiones y medidas reutilizables de manera gobernada. Un KPI mide un objetivo de negocio con reglas explícitas.",40,false],
  ["sql-alerts","SQL Alerts","Una alerta ejecuta una evaluación programada y notifica si cumple una condición.",50,false],
  ["genie-y-validacion-de-preguntas","Genie y validación de preguntas","Genie permite consultar datos mediante lenguaje natural usando activos e instrucciones del espacio. Las respuestas deben validarse contra las definiciones de negocio y SQL.",60,false],
  ["publicacion-programacion-y-permisos","Publicación, programación y permisos","Los dashboards pueden compartirse, publicarse y actualizarse según permisos y configuración. La identidad de ejecución determina el acceso a los datos.",70,false],
  ["power-bi-tableau-excel-y-conectividad","Power BI, Tableau, Excel y conectividad","Herramientas BI y clientes SQL se conectan mediante conectores nativos, JDBC, ODBC o Databricks SQL Connector for Python.",80,false],
]);
group("analisis-de-datos/databricks/administracion-de-databricks",[
  ["definicion","Administración de Databricks","La administración configura cuentas, workspaces, identidades y recursos. Los permisos de cuenta y workspace tienen alcances distintos.",10,false],
  ["workspace-y-entornos","Workspace y entornos","Un workspace organiza colaboración y recursos de trabajo. Separar desarrollo, pruebas y producción ayuda a aislar cambios y permisos.",20,false],
  ["identity-federation-scim-y-sso","Identity federation, SCIM y SSO","Identity federation centraliza identidades de cuenta; SCIM automatiza aprovisionamiento; SSO delega el inicio de sesión al proveedor de identidad.",30,false],
  ["compute-policies-instance-pools-y-access-modes","Compute policies, instance pools y access modes","Las policies limitan configuraciones; los pools reutilizan instancias en compute clásico compatible. Access modes determinan aislamiento y capacidades de acceso.",40,false],
  ["cuotas-limites-y-runtime","Cuotas, límites y Runtime","Los recursos tienen límites de cuenta, workspace, API o cloud. Una versión LTS facilita estabilidad, aunque las funciones recientes pueden exigir otra versión.",50,false],
  ["migracion-de-hive-metastore-a-unity-catalog","Migración de Hive Metastore a Unity Catalog","Migrar implica registrar o copiar tablas, ajustar rutas y permisos, y actualizar dependencias. No es solo cambiar el nombre de una tabla.",60,false],
]);
group("analisis-de-datos/databricks/seguridad-y-cumplimiento",[
  ["definicion","Seguridad y cumplimiento","La seguridad protege identidad, datos, red y ejecución. Aplica mínimo privilegio y controles acordes al modelo de responsabilidad compartida.",10,false],
  ["oauth-pat-y-service-principals","OAuth, PAT y service principals","OAuth permite obtener tokens de acceso; PAT es un token personal cuando está habilitado. Las identidades de servicio soportan automatización con métodos autorizados.",20,false],
  ["rbac-abac-y-governed-tags","RBAC, ABAC y governed tags","RBAC concede permisos a identidades o roles; ABAC aplica políticas según atributos, como etiquetas gobernadas.",30,false],
  ["vpc-vnet-privatelink-y-firewalls","VPC, VNet, PrivateLink y firewalls","Los controles de red restringen conexiones entre clientes, compute, almacenamiento y servicios. AWS usa VPC y PrivateLink; Azure usa VNet y Private Link; GCP ofrece mecanismos propios.",40,false],
  ["cifrado-y-customer-managed-keys","Cifrado y customer-managed keys","El cifrado en tránsito protege conexiones; el cifrado en reposo protege datos almacenados. CMK permite usar claves administradas por el cliente en recursos compatibles.",50,false],
  ["pii-clasificacion-privacidad-y-auditoria","PII, clasificación, privacidad y auditoría","PII identifica datos personales; clasificación, minimización, masking y auditoría ayudan a protegerlos. Las obligaciones de retención y eliminación dependen de política y normativa.",60,false],
  ["disaster-recovery-rpo-y-rto","Disaster Recovery, RPO y RTO","RPO define pérdida de datos tolerable; RTO define tiempo objetivo de restauración. La recuperación incluye datos, metadatos, código, permisos y compute.",70,false],
]);
group("analisis-de-datos/databricks/lakehouse-federation",[
  ["definicion","Lakehouse Federation","Lakehouse Federation permite consultar fuentes externas gobernadas sin copiar necesariamente sus datos. Puede federar consultas a bases o acceder a catálogos externos según conector.",10,false],
  ["connections-y-foreign-catalogs","Connections y foreign catalogs","CREATE CONNECTION registra una conexión; CREATE FOREIGN CATALOG expone un catálogo externo gobernado. Opciones y permisos dependen del tipo de fuente.",20,false],
  ["pushdown-latencia-y-transferencia","Pushdown, latencia y transferencia","Pushdown delega operaciones compatibles al origen. Otras operaciones pueden ejecutarse en Databricks y transferir más filas.",30,false],
  ["catalog-federation-hive-metastore-y-aws-glue","Catalog federation: Hive Metastore y AWS Glue","Catalog federation permite integrar metadatos externos compatibles para acceder a sus tablas, con reglas de gobierno y soporte según origen.",40,false],
]);
group("analisis-de-datos/databricks/apache-iceberg-e-interoperabilidad",[
  ["definicion","Apache Iceberg e interoperabilidad","Iceberg, Delta e Hudi son formatos de tabla abiertos con mecanismos distintos para gestionar metadatos y cambios. El soporte de lectura/escritura depende del motor.",10,false],
  ["snapshots-manifests-y-evolucion-de-iceberg","Snapshots, manifests y evolución de Iceberg","Iceberg usa snapshots y manifests para describir archivos y estados de la tabla. Schema evolution y partition evolution permiten cambios compatibles sin reinterpretar archivos anteriores de forma incorrecta.",20,false],
  ["managed-iceberg-foreign-iceberg-y-rest-catalog","Managed Iceberg, foreign Iceberg y REST Catalog","Unity Catalog admite modalidades Iceberg administradas y extranjeras según disponibilidad. Iceberg REST Catalog permite a motores compatibles descubrir y acceder a tablas mediante una API estándar.",30,false],
  ["delta-uniform","Delta UniForm","UniForm genera metadatos de interoperabilidad para que lectores Iceberg compatibles puedan acceder a datos de determinadas tablas Delta.",40,false],
  ["convert-to-delta","CONVERT TO DELTA","CONVERT TO DELTA registra archivos o tablas de formatos compatibles como Delta sin necesitar una reescritura completa en casos admitidos.",50,false],
]);
group("analisis-de-datos/databricks/lakebase",[
  ["definicion","Lakebase","Lakebase ofrece PostgreSQL administrado para cargas operacionales OLTP integradas en Databricks. El lakehouse se orienta principalmente a análisis OLAP.",10,false],
  ["proyectos-branches-y-compute","Proyectos, branches y compute","Lakebase proporciona entornos PostgreSQL administrados; sus modalidades compatibles permiten branches para aislar cambios y compute con escalado.",20,false],
  ["conectividad-postgresql-y-autenticacion","Conectividad PostgreSQL y autenticación","Lakebase admite clientes PostgreSQL compatibles y autenticación según configuración. El endpoint PostgreSQL es diferente del HTTP path de un SQL Warehouse.",30,false],
  ["synced-tables-y-aplicaciones","Synced tables y aplicaciones","Las synced tables acercan datos analíticos a PostgreSQL para servir aplicaciones en escenarios compatibles. Evalúa dirección, frecuencia y restricciones de sincronización.",40,false],
]);
group("analisis-de-datos/databricks/calidad-y-observabilidad-de-datos",[
  ["definicion","Calidad y observabilidad de datos","La calidad verifica si los datos cumplen reglas de negocio. La observabilidad ayuda a detectar cambios, fallos y retrasos en los productos de datos.",10,false],
  ["completitud-unicidad-validez-y-consistencia","Completitud, unicidad, validez y consistencia","Completitud mide campos presentes, unicidad claves no repetidas, validez reglas de dominio y consistencia relaciones entre datos.",20,false],
  ["constraints-y-quarantine-tables","Constraints y quarantine tables","Las restricciones de tabla rechazan ciertas escrituras inválidas; una cuarentena conserva registros para investigación. Expectations permiten controlar calidad en pipelines.",30,false],
  ["freshness-profiling-y-drift","Freshness, profiling y drift","Freshness mide antigüedad de datos; profiling resume distribución, nulos y otras métricas. Drift indica cambio en distribuciones respecto a una referencia.",40,false],
  ["data-contracts-sla-y-slo","Data contracts, SLA y SLO","Un contrato de datos fija esquema, semántica, calidad y responsabilidades; SLA/SLO definen compromisos u objetivos medibles de servicio.",50,false],
]);
group("analisis-de-datos/databricks/system-tables-y-finops",[
  ["definicion","System Tables y FinOps","Las system tables exponen telemetría de uso, auditoría y recursos según cuenta y región. FinOps usa esa información para controlar y atribuir costos.",10,false],
  ["billing-usage-y-list-prices","Billing usage y list prices","system.billing.usage contiene consumo facturable; system.billing.list_prices registra precios de lista con vigencia y SKU. Una DBU mide consumo de plataforma según producto.",20,false],
  ["auditoria-query-history-y-lineage","Auditoría, query history y lineage","Las tablas de auditoría, historial de consultas y linaje permiten investigar acciones, consultas y dependencias registradas.",30,false],
  ["historial-de-compute-y-lakeflow-jobs","Historial de compute y Lakeflow Jobs","Los esquemas de sistema disponibles contienen metadatos o timelines de compute y jobs para analizar ejecuciones, estados y uso.",40,false],
  ["budgets-tags-chargeback-y-showback","Budgets, tags, chargeback y showback","Presupuestos y etiquetas ayudan a asignar consumo por equipo o proyecto. Showback informa costo; chargeback lo imputa internamente.",50,false],
]);
group("analisis-de-datos/databricks/sql-avanzado",[
  ["definicion","SQL avanzado","Databricks SQL incorpora extensiones para transformar datos, parametrizar consultas y ejecutar lógica procedural. Comprueba la disponibilidad por Runtime y warehouse.",10,false],
  ["sql-scripting-variables-y-control-de-flujo","SQL scripting, variables y control de flujo","SQL scripting agrupa sentencias en bloques y permite variables, condiciones y bucles. Sirve para lógica secuencial sin salir de SQL.",20,false],
  ["create-procedure-call-y-condition-handlers","CREATE PROCEDURE, CALL y condition handlers","Los procedimientos encapsulan lógica SQL invocable con CALL; los condition handlers gestionan excepciones dentro de bloques compatibles.",30,false],
  ["udf-y-udtf-sql","UDF y UDTF SQL","Una UDF escalar devuelve un valor; una UDTF devuelve un conjunto de filas. Pueden registrar reglas reutilizables con permisos.",40,false],
  ["parameter-markers-e-identifier","Parameter markers e IDENTIFIER","Los parameter markers enlazan valores; IDENTIFIER convierte una expresión permitida en un identificador SQL, por ejemplo el nombre de una tabla.",50,false],
  ["pivot-y-unpivot","PIVOT y UNPIVOT","PIVOT transforma valores de una dimensión en columnas con una agregación. UNPIVOT convierte columnas seleccionadas en filas.",60,false],
  ["higher-order-functions-y-lambdas","Higher-order functions y lambdas","Las funciones de orden superior aplican una expresión lambda a elementos de colecciones, como transform y filter. Evitan explotar filas cuando no es necesario.",70,false],
  ["metadatos-show-describe-y-information-schema","Metadatos: SHOW, DESCRIBE y INFORMATION_SCHEMA","SHOW enumera objetos; DESCRIBE expone estructura y detalles; information schema permite consultar metadatos con SQL.",80,false],
]);
group("analisis-de-datos/databricks/analisis-especializado",[
  ["definicion","Análisis especializado","Databricks admite análisis estadístico, geoespacial, temporal y de datos no estructurados con funciones y servicios especializados. Selecciona el tipo y motor adecuados.",10,false],
  ["geoespacial-geometry-geography-st-y-h3","Geoespacial: GEOMETRY, GEOGRAPHY, ST y H3","GEOMETRY modela coordenadas planas según referencia espacial; GEOGRAPHY representa coordenadas geográficas en entornos compatibles. H3 indexa el espacio en celdas jerárquicas.",20,false],
  ["series-temporales-y-resampling","Series temporales y resampling","El análisis temporal agrupa por intervalos y calcula comparaciones; resampling ajusta la frecuencia de observaciones. Para fechas faltantes puede necesitarse un calendario.",30,false],
  ["estadistica-y-percentiles","Estadística y percentiles","Correlación mide asociación lineal, desviación estándar dispersión y percentiles posición en una distribución. La correlación no prueba causalidad.",40,false],
  ["cohortes-retencion-y-funnels","Cohortes, retención y funnels","Las cohortes agrupan entidades por evento inicial; retención mide regreso a un periodo posterior; un funnel mide progresión por pasos definidos.",50,false],
  ["datos-no-estructurados-y-ai-functions","Datos no estructurados y AI Functions","Documentos, imágenes y audio pueden almacenarse en volumes y procesarse con modelos o AI Functions compatibles. Conserva referencias al original y resultados derivados.",60,false],
  ["tiempo-real-y-baja-latencia","Tiempo real y baja latencia","El procesamiento de baja latencia reduce el tiempo entre evento y resultado. Las capacidades real-time, endpoints y compute de servicio tienen requisitos específicos.",70,false],
  ["retencion-por-cohorte","Retención por cohorte","La retención mide cuántas entidades de una población inicial regresan en un periodo posterior. Cuenta clientes distintos, no pedidos.",80,false],
  ["funnel-de-conversion","Funnel de conversión","Un funnel calcula la progresión de entidades entre etapas definidas. Si el orden temporal es importante, comprueba que cada etapa ocurra después de la anterior.",90,false],
]);
group("analisis-de-datos/databricks/devops-y-dataops",[
  ["definicion","DevOps y DataOps","DevOps y DataOps gestionan cambios reproducibles de código, infraestructura y datos. Incluyen versionado, pruebas, despliegue y operación.",10,false],
  ["git-y-ci-cd","Git y CI/CD","Git registra cambios; CI valida código con pruebas; CD despliega versiones aprobadas a entornos. GitHub, GitLab y Azure DevOps pueden ejecutar estos flujos.",20,false],
  ["declarative-automation-bundles","Declarative Automation Bundles","Los bundles (antes Asset Bundles) definen recursos Databricks y código con configuración YAML versionada. Permiten validar, desplegar y ejecutar por target.",30,false],
  ["variables-targets-y-configuracion-yaml","Variables, targets y configuración YAML","Los targets permiten variar configuración por entorno; variables parametrizan valores como catálogo y tamaño. YAML representa recursos y dependencias declarativas.",40,false],
  ["terraform-e-infraestructura-como-codigo","Terraform e infraestructura como código","Terraform declara recursos y conserva estado para reconciliar infraestructura. Se usa para configurar recursos cloud y Databricks con providers compatibles.",50,false],
  ["testing-unit-integration-y-data-quality","Testing: unit, integration y data quality","Las pruebas unitarias verifican reglas aisladas, las de integración conectan componentes y las de calidad verifican datos resultantes.",60,false],
  ["autenticacion-de-automatizacion-y-sdk","Autenticación de automatización y SDK","CLI, SDK y REST automatizan operaciones; OAuth M2M con service principals es una opción para procesos no interactivos.",70,false],
  ["logging-auditoria-y-observabilidad-de-despliegues","Logging, auditoría y observabilidad de despliegues","Los logs registran eventos operativos; la auditoría registra acciones de seguridad; la observabilidad relaciona ejecuciones, datos y métricas.",80,false],
]);
group("analisis-de-datos/databricks/machine-learning-y-mlflow",[
  ["definicion","Machine Learning y MLflow","Databricks integra entrenamiento, seguimiento de experimentos, registro y despliegue de modelos. MLflow permite registrar información del ciclo de vida del modelo.",10,false],
  ["entrenamiento-evaluacion-e-inferencia","Entrenamiento, evaluación e inferencia","Entrenar ajusta parámetros; evaluar estima calidad con datos reservados; inferir genera predicciones sobre entradas nuevas. scikit-learn, XGBoost y Spark MLlib cubren distintos escenarios.",20,false],
  ["mlflow-experiments-runs-y-artifacts","MLflow experiments, runs y artifacts","Un experiment reúne runs. Cada run puede guardar parámetros, métricas y artefactos, además de referencias al modelo.",30,false],
  ["model-registry-versiones-y-aliases","Model Registry, versiones y aliases","El registro identifica modelos y sus versiones; los aliases permiten referenciar versiones por una etiqueta reutilizable, por ejemplo champion.",40,false],
  ["feature-engineering-y-feature-store","Feature engineering y Feature Store","Las feature tables contienen variables reutilizables con claves y, cuando aplica, timestamps para entrenamiento e inferencia.",50,false],
  ["automl-y-seleccion-de-modelos","AutoML y selección de modelos","AutoML automatiza pruebas de candidatos y genera resultados de experimentación según configuración y disponibilidad. No sustituye la elección correcta de variable objetivo y evaluación.",60,false],
  ["model-serving-y-endpoints","Model Serving y endpoints","Model Serving ofrece endpoints administrados para inferencia. Los clientes envían entradas según la firma y reciben predicciones.",70,false],
  ["mlops-data-drift-y-model-drift","MLOps, data drift y model drift","MLOps organiza despliegue, monitoreo y reentrenamiento. Data drift detecta cambios de entradas y model drift cambios en comportamiento o rendimiento del modelo.",80,false],
]);
group("analisis-de-datos/databricks/inteligencia-artificial-generativa",[
  ["definicion","Inteligencia artificial generativa","La IA generativa produce respuestas o contenido mediante modelos. Databricks integra APIs, búsqueda, despliegue, evaluación y gobernanza para aplicaciones de IA.",10,false],
  ["llms-prompting-e-inferencia","LLMs, prompting e inferencia","Un LLM genera texto condicionado por un prompt. Los parámetros de inferencia afectan comportamiento, longitud y costos.",20,false],
  ["foundation-model-apis-y-ai-functions","Foundation Model APIs y AI Functions","Foundation Model APIs permiten consumir modelos compatibles mediante endpoints; las AI Functions incorporan inferencia y transformaciones de IA en SQL según disponibilidad.",30,false],
  ["embeddings-y-ai-search","Embeddings y AI Search","Un embedding representa contenido como vector numérico. AI Search (búsqueda vectorial) indexa datos y recupera elementos similares con métricas y filtros compatibles.",40,false],
  ["rag","RAG","Retrieval-Augmented Generation recupera evidencia externa y la incorpora al contexto de generación. Se usa para responder con información específica del dominio.",50,false],
  ["agentes-y-tool-calling","Agentes y tool calling","Un agente puede invocar herramientas autorizadas para obtener datos o ejecutar acciones, bajo reglas de control. Tool calling estructura las solicitudes a funciones externas.",60,false],
  ["evaluacion-costos-y-unity-gateway","Evaluación, costos y Unity Gateway","Evalúa exactitud, seguridad, relevancia, latencia y costo; Unity Gateway (antes Unity AI Gateway) ayuda a aplicar controles y observabilidad según endpoints y configuración.",70,false],
  ["databricks-apps","Databricks Apps","Databricks Apps permite desplegar aplicaciones que usan recursos y datos autorizados de la plataforma. La identidad de la aplicación y del usuario determinan permisos según configuración.",80,false],
]);
group("analisis-de-datos/databricks/integraciones-externas",[
  ["definicion","Integraciones externas","Databricks se conecta con herramientas de extracción, transformación, BI, orquestación y desarrollo. Selecciona conectores por responsabilidad, autenticación y soporte.",10,false],
  ["dbt","dbt","dbt transforma datos con modelos SQL, dependencias y pruebas. El adaptador de Databricks ejecuta modelos sobre compute compatible.",20,false],
  ["airflow-y-azure-data-factory","Airflow y Azure Data Factory","Airflow y ADF orquestan procesos externos y pueden iniciar jobs o notebooks Databricks. Lakeflow Jobs también puede gestionar dependencias internas.",30,false],
  ["fivetran-airbyte-y-kafka","Fivetran, Airbyte y Kafka","Fivetran y Airbyte aportan conectores de ingesta; Kafka transporta eventos. Evalúa capacidades de CDC, latencia, costo y recuperación.",40,false],
  ["clientes-bi-y-sql-connector-for-python","Clientes BI y SQL Connector for Python","Power BI, Tableau y Looker pueden usar conectores compatibles; SQL Connector for Python ejecuta consultas en un warehouse. JDBC/ODBC ofrecen interfaces estándar para otros clientes.",50,false],
  ["ci-cd-externo-y-terraform","CI/CD externo y Terraform","GitHub Actions, Azure DevOps y Jenkins pueden ejecutar validaciones, bundles y Terraform. Las credenciales deben gestionarse mediante identidades y secretos autorizados.",60,false],
  ["migraciones-de-snowflake-redshift-teradata-y-hadoop","Migraciones de Snowflake, Redshift, Teradata y Hadoop","Migrar implica inventario de fuentes, conversión de SQL, movimiento de datos y validación de semántica, costos y permisos.",70,false],
]);
group("analisis-de-datos/databricks/arquitectura-empresarial",[
  ["definicion","Arquitectura empresarial","La arquitectura empresarial define cómo se organizan datos, servicios, equipos y controles para cumplir requisitos a escala. Incluye diseño lógico y operativo.",10,false],
  ["star-schema-snowflake-schema-y-data-vault","Star schema, Snowflake schema y Data Vault","Star schema organiza hechos y dimensiones; snowflake schema normaliza dimensiones relacionadas; Data Vault separa claves de negocio, relaciones e históricos en hubs, links y satellites.",20,false],
  ["data-mesh-data-fabric-y-data-products","Data Mesh, Data Fabric y data products","Data Mesh enfatiza responsabilidad por dominio y productos de datos; Data Fabric busca integrar acceso, metadatos y automatización a través de sistemas.",30,false],
  ["data-ownership-y-stewardship","Data ownership y stewardship","Ownership asigna responsabilidad por decisiones y acceso; stewardship mantiene definiciones, calidad y políticas. Las responsabilidades pueden distribuirse por dominio.",40,false],
  ["escalabilidad-disponibilidad-y-resiliencia","Escalabilidad, disponibilidad y resiliencia","Escalabilidad mantiene servicio al crecer la carga; disponibilidad mide acceso; resiliencia permite recuperarse de fallos. Diseña mecanismos de recuperación y pruebas.",50,false],
  ["lakebridge-y-modernizacion","Lakebridge y modernización","Lakebridge ofrece herramientas para evaluar y asistir migraciones hacia Databricks. La conversión automatizada necesita revisión, pruebas y planificación del corte.",60,false],
  ["well-architected-lakehouse","Well-Architected Lakehouse","El enfoque Well-Architected revisa decisiones de seguridad, operación, confiabilidad, rendimiento, costos y otros aspectos de arquitectura.",70,false],
]);
group("analisis-de-datos/dbt/fundamentos-de-dbt",[
  ["definicion","Fundamentos de dbt","dbt transforma datos ya disponibles en una plataforma de datos y organiza el SQL como un proyecto con dependencias y validaciones.",10,false],
  ["etl-y-elt","ETL y ELT","ETL transforma antes de cargar; ELT carga primero y transforma dentro de la plataforma. dbt suele ocupar la T de ELT.",20,false],
  ["core-plataforma-y-fusion","Core, plataforma y Fusion","Core ofrece CLI autogestionada; la plataforma dbt ofrece servicios administrados y colaboración; Fusion es otro motor de ejecución/compilación de dbt.",30,false],
  ["adaptadores-y-warehouse","Adaptadores y warehouse","Un adaptador traduce operaciones de dbt al motor de datos, como PostgreSQL, Snowflake, BigQuery, Redshift, Databricks o DuckDB.",40,false],
]);
group("analisis-de-datos/dbt/instalacion-y-proyecto",[
  ["definicion","Instalación y proyecto","Un proyecto contiene modelos, configuraciones y otros recursos que la CLI descubre y procesa.",10,false],
  ["entorno-virtual","Entorno virtual","Aísla dependencias Python para que dos proyectos no tengan que compartir versiones.",20,false],
  ["dbt-init","dbt init","Genera la estructura inicial de un proyecto y puede guiar la configuración de conexión.",30,false],
  ["dbt-project-yml","dbt_project.yml","Declara el nombre, perfil, rutas y configuración por defecto de los recursos.",40,false],
  ["profiles-yml-y-targets","profiles.yml y targets","El perfil describe conexiones; target selecciona una salida como dev o prod.",50,false],
  ["directorios-y-extensiones","Directorios y extensiones","Los directorios separan modelos SQL/Python, seeds CSV, macros SQL/Jinja, tests, snapshots, analyses y propiedades YAML.",60,false],
]);
group("analisis-de-datos/dbt/sources-y-seeds",[
  ["definicion","Sources y seeds","Las fuentes declaran relaciones cargadas externamente; los seeds cargan archivos CSV pequeños versionados.",10,false],
  ["source","source()","Devuelve una referencia a una tabla declarada como source y registra una dependencia.",20,false],
  ["identifier-y-esquema","Identifier y esquema","identifier permite usar un nombre lógico diferente al nombre físico de la tabla.",30,false],
  ["seed-y-tipos-de-columna","Seed y tipos de columna","Los seeds sirven para catálogos estáticos pequeños, no para ingestión masiva o datos sensibles.",40,false],
  ["usar-un-seed","Usar un seed","Un seed se referencia igual que un modelo mediante ref().",50,false],
]);
group("analisis-de-datos/dbt/modelos-sql-y-dependencias",[
  ["definicion","Modelos SQL y dependencias","Un modelo SQL es un SELECT guardado en models; dbt genera las operaciones necesarias para construir su relación.",10,false],
  ["ref","ref()","Resuelve el nombre físico de un recurso y registra su dependencia en el DAG.",20,false],
  ["dag-upstream-y-downstream","DAG, upstream y downstream","El grafo dirigido acíclico representa qué recursos dependen de otros y permite ejecutarlos en orden.",30,false],
  ["staging","Staging","Estandariza entradas con nombres, tipos y limpieza básica, normalmente cerca de la fuente.",40,false],
  ["intermediate","Intermediate","Encapsula una transformación intermedia que simplifica modelos finales.",50,false],
  ["marts","Marts","Contienen datos preparados para análisis, métricas y consumidores de negocio.",60,false],
  ["analyses","Analyses","Archivos SQL/Jinja en analyses se compilan pero no se materializan como modelos.",70,false],
]);
group("analisis-de-datos/dbt/materializaciones",[
  ["definicion","Materializaciones","La materialización determina cómo dbt representa el resultado de un modelo en el motor.",10,false],
  ["view","view","Guarda la definición SQL y normalmente calcula resultados al consultar la vista.",20,false],
  ["table","table","Materializa físicamente el resultado y lo reconstruye en ejecuciones normales.",30,false],
  ["ephemeral","ephemeral","Inserta el SQL del modelo como CTE en los modelos consumidores, sin crear una relación propia.",40,false],
  ["incremental","incremental","Persiste resultados y procesa un subconjunto de filas en ejecuciones posteriores cuando se configura el filtro.",50,false],
  ["materialized-view","materialized_view","Representa una vista materializada del motor, con refresco y configuración dependientes del adaptador.",60,false],
  ["python-models","Python models","Permiten implementar transformaciones en Python usando la interfaz dbt y el motor compatible.",70,false],
]);
group("analisis-de-datos/dbt/configuracion-de-recursos",[
  ["definicion","Configuración de recursos","Las configuraciones controlan ejecución y representación; las propiedades describen el recurso, columnas, tests y metadatos.",10,false],
  ["config-y-precedencia","config() y precedencia","Un config del modelo SQL tiene prioridad sobre configuración de proyecto y propiedades del mismo recurso en el caso habitual.",20,false],
  ["propiedades-yaml","Propiedades YAML","Se añaden bajo models y columns para declarar descripciones, tests y configuraciones del recurso.",30,false],
  ["schemas-database-y-alias","Schemas, database y alias","schema y database determinan ubicación física; alias cambia el identificador de la relación.",40,false],
  ["nombres-personalizados","Nombres personalizados","generate_schema_name, generate_alias_name y generate_database_name son macros que controlan la resolución de nombres físicos.",50,false],
  ["enabled-y-tags","enabled y tags","enabled excluye un recurso del grafo activo; tags permiten clasificar y seleccionar.",60,false],
  ["versiones-de-proyecto","Versiones de proyecto","require-dbt-version limita las versiones de Core permitidas por el proyecto.",70,false],
]);
group("analisis-de-datos/dbt/comandos-de-trabajo",[
  ["definicion","Comandos de trabajo","La CLI ejecuta acciones sobre los recursos del proyecto, desde compilación hasta construcción y validación.",10,false],
  ["dbt-debug","dbt debug","Valida archivos de configuración y conexión.",20,false],
  ["dbt-run","dbt run","Construye solo modelos seleccionados.",30,false],
  ["dbt-build","dbt build","Ejecuta los recursos construibles y tests seleccionados según dependencias.",40,false],
  ["dbt-test","dbt test","Ejecuta data tests y unit tests seleccionados.",50,false],
  ["dbt-seed-y-snapshot","dbt seed y snapshot","seed carga CSV; snapshot registra versiones de datos cambiantes.",60,false],
  ["dbt-compile","dbt compile","Renderiza Jinja y produce SQL compilado.",70,false],
  ["dbt-parse","dbt parse","Analiza recursos y dependencias sin construir modelos.",80,false],
  ["dbt-ls","dbt ls","Lista recursos que coinciden con un selector.",90,false],
  ["dbt-show","dbt show","Ejecuta una consulta de vista previa sin materializar el modelo seleccionado.",100,false],
  ["dbt-clean-y-deps","dbt clean y deps","clean elimina rutas configuradas en clean-targets; deps instala paquetes declarados.",110,false],
]);
group("analisis-de-datos/dbt/jinja-basico",[
  ["definicion","Jinja básico","Jinja genera texto SQL antes de que el motor ejecute la consulta.",10,false],
  ["expresiones-y-comentarios","Expresiones y comentarios","Las expresiones {{ }} insertan texto; {% %} ejecuta instrucciones; {# #} comenta en Jinja.",20,false],
  ["set-y-tipos","set y tipos","set asigna valores Jinja, incluidas listas, diccionarios y tuplas.",30,false],
  ["if-elif-y-else","if, elif y else","Generan SQL condicional según valores conocidos por Jinja.",40,false],
  ["for-loop-y-filtros","for, loop y filtros","Un bucle genera fragmentos repetidos; loop.last evita una coma final.",50,false],
  ["filtros-jinja","Filtros Jinja","Filtros como join, default, length, map y selectattr transforman valores de plantilla.",60,false],
  ["namespace-y-do","namespace y do","namespace conserva estado de plantilla a través de un bucle; do ejecuta una expresión sin imprimirla.",70,false],
  ["var-y-vars","var() y --vars","var lee variables de proyecto o CLI, con un valor por defecto opcional.",80,false],
  ["env-var","env_var()","Lee variables del sistema para credenciales o parámetros de entorno.",90,false],
]);
group("analisis-de-datos/dbt/macros-y-contexto",[
  ["definicion","Macros y contexto","Una macro encapsula Jinja y SQL reutilizable dentro del proyecto.",10,false],
  ["argumentos-y-return","Argumentos y return()","Los argumentos parametrizan la macro; return conserva el tipo de un valor Jinja.",20,false],
  ["invocar-macros","Invocar macros","Se invocan desde expresiones Jinja o como operaciones de CLI según su propósito.",30,false],
  ["this-y-target","this y target","this identifica la relación del modelo actual; target describe la conexión activa.",40,false],
  ["model-graph-y-flags","model, graph y flags","model y graph exponen metadatos del nodo y del proyecto; flags contiene opciones de ejecución.",50,false],
  ["execute-parse-y-compilacion","execute, parse y compilación","execute distingue la fase inicial de análisis de la fase de compilación/ejecución de nodos.",60,false],
  ["run-query","run_query()","Ejecuta SQL contra la conexión y devuelve una tabla agate para consultas con resultado.",70,false],
  ["statement-blocks","Statement blocks","Permiten ejecutar SQL con un nombre y recuperar resultados con load_result.",80,false],
  ["adapter-y-relation","adapter y Relation","El objeto adapter permite consultar metadatos y trabajar con relaciones de forma compatible con la plataforma.",90,false],
  ["dispatch","dispatch()","Selecciona una implementación de macro por adaptador, con fallback default.",100,false],
  ["serializacion-json-y-yaml","Serialización JSON y YAML","fromjson/fromyaml convierten texto a objetos; tojson/toyaml los serializan.",110,false],
  ["log-exceptions-y-metadatos","log, exceptions y metadatos","log registra mensajes; exceptions puede advertir o detener compilación. invocation_id identifica la ejecución y run_started_at su inicio.",120,false],
]);
group("analisis-de-datos/dbt/data-tests",[
  ["definicion","Data tests","Un data test ejecuta una consulta que devuelve las filas que incumplen una regla de calidad.",10,false],
  ["unique","unique","Comprueba que un campo no tenga valores no nulos repetidos.",20,false],
  ["not-null","not_null","Detecta filas en que una columna tiene NULL.",30,false],
  ["relationships","relationships","Comprueba que los valores no nulos de una columna existan en otra relación.",40,false],
  ["accepted-values","accepted_values","Comprueba que los valores no nulos pertenezcan a un conjunto permitido.",50,false],
  ["singular-tests","Singular tests","Una consulta SQL en tests valida una regla concreta del negocio.",60,false],
  ["custom-generic-tests","Custom generic tests","Una macro test recibe un modelo y argumentos para reutilizar una validación.",70,false],
  ["severity-warn-if-y-error-if","Severity, warn_if y error_if","Controlan cuándo el número de fallos produce warning o error.",80,false],
  ["where-y-store-failures","where y store_failures","where limita las filas evaluadas; store_failures persiste los registros fallidos para inspección.",90,false],
]);
group("analisis-de-datos/dbt/unit-tests-y-contratos",[
  ["definicion","Unit tests y contratos","Los unit tests verifican la lógica de modelos SQL con entradas pequeñas controladas; los contratos fijan la estructura de salida.",10,false],
  ["unit-test-con-given-y-expect","Unit test con given y expect","given suministra datos simulados a las referencias; expect declara las filas esperadas.",20,false],
  ["overrides-y-modelos-incrementales","Overrides y modelos incrementales","overrides permite simular macros o variables durante una prueba, por ejemplo is_incremental.",30,false],
  ["model-contracts","Model contracts","Un contrato enforced comprueba que los nombres y tipos definidos correspondan a la salida del modelo.",40,false],
]);
group("analisis-de-datos/dbt/source-freshness",[
  ["definicion","Source freshness","Freshness mide el tiempo desde la última actualización registrada en una fuente.",10,false],
  ["loaded-at-field-y-umbrales","loaded_at_field y umbrales","loaded_at_field identifica el timestamp de carga; warn_after y error_after configuran edades máximas.",20,false],
]);
group("analisis-de-datos/dbt/seleccion-de-nodos",[
  ["definicion","Selección de nodos","Los selectores eligen qué recursos se ejecutan sin modificar el proyecto.",10,false],
  ["select-y-exclude","--select y --exclude","select incluye recursos; exclude elimina coincidencias del conjunto elegido.",20,false],
  ["operadores-y","Operadores + y @","+ selecciona ancestros o descendientes; @ selecciona un nodo, sus descendientes y los ancestros necesarios de estos.",30,false],
  ["metodos-de-seleccion","Métodos de selección","tag, path, config y resource_type permiten seleccionar por metadatos.",40,false],
  ["union-e-interseccion","Unión e intersección","Un espacio combina selectores por unión; una coma exige ambas condiciones.",50,false],
  ["selectors-yml","selectors.yml","Define selecciones con nombre para reutilizar reglas complejas.",60,false],
  ["threads-target-y-fail-fast","Threads, target y fail-fast","threads controla paralelismo; target selecciona conexión; fail-fast detiene el trabajo al detectar un fallo.",70,false],
  ["seleccion-indirecta-de-tests","Selección indirecta de tests","Controla cuándo incluir un test por selección de los modelos que referencia.",80,false],
]);
group("analisis-de-datos/dbt/modelado-analitico",[
  ["definicion","Modelado analítico","Modelar datos es organizar hechos y atributos para contestar preguntas de negocio sin ambigüedades.",10,false],
  ["facts-dimensions-y-esquema-estrella","Facts, dimensions y esquema estrella","Los hechos contienen eventos y medidas; dimensiones describen entidades; una estrella conecta hechos con dimensiones.",20,false],
  ["grain-y-fan-out","Grain y fan-out","Grain es la unidad de cada fila; fan-out es la multiplicación de filas por un join uno-a-muchos.",30,false],
  ["claves-naturales-sustitutas-y-compuestas","Claves naturales, sustitutas y compuestas","Una clave natural viene del negocio; una sustituta identifica una fila de forma técnica; una compuesta usa varias columnas.",40,false],
  ["bridge-tables","Bridge tables","Representan relaciones muchos-a-muchos entre entidades.",50,false],
  ["deduplicacion","Deduplicación","Selecciona un registro por clave mediante criterios explícitos de prioridad.",60,false],
  ["reconciliacion","Reconciliación","Compara métricas y claves entre origen y destino para detectar pérdidas o duplicados.",70,false],
]);
group("analisis-de-datos/dbt/incrementales",[
  ["definicion","Incrementales","Un modelo incremental conserva su relación y puede limitar filas de entrada en siguientes ejecuciones.",10,false],
  ["is-incremental-y-this","is_incremental() y this","is_incremental es verdadero si existe una tabla para el modelo incremental y no se solicita full-refresh.",20,false],
  ["unique-key","unique_key","Identifica qué fila existente corresponde a una nueva versión en estrategias compatibles.",30,false],
  ["estrategias-append-y-delete-insert","Estrategias append y delete+insert","append añade filas sin reemplazarlas; delete+insert elimina coincidencias de la clave e inserta nuevas versiones.",40,false],
  ["estrategias-merge-e-insert-overwrite","Estrategias merge e insert_overwrite","merge actualiza o inserta por clave; insert_overwrite reemplaza particiones o conjuntos definidos por el adaptador.",50,false],
  ["microbatch-y-event-time","microbatch y event_time","Divide datos temporales en lotes para procesar intervalos de forma independiente.",60,false],
  ["full-refresh-y-full-refresh","--full-refresh y full_refresh","full-refresh solicita reconstruir desde cero; la configuración full_refresh puede permitirla o impedirla.",70,false],
  ["on-schema-change","on_schema_change","Define qué hacer cuando cambia la estructura de un incremental: ignore, fail, append_new_columns o sync_all_columns.",80,false],
  ["late-arriving-data-y-lookback","Late-arriving data y lookback","Una ventana de revisión vuelve a procesar fechas recientes para capturar registros que llegan tarde.",90,false],
  ["incremental-predicates","Incremental predicates","Limitan la búsqueda en el destino durante ciertas estrategias incrementales, reduciendo escaneo.",100,false],
  ["backfill-e-idempotencia","Backfill e idempotencia","Backfill reprocesa historia; idempotencia significa que mismas entradas y lógica producen el mismo estado tras repetir.",110,false],
]);
group("analisis-de-datos/dbt/snapshots-e-historial",[
  ["definicion","Snapshots e historial","Un snapshot registra versiones observadas de filas mutables para conservar historial tipo SCD2.",10,false],
  ["timestamp-strategy","Timestamp strategy","Detecta cambios mediante un campo updated_at que aumenta al modificar la fila.",20,false],
  ["check-strategy","Check strategy","Compara los valores de columnas elegidas cuando no hay timestamp fiable.",30,false],
  ["scd-tipo-1-y-tipo-2","SCD tipo 1 y tipo 2","SCD1 conserva el estado actual; SCD2 guarda versiones con intervalos de validez.",40,false],
  ["hard-deletes-y-soft-deletes","Hard deletes y soft deletes","Un hard delete elimina la fila de origen; un soft delete usa una marca de estado.",50,false],
  ["metadatos-e-intervalos-de-vigencia","Metadatos e intervalos de vigencia","dbt_valid_from y dbt_valid_to delimitan versiones; dbt_scd_id identifica una versión.",60,false],
  ["cdc-e-historial-de-hechos","CDC e historial de hechos","CDC captura cambios de origen; un snapshot observa estados periódicamente y un incremental actualiza resultados según lógica.",70,false],
]);
group("analisis-de-datos/dbt/documentacion-y-linaje",[
  ["definicion","Documentación y linaje","La documentación asocia explicaciones y metadatos a modelos, fuentes y columnas; el DAG muestra cómo se relacionan.",10,false],
  ["doc-blocks-y-doc","Doc blocks y doc()","Un bloque docs guarda texto Markdown reutilizable en descripciones.",20,false],
  ["dbt-docs-generate-y-serve","dbt docs generate y serve","generate construye artefactos y catálogo; serve abre una documentación local de Core.",30,false],
  ["lineage-e-impacto","Lineage e impacto","Permite rastrear entradas y consumidores para evaluar qué se rompe al modificar un modelo.",40,false],
  ["exposures","Exposures","Describen consumidores externos, por ejemplo dashboards, y sus dependencias.",50,false],
  ["metadata-y-persist-docs","Metadata y persist_docs","meta y tags aportan clasificación; persist_docs intenta guardar descripciones como comentarios del motor.",60,false],
]);
group("analisis-de-datos/dbt/artefactos-y-depuracion",[
  ["definicion","Artefactos y depuración","Los artefactos JSON contienen metadatos y resultados de dbt; los logs y SQL compilados ayudan a diagnosticar errores.",10,false],
  ["manifest-json","manifest.json","Contiene nodos, configuraciones, dependencias y metadatos del proyecto analizado.",20,false],
  ["run-results-json","run_results.json","Registra el resultado y duración de los nodos ejecutados por un comando compatible.",30,false],
  ["catalog-json-y-sources-json","catalog.json y sources.json","catalog describe relaciones y columnas inspeccionadas; sources registra resultados de frescura.",40,false],
  ["sql-compilado-y-ejecutado","SQL compilado y ejecutado","target/compiled contiene SQL renderizado; target/run suele incluir SQL de construcción emitido por materializaciones.",50,false],
  ["errores-de-compilacion-y-base-de-datos","Errores de compilación y base de datos","Un error de compilación suele impedir generar SQL; un error de base de datos surge al ejecutar SQL inválido o sin permisos.",60,false],
  ["logs-y-flags-de-diagnostico","Logs y flags de diagnóstico","dbt escribe mensajes de ejecución en consola y logs/dbt.log; log-level y log-format permiten cambiar detalle y formato.",70,false],
  ["retry","Retry","dbt retry vuelve a intentar recursos fallidos o pendientes de una ejecución compatible previa.",80,false],
]);
group("analisis-de-datos/dbt/paquetes-y-reutilizacion",[
  ["definicion","Paquetes y reutilización","Los paquetes incorporan código dbt de otros proyectos, como macros y tests reutilizables.",10,false],
  ["packages-yml-y-dependencies-yml","packages.yml y dependencies.yml","packages.yml declara dependencias de código; dependencies.yml también permite declarar dependencias de proyectos para Mesh en entornos compatibles.",20,false],
  ["lockfile-y-version-pinning","Lockfile y version pinning","package-lock.yml registra versiones resueltas; fijar dependencias evita cambios no intencionales.",30,false],
  ["dbt-utils","dbt-utils","Incluye macros para operaciones comunes, como claves sustitutas y tests de combinaciones únicas.",40,false],
  ["dbt-expectations-y-hub","dbt-expectations y Hub","Hub permite localizar paquetes; dbt-expectations aporta tests adicionales, sujeto a mantenimiento y compatibilidad.",50,false],
  ["hooks-de-modelo","Hooks de modelo","pre_hook y post_hook ejecutan SQL antes o después de construir un recurso.",60,false],
  ["hooks-de-proyecto","Hooks de proyecto","on-run-start y on-run-end ejecutan acciones globales de ciertos comandos.",70,false],
  ["dbt-run-operation","dbt run-operation","Invoca una macro como operación de CLI y recibe argumentos YAML.",80,false],
  ["materializaciones-personalizadas","Materializaciones personalizadas","Un bloque materialization implementa cómo construir relaciones para un adaptador.",90,false],
]);
group("analisis-de-datos/dbt/semantic-layer-y-metricflow",[
  ["definicion","Semantic Layer y MetricFlow","La capa semántica define métricas y relaciones de negocio encima de modelos para generar consultas coherentes.",10,false],
  ["semantic-models-y-entities","Semantic models y entities","Un modelo semántico declara entidades y dimensiones sobre un modelo físico; las entidades primary, foreign, unique y natural representan identidades y relaciones.",20,false],
  ["measures-y-simple-metrics-clasico","Measures y simple metrics (clásico)","Una measure define agregación y expresión; una simple metric publica esa agregación como métrica consultable.",30,false],
  ["nueva-especificacion-yaml","Nueva especificación YAML","Desde Core 1.12 y entornos Fusion compatibles, se pueden declarar entidades, dimensiones y métricas directamente dentro de models.",40,false],
  ["dimensiones-categoricas-y-temporales","Dimensiones categóricas y temporales","Permiten dividir una métrica por atributos o periodos; la granularidad temporal indica el nivel nativo de una fecha.",50,false],
  ["ratio-metrics","Ratio metrics","Una ratio divide dos métricas agregadas, por ejemplo ingresos entre pedidos.",60,false],
  ["derived-metrics","Derived metrics","Combinan métricas mediante una expresión aritmética.",70,false],
  ["time-spine","Time spine","Una relación de fechas consecutivas permite análisis temporal y periodos sin eventos.",80,false],
  ["cumulative-metrics","Cumulative metrics","Agregan una medida o métrica a través del tiempo, con ventana móvil o acumulado según configuración.",90,false],
  ["conversion-metrics","Conversion metrics","Miden qué proporción de entidades con evento base realiza un evento posterior dentro de una ventana.",100,false],
  ["saved-queries-y-exports","Saved queries y exports","Guardan consultas semánticas con métricas y agrupaciones; los exports persisten resultados cuando se habilitan.",110,false],
  ["consumo-desde-bi-y-api","Consumo desde BI y API","La plataforma permite consultar métricas con conectores compatibles o APIs semánticas.",120,false],
]);
group("analisis-de-datos/dbt/estado-y-ejecucion-selectiva",[
  ["definicion","Estado y ejecución selectiva","La selección por estado compara el proyecto actual con artefactos de una ejecución anterior; defer permite resolver referencias contra otro entorno.",10,false],
  ["state-modified-y-state-new","state:modified y state:new","modified detecta cambios respecto al manifest anterior, new identifica nodos sin identidad equivalente en él.",20,false],
  ["defer-y-state","--defer y --state","Defer permite usar relaciones del manifest de estado para refs no seleccionados cuando corresponde.",30,false],
  ["dbt-clone","dbt clone","Crea clones de relaciones elegibles del estado; según adaptador puede usar una vista en vez de clonación física.",40,false],
  ["result-error-y-result-fail","result:error y result:fail","Seleccionan nodos según el estado de ejecución registrado en run_results.json de una invocación anterior.",50,false],
  ["state-aware-orchestration-y-dbt-state","State-aware orchestration y dbt State","En entornos compatibles, el motor puede evaluar cambios de lógica y frescura a nivel de nodo para decidir reutilizar, clonar o reconstruir.",60,false],
]);
group("analisis-de-datos/dbt/produccion-y-ci-cd",[
  ["definicion","Producción y CI/CD","CI valida cambios antes de integrarlos; CD publica cambios aprobados y la orquestación programa ejecuciones.",10,false],
  ["git-y-pull-requests","Git y pull requests","Git versiona SQL, YAML, macros y tests, y un pull request permite revisar los cambios.",20,false],
  ["entornos-y-permisos","Entornos y permisos","Los targets distinguen conexiones o esquemas; la plataforma administra credenciales y entornos por separado.",30,false],
  ["slim-ci","Slim CI","Construye modelos modificados y los dependientes, resolviendo padres no construidos mediante un estado conocido.",40,false],
  ["jobs-scheduling-y-triggers","Jobs, scheduling y triggers","Un job agrupa comandos, entorno y condiciones de ejecución; puede ser programado o activado por eventos.",50,false],
  ["orquestacion-externa","Orquestación externa","Airflow, Dagster y Prefect coordinan ingestión, transformaciones y publicación como tareas.",60,false],
  ["github-actions","GitHub Actions","Un workflow de CI puede preparar dependencias y ejecutar dbt con secretos y un target aislado.",70,false],
  ["docker-y-ejecucion-reproducible","Docker y ejecución reproducible","Una imagen fija el entorno de ejecución y permite ejecutar dbt en workers consistentes.",80,false],
  ["monitoreo-y-alertas","Monitoreo y alertas","Registrar estado, duración, volumen y frescura permite detectar fallos o degradación.",90,false],
  ["recuperacion-y-rollback","Recuperación y rollback","Reintentar resuelve fallos corregidos; revertir código y reconstruir puede restaurar lógica anterior.",100,false],
]);
group("analisis-de-datos/dbt/rendimiento-y-costos",[
  ["definicion","Rendimiento y costos","El costo de un proyecto depende del SQL ejecutado, volumen, frecuencia, materializaciones y capacidad del motor.",10,false],
  ["materializacion-y-costo-de-lectura","Materialización y costo de lectura","Una vista difiere cálculo a consumidores; una tabla persiste resultados; un incremental limita reprocesamiento si se diseña correctamente.",20,false],
  ["indices-particiones-y-clustering","Índices, particiones y clustering","Los mecanismos físicos dependen del motor: índices PostgreSQL, particiones/clustering BigQuery, clustering Snowflake, etc.",30,false],
  ["explain-y-filtros","EXPLAIN y filtros","Los filtros y joins determinan qué datos examina el motor; el plan revela estrategias de acceso y estimaciones.",40,false],
  ["partial-parsing-y-cache","Partial parsing y caché","dbt puede reutilizar información de análisis de ejecuciones anteriores para reducir tiempo de parse.",50,false],
  ["concurrencia","Concurrencia","threads permite ejecutar nodos independientes simultáneamente; dependencias y límites del motor restringen la concurrencia.",60,false],
]);
group("analisis-de-datos/dbt/gobernanza-y-mesh",[
  ["definicion","Gobernanza y Mesh","La gobernanza establece responsables, interfaces y permisos para que modelos compartidos se usen con confianza.",10,false],
  ["groups-y-ownership","Groups y ownership","Un group agrupa modelos bajo un equipo responsable.",20,false],
  ["access-private-protected-public","Access: private, protected, public","private restringe refs al grupo; protected permite refs dentro del proyecto/paquetes compatibles; public permite interfaces entre proyectos habilitados.",30,false],
  ["grants","Grants","La configuración grants aplica privilegios a relaciones creadas por dbt en adaptadores compatibles.",40,false],
  ["model-versions","Model versions","Permiten coexistir versiones de una interfaz y elegir latest_version para refs sin versión explícita.",50,false],
  ["deprecacion","Deprecación","deprecation_date señala cuándo una versión dejará de ser una interfaz soportada.",60,false],
  ["dbt-mesh-y-dependencias-entre-proyectos","dbt Mesh y dependencias entre proyectos","Mesh divide dominios en proyectos y permite consumir modelos públicos sin incorporar todo el código productor.",70,false],
  ["cross-project-ref","Cross-project ref","ref con dos argumentos identifica proyecto/paquete y modelo.",80,false],
]);
group("analisis-de-datos/dbt/extensibilidad-e-integraciones",[
  ["definicion","Extensibilidad e integraciones","dbt se integra con herramientas de ingestión, orquestación, calidad y consumo mediante modelos, artefactos, APIs y adaptadores.",10,false],
  ["dbtrunner-e-invoke","dbtRunner e invoke()","La API Python de Core permite invocar comandos dbt y examinar su resultado.",20,false],
  ["dependencias-explicitas-y-dinamicas","Dependencias explícitas y dinámicas","dbt normalmente detecta ref/source durante parse; una referencia escondida por un condicional puede requerir una dependencia explícita.",30,false],
  ["adaptadores-personalizados","Adaptadores personalizados","Un adaptador integra conexiones, relaciones, macros y estrategias de un motor con dbt.",40,false],
  ["administrative-discovery-y-semantic-layer-apis","Administrative, Discovery y Semantic Layer APIs","Las APIs de plataforma permiten administrar jobs, consultar metadatos y consumir métricas respectivamente.",50,false],
  ["observabilidad-y-telemetria","Observabilidad y telemetría","Logs estructurados y artefactos permiten alimentar plataformas de observabilidad; OpenTelemetry puede integrar trazas donde exista soporte.",60,false],
  ["calidad-externa-y-auditoria","Calidad externa y auditoría","Great Expectations y Elementary amplían validaciones/observabilidad; dbt-audit-helper facilita comparar versiones de modelos.",70,false],
  ["sqlfluff-y-desarrollo","SQLFluff y desarrollo","SQLFluff analiza estilo SQL; el templater dbt puede resolver Jinja con el proyecto y adaptador configurados.",80,false],
]);
group("analisis-de-datos/excel/libro-hojas-y-celdas",[
  ["hoja","Hoja","Una hoja es un papel cuadriculado. Las columnas van de arriba abajo y se nombran con letras. Las filas van de izquierda a derecha y se nombran con números.",5,"excel-ironcalc"],
  ["celda","Celda","Cada casilla de una hoja es una celda. Su dirección es la letra de su columna y el número de su fila, en ese orden: B3 es el cruce de la columna B y la fila 3.",7,"excel-ironcalc"],
  ["definicion","Libro, hojas y celdas","Un libro es un archivo de Excel. Es como un cuaderno: uno solo, con varias hojas. Uno recién creado trae una sola hoja.",10,"excel-ironcalc"],
  ["rangos-y-seleccion","Rangos y selección","Un rango es un bloque de celdas vecinas. Se nombra con la primera celda, dos puntos y la última: B2:B4 va de B2 a B4, las dos incluidas. Los dos puntos se leen «hasta».",20,"excel-ironcalc"],
  ["tipos-de-datos-y-formatos","Formatos de número","Una celda guarda un valor, y el formato de número decide cómo se muestra. Es como escribir una cantidad con o sin el signo de pesos: la cantidad es la misma.",30,"excel-ironcalc"],
  ["fechas-y-porcentajes","Porcentajes","25% significa 25 de cada 100: 25 ÷ 100 = 0.25. La hoja guarda 0.25, y el formato Porcentaje lo muestra como 25%.",40,"excel-ironcalc"],
  ["fecha-como-numero","Fecha como número","La hoja numera los días uno tras otro, como las páginas de un calendario muy largo. Ese número es el número de serie de la fecha, y el formato de fecha lo muestra como día, mes y año.",45,"excel-ironcalc"],
  ["ir-al-final-de-los-datos","Ir al final de los datos","Un atajo de teclado es una combinación de teclas que hace algo de inmediato. Ctrl+↓ significa: mantén pulsada la tecla Ctrl (Control), abajo a la izquierda del teclado, y pulsa la flecha hacia abajo.",47,"excel-ironcalc"],
  ["navegacion-y-paneles","Inmovilizar paneles","Inmovilizar es como sujetar con un clip la primera línea de una lista larga: el resto se desplaza por debajo y los títulos siguen a la vista. Una línea gruesa marca dónde termina la parte fija.",50,"excel-ironcalc"],
  ["gestion-de-hojas","Mover y copiar hojas","Copiar una hoja es como fotocopiar una página del cuaderno: tienes dos iguales y puedes rayar una sin tocar la otra. Mover es cambiar la página de sitio.",60,"excel-ironcalc"],
]);
group("analisis-de-datos/excel/edicion-y-pegado",[
  ["definicion","Edición y pegado","Copiar es como calcar: el original se queda donde está y te llevas un duplicado. Pegar es dejar ese duplicado donde eliges.",10,"excel-ironcalc"],
  ["pegado-especial","Pegado especial","Una celda guarda dos cosas por separado: lo que vale y cómo se ve. Pegado especial te deja elegir cuál llevarte.",20,"excel-ironcalc"],
  ["transponer","Transponer","Transponer es girar la tabla: la primera fila pasa a ser la primera columna.",30,"excel-ironcalc"],
  ["autorrelleno-y-series","Autorrelleno y series","Le das a Excel el principio de una serie y él sigue el patrón. Es como contar de cinco en cinco después de oír 5 y 10.",40,"excel-ironcalc"],
  ["flash-fill","Relleno rápido","Le muestras a Excel el resultado de dos filas y él deduce la regla para las demás. Es como alguien que te ve hacerlo dos veces y sigue solo.",50,"excel-ironcalc"],
  ["buscar-y-reemplazar","Buscar y reemplazar","Dices qué texto buscar y por cuál cambiarlo, y Excel recorre las celdas por ti.",60,"excel-ironcalc"],
]);
group("analisis-de-datos/excel/formulas-y-operadores",[
  ["definicion","Fórmulas y operadores","Una fórmula es una receta que la celda guarda. La celda enseña el plato, el resultado; la receta se lee en la barra de fórmulas.",10,"excel-ironcalc"],
  ["operadores-aritmeticos","Operadores aritméticos","Los operadores son los botones de una calculadora escritos con el teclado.",20,"excel-ironcalc"],
  ["comparaciones","Comparaciones","Una comparación es una pregunta de sí o no. Excel responde TRUE, que es sí, o FALSE, que es no.",30,"excel-ironcalc"],
  ["precedencia-y-parentesis","Precedencia y paréntesis","Como en la escuela: primero se multiplica y se divide, y después se suma y se resta. Lo que va entre paréntesis se hace antes que nada.",40,"excel-ironcalc"],
  ["concatenacion-con","Concatenación con &","El signo & es pegamento: junta lo que tiene a la izquierda con lo que tiene a la derecha, sin añadir espacios.",50,"excel-ironcalc"],
  ["argumentos-y-funciones","Argumentos y funciones","Una función es una máquina con nombre: le das datos y te devuelve un resultado.",60,"excel-ironcalc"],
]);
group("analisis-de-datos/excel/referencias",[
  ["definicion","Referencias","Una referencia es como una ventana a otra celda: no guarda una copia, mira lo que hay al otro lado.",10,"excel-ironcalc"],
  ["relativas","Relativas","Una referencia relativa no recuerda una dirección fija, sino un camino: «la celda de la columna E en mi misma fila». Si la fórmula baja una fila, el camino lleva a la fila de abajo.",20,"excel-ironcalc"],
  ["absolutas","Absolutas","El $ es un clavo: sujeta lo que va justo detrás. $A fija la columna A, y $31, la fila 31.",30,"excel-ironcalc"],
  ["mixtas","Mixtas","Es una tabla de multiplicar: cada celda cruza el número de su fila con el de su columna.",40,"excel-ironcalc"],
  ["entre-hojas-y-libros","Entre hojas y libros","Ya sabes leer otra hoja con Customers!B2. Un vínculo a otro libro añade delante el nombre del archivo.",50,"excel-ironcalc"],
  ["referencias-3d","Referencias 3D","Las hojas son como páginas apiladas. Una referencia 3D atraviesa el montón y toma la misma celda de cada página.",60,"excel-ironcalc"],
  ["rangos-con-nombre","Rangos con nombre","Un nombre es una etiqueta pegada a un rango, como poner «especias» a un cajón en lugar de «cajón 3».",70,"excel-ironcalc"],
]);
group("analisis-de-datos/excel/tablas-de-excel",[
  ["definicion","Tablas de Excel","Un rango es una lista escrita en un papel. Una tabla es esa lista dentro de una carpeta con etiqueta: la carpeta se llama tSales y cada columna tiene su nombre.",10,"excel-ironcalc"],
  ["referencias-estructuradas","Referencias estructuradas","Para nombrar una columna dices de qué tabla es y cómo se llama.",20,"excel-ironcalc"],
  ["columna-calculada-y","Columna calculada y @","La arroba, @, se lee «de esta fila»: [@actual] es una referencia estructurada al actual de la misma fila que la fórmula.",30,"excel-ironcalc"],
  ["fila-de-totales","Fila de totales","Es la última línea de un ticket de compra: debajo de todo, el total.",40,"excel-ironcalc"],
  ["expansion-y-redimensionamiento","Expansión y redimensionamiento","La tabla es una lista con elástico: crece sola si escribes justo debajo o justo al lado.",50,"excel-ironcalc"],
]);
group("analisis-de-datos/excel/agregaciones",[
  ["definicion","Agregaciones","Al pesar una bolsa de fruta lees un solo peso para todas las piezas. Con los pedidos también puedes obtener un resumen de toda la lista.",10,"excel-ironcalc"],
  ["sum","SUM","En vez de escribir 200 + 300 + 600, puedes indicar a SUM dónde están esos tres importes.",20,"excel-ironcalc"],
  ["average","AVERAGE","La media reparte el total a partes iguales: es lo que tocaría a cada pedido si todos costaran lo mismo.",30,"excel-ironcalc"],
  ["count","COUNT","Fíjate en la primera fila de datos. Excel puede hacer cuentas con 101. En cambio, trata C1 como texto, aunque lleve una cifra.",40,"excel-ironcalc"],
  ["counta-y-countblank","COUNTA y COUNTBLANK","Recorre la columna country de la tabla tCustomers. Por cada cliente marca una de dos casillas, «tiene país» o «falta el país».",50,"excel-ironcalc"],
  ["min-y-max","MIN y MAX","Si ordenaras las cantidades de menor a mayor, los valores extremos quedarían en las dos puntas. En la tabla puedes encontrarlos sin ordenar nada.",60,"excel-ironcalc"],
  ["product","PRODUCT","SUM suma los números de un rango. PRODUCT los multiplica. Para dos unidades de 50, el cálculo es 2 por 50.",70,"excel-ironcalc"],
  ["large-y-small","LARGE y SMALL","Imagina los importes ordenados de mayor a menor. Para encontrar el segundo, recorre la lista desde arriba y detente en la segunda fila.",80,"excel-ironcalc"],
  ["subtotal","SUBTOTAL","Imagina que tapas con una hoja de papel los dos pedidos sin completar. Con el código 109, SUBTOTAL suma lo que queda a la vista.",90,"excel-ironcalc"],
  ["aggregate","AGGREGATE","En una lista con 10, un error y 20, puedes sumar los dos números y dejar el error a la vista para revisarlo después.",100,"excel-ironcalc"],
]);
group("analisis-de-datos/excel/funciones-logicas",[
  ["definicion","Funciones lógicas","Piensa en una puerta que se abre al alcanzar una cantidad. La pregunta «¿llegué al mínimo?» tiene dos respuestas posibles.",10,"excel-ironcalc"],
  ["if","IF","Imagina dos cajas con rótulos. Lees el importe una vez y eliges la caja que corresponda.",20,"excel-ironcalc"],
  ["and","AND","Piensa en una lista de requisitos. Para aprobar el pedido debes poder marcar todas las casillas.",30,"excel-ironcalc"],
  ["or-y-not","OR y NOT","Imagina dos puertas de entrada a la revisión. Basta atravesar una. También puedes preguntar lo contrario de «¿ya se completó?».",40,"excel-ironcalc"],
  ["if-anidado-e-ifs","IF anidado e IFS","Piensa en una fila de preguntas. Al encontrar el primer sí, ya tienes la etiqueta y dejas de preguntar.",50,"excel-ironcalc"],
  ["switch","SWITCH","Imagina un pequeño diccionario. Buscas una palabra y lees lo escrito a su lado. Puedes reservar una respuesta para lo que falte.",60,"excel-ironcalc"],
  ["choose","CHOOSE","Como al contar asientos desde la puerta, el primero ocupa el puesto 1. El orden de la lista determina qué hay en cada posición.",70,"excel-ironcalc"],
]);
group("analisis-de-datos/excel/nulos-tipos-y-errores",[
  ["definicion","Nulos, tipos y errores","En una encuesta, dejar en blanco el número de visitas significa «sin respuesta». Escribir 0 significa que no hubo visitas.",10,"excel-ironcalc"],
  ["isblank-y-texto-vacio","ISBLANK y texto vacío","Imagina dos sobres. Uno está vacío y el otro contiene una hoja sin letras. Por fuera parecen iguales.",20,"excel-ironcalc"],
  ["isnumber-istext-e-islogical","ISNUMBER, ISTEXT e ISLOGICAL","Piensa en tres cajones. El aspecto de un dato puede engañar, así que comprueba qué guarda Excel.",30,"excel-ironcalc"],
  ["iferror","IFERROR","Intenta repartir 100 entre varias cajas. Con cuatro cajas asignas 25 a cada una. Sin cajas, el reparto no está definido.",40,"excel-ironcalc"],
  ["ifna-isna-e-iserror","IFNA, ISNA e ISERROR","Imagina una ventanilla de objetos perdidos. «No encontrado» describe la falta de un objeto. Un fallo en la propia ventanilla requiere otro aviso.",50,"excel-ironcalc"],
  ["errores-frecuentes","Errores frecuentes","Como una señal en el camino, cada aviso te dirige a una comprobación distinta. Empieza por leerlo completo.",60,"excel-ironcalc"],
  ["value-y-numbervalue","VALUE y NUMBERVALUE","Lee la cifra por partes. El punto agrupa miles. La coma separa los cincuenta centavos.",70,"excel-ironcalc"],
  ["text","TEXT","Imagina una plantilla con cuatro huecos para el año, un guion y dos huecos para el mes.",80,"excel-ironcalc"],
]);
group("analisis-de-datos/excel/agregaciones-condicionales",[
  ["definicion","Agregaciones condicionales","Imagínate marcando las líneas pagadas de una cuenta. Al final sumas las cantidades de esas líneas y dejas las otras a la vista.",10,"excel-ironcalc"],
  ["sumif","SUMIF","Recorre el canal de venta con un dedo y sigue la misma fila hasta su importe. Si el canal coincide, suma ese importe.",20,"excel-ironcalc"],
  ["sumifs","SUMIFS","Imagina dos puertas seguidas. Primero pasan los pedidos por internet y después solo los completados.",30,"excel-ironcalc"],
  ["countif","COUNTIF","Cada vez que el estado coincide haz una marca. Al terminar, cuenta las marcas aunque los importes sean distintos.",40,"excel-ironcalc"],
  ["countifs","COUNTIFS","Recorre cada fila de izquierda a derecha. Marca la fila una sola vez si encuentras las dos respuestas que buscas.",50,"excel-ironcalc"],
  ["averageif-y-averageifs","AVERAGEIF y AVERAGEIFS","Para calcular la media o promedio, suma los importes de los recibos válidos y divide el total entre el número de esos recibos.",60,"excel-ironcalc"],
  ["minifs-y-maxifs","MINIFS y MAXIFS","Aparta las filas que no cumplen el requisito y compara solo las cifras que quedan.",70,"excel-ironcalc"],
  ["criterios-operadores-y-comodines","Criterios, operadores y comodines","Un criterio puede funcionar como una barrera de altura o como una palabra a la que le faltan letras.",80,"excel-ironcalc"],
  ["sumproduct","SUMPRODUCT","Como en un recibo, resuelve cada línea antes de sumar. Dos artículos de 100 y uno de 300 cuestan juntos 500.",90,"excel-ironcalc"],
]);
group("analisis-de-datos/excel/funciones-de-texto",[
  ["definicion","Funciones de texto","Imagina dos tarjetas. En la primera lees el nombre que te dieron. En la otra imprimes ese mismo nombre con letras mayúsculas.",10,"excel-ironcalc"],
  ["upper-lower-y-proper","UPPER, LOWER y PROPER","En un letrero puedes destacar con mayúsculas todas las letras, ninguna o solo el comienzo de cada palabra.",20,"excel-ironcalc"],
  ["left-right-y-mid","LEFT, RIGHT y MID","Escribe una posición sobre cada carácter. Si quieres dos caracteres empezando en el segundo, toma el segundo y el tercero.",30,"excel-ironcalc"],
  ["len","LEN","Reparte los caracteres en casillas. Un espacio también necesita una casilla, aunque no veas tinta en ella.",40,"excel-ironcalc"],
  ["trim-y-clean","TRIM y CLEAN","Piensa en dos clases de separación. Unos huecos se hacen con la barra espaciadora. La tecla de tabulación permite saltar hasta la siguiente columna al escribir.",50,"excel-ironcalc"],
  ["substitute-y-replace","SUBSTITUTE y REPLACE","Al corregir una etiqueta puedes señalar un signo concreto o pedir que se cambien las tres primeras casillas.",60,"excel-ironcalc"],
  ["find-y-search","FIND y SEARCH","Pon un número debajo de cada carácter. Si buscas un grupo de letras, anota dónde empieza la primera.",70,"excel-ironcalc"],
  ["concat-y-textjoin","CONCAT y TEXTJOIN","Imagina que ordenas tarjetas. Puedes insertar un guion entre dos tarjetas o acordar una misma separación para toda la lista.",80,"excel-ironcalc"],
  ["exact","EXACT","Compara dos tiras de letras, posición por posición. Una sola diferencia basta para rechazar la copia.",90,"excel-ironcalc"],
  ["textbefore-y-textafter","TEXTBEFORE y TEXTAFTER","Imagina que cortas la dirección por la arroba y retiras ese signo. Quedan dos fragmentos útiles.",100,"excel-ironcalc"],
  ["textsplit","TEXTSPLIT","Piensa en una tira de etiquetas unidas por guiones. Separa la tira por cada guion y coloca las etiquetas una al lado de otra.",110,"excel-ironcalc"],
]);
group("analisis-de-datos/excel/funciones-numericas",[
  ["definicion","Funciones numéricas","Imagina las dos cantidades posibles más cercanas. Entre 33.33 y 33.34, el reparto exacto queda más cerca de la primera.",10,"excel-ironcalc"],
  ["round-roundup-y-rounddown","ROUND, ROUNDUP y ROUNDDOWN","Marca dos medidas vecinas. Para 12.341 metros, elegir la más cercana da 12.34. Si hay que cubrir todo el pedido tendrás que cortar 12.35.",20,"excel-ironcalc"],
  ["int-y-trunc","INT y TRUNC","Imagina una regla de temperaturas. De izquierda a derecha aparecen -3, luego -2.7 y luego -2. Bajar hasta el entero de la izquierda y borrar la parte decimal te llevan a dos puntos distintos.",30,"excel-ironcalc"],
  ["abs-y-sign","ABS y SIGN","Piensa en una línea con el cero en el centro. Dos puntos a cien pasos del centro pueden estar en lados opuestos.",40,"excel-ironcalc"],
  ["ceiling-math-y-floor-math","CEILING.MATH y FLOOR.MATH","Cuenta de cinco en cinco. La cantidad 12 queda entre dos opciones de compra.",50,"excel-ironcalc"],
  ["mod-y-quotient","MOD y QUOTIENT","Quita un grupo de cinco cada vez hasta que queden menos de cinco piezas. Cuenta cuántos grupos formaste y qué quedó en la mesa.",60,"excel-ironcalc"],
]);
group("analisis-de-datos/excel/fechas-y-horas",[
  ["definicion","Fechas y horas","Piensa en una tira de hojas de calendario. Avanzar una posición siempre suma un día, aunque termine enero y empiece febrero.",10,"excel-ironcalc"],
  ["today-y-now","TODAY y NOW","Imagina un calendario con un reloj al lado. El calendario conserva el mismo día mientras la manecilla avanza.",20,"excel-ironcalc"],
  ["year-month-y-day","YEAR, MONTH y DAY","Piensa en una fecha estampada en un sobre. Puedes leer solo el año, el mes o el día sin cambiar el sello.",30,"excel-ironcalc"],
  ["date-y-datevalue","DATE y DATEVALUE","Piensa en dos formas de pedir una cita. Puedes indicar el año, el mes y el día uno a uno o presentar una tarjeta que alguien debe interpretar.",40,"excel-ironcalc"],
  ["edate-y-eomonth","EDATE y EOMONTH","Imagina dos marcas en un calendario. Una intenta conservar el número de día al pasar la página. La otra se coloca siempre en la última casilla del mes.",50,"excel-ironcalc"],
  ["days-y-datedif","DAYS y DATEDIF","Si empiezas el día 5, cada día 5 del mes siguiente completas otro mes. El día 4 aún te falta un día, aunque haya cambiado el nombre del mes.",60,"excel-ironcalc"],
  ["networkdays-y-workday","NETWORKDAYS y WORKDAY","Marca solo los días en que abre el taller. Para medir la semana sí cuentas el lunes. Para avanzar desde el lunes, el primer paso te lleva al martes.",70,"excel-ironcalc"],
  ["weekday-y-weeknum","WEEKDAY y WEEKNUM","En un calendario de filas semanales, un día tiene dos direcciones. La columna indica si es lunes, martes u otro día. La fila indica la semana.",80,"excel-ironcalc"],
  ["time-hour-y-minute","TIME, HOUR y MINUTE","Piensa en un día dividido en 24 partes iguales. De las nueve a las diez consumes una parte y hasta las diez y media consumes media parte más.",90,"excel-ironcalc"],
  ["rangos-de-fechas","Rangos de fechas","Imagina una puerta que se abre al empezar enero y se cierra justo cuando comienza febrero.",100,"excel-ironcalc"],
]);
group("analisis-de-datos/excel/busquedas-clasicas",[
  ["definicion","Búsquedas clásicas","Piensa en un menú numerado. Primero localizas el número del plato y después lees el precio en esa misma línea.",10,"excel-ironcalc"],
  ["vlookup","VLOOKUP","Baja por la columna de códigos. Al llegar a C3, avanza por la misma fila hasta el nombre. Si avanzas un lugar más, llegas al país.",20,"excel-ironcalc"],
  ["hlookup","HLOOKUP","Recorre los meses como los títulos de las columnas de un calendario. Cuando encuentres el correcto, baja hasta la fila que contiene la meta.",30,"excel-ironcalc"],
  ["coincidencia-aproximada","Coincidencia aproximada","Imagina una escalera de precios. Avanza mientras la venta alcance el siguiente escalón y detente en el último que alcanzaste.",40,"excel-ironcalc"],
  ["match","MATCH","Numera a partir del primer producto, como al contar personas en una fila. El cartel de la entrada queda fuera.",50,"excel-ironcalc"],
  ["index","INDEX","Imagina tres cajones numerados. Eliges el número y lees lo que hay dentro.",60,"excel-ironcalc"],
  ["index-y-match","INDEX y MATCH","Imagina dos listas que mantienen el mismo orden. Si el monitor es el segundo nombre, busca el segundo elemento de la lista de códigos.",70,"excel-ironcalc"],
  ["busqueda-bidimensional","Búsqueda bidimensional","Como al buscar un asiento, localiza primero la fila y después el lugar dentro de ella.",80,"excel-ironcalc"],
]);
group("analisis-de-datos/excel/xlookup-y-xmatch",[
  ["definicion","XLOOKUP y XMATCH","Imagina dos listas alineadas, una de códigos y otra de nombres. Encuentra el código en la primera y lee el mismo lugar de la segunda.",10,"excel-ironcalc"],
  ["busqueda-en-cualquier-direccion","Búsqueda en cualquier dirección","Piensa en el índice de un libro. Si reconoces el título, puedes mirar hacia el margen izquierdo y leer su número.",20,"excel-ironcalc"],
  ["valor-si-no-se-encuentra","Valor si no se encuentra","Piensa en un mostrador de información. Si el producto figura en la lista, anotas su precio. Si falta, escribes un aviso claro.",30,"excel-ironcalc"],
  ["primera-o-ultima-coincidencia","Primera o última coincidencia","Pasa el dedo desde el final hasta encontrar al cliente. Si empiezas arriba y te detienes al verlo, podrías acabar en otra fila.",40,"excel-ironcalc"],
  ["multiples-criterios","Múltiples criterios","Asigna dos marcas a cada fila. Escribe un 1 por cada acierto y un 0 por cada fallo. Al multiplicarlas, solo queda 1 cuando se cumplen las dos condiciones.",50,"excel-ironcalc"],
  ["xmatch","XMATCH","Cuenta los códigos desde el primer cliente, sin incluir el título. En cuanto leas C3, anota cuántos lugares llevas.",60,"excel-ironcalc"],
]);
group("analisis-de-datos/excel/matrices-dinamicas",[
  ["definicion","Matrices dinámicas","Toma unas tarjetas en blanco. Lee los pedidos en orden y escribe una cada vez que encuentres un estado nuevo. Si ese estado ya tiene la suya, pasa al pedido siguiente.",10,"excel-ironcalc"],
  ["derrame-y-operador","Derrame y operador #","Imagina un marco que rodea la lista. Cuando aparece otra fila, el marco se estira con ella.",20,"excel-ironcalc"],
  ["unique","UNIQUE","Prepara una invitación por nombre. Los clientes que hicieron tres compras siguen recibiendo una invitación. Para premiar la primera compra interesan únicamente quienes hicieron una.",30,"excel-ironcalc"],
  ["filter","FILTER","Pon una marca junto a cada pedido cancelado. Lee los números marcados de arriba abajo y anótalos en otra hoja. La lista original se conserva.",40,"excel-ironcalc"],
  ["filter-con-varias-condiciones","FILTER con varias condiciones","Imagina dos casillas junto a cada pedido. Marca una al terminar la compra y la otra al llegar a 300. Para obtener el envío gratuito hacen falta las dos marcas.",50,"excel-ironcalc"],
  ["sort-y-sortby","SORT y SORTBY","Imagina una tarjeta por pedido con el importe en el reverso. Agrúpalas por importe, empieza por la pila más alta en dinero y ordena los números de cada pila de menor a mayor.",60,"excel-ironcalc"],
  ["sequence-y-randarray","SEQUENCE y RANDARRAY","Dibuja cuatro casillas. Escribe el primer número en la de arriba. Para llenar cada casilla nueva, parte del número anterior y súmale dos.",70,"excel-ironcalc"],
  ["take-y-drop","TAKE y DROP","Ordena las tarjetas por importe y toma las dos de arriba. Si en cambio retiras las dos primeras, te quedas con el resto del montón.",80,"excel-ironcalc"],
  ["choosecols-y-chooserows","CHOOSECOLS y CHOOSEROWS","Nueve personas forman una fila y las numeras de izquierda a derecha. Si llamas a la novena y después a la primera, se presentan en ese orden.",90,"excel-ironcalc"],
  ["vstack-y-hstack","VSTACK y HSTACK","Piensa en tiras de papel con nombres escritos. Si pegas la segunda debajo de la primera, la tira se alarga. Si pegas otra tira a la derecha, cada nombre queda junto a un dato más.",100,"excel-ironcalc"],
  ["tocol-torow-y-transpose","TOCOL, TOROW y TRANSPOSE","Lee el bloque como lees un texto, de izquierda a derecha y luego la fila de abajo. Si anotas cada número debajo del anterior, obtienes una columna. También puedes escribir la primera fila en vertical y la segunda a su derecha. Así conservas un bloque, pero cada fila se ha convertido en columna.",110,"excel-ironcalc"],
]);
group("analisis-de-datos/excel/formulas-reutilizables-y-matrices",[
  ["definicion","Fórmulas reutilizables y matrices","Una receta dice una vez «masa: harina, agua y sal». Más abajo solo pide «extiende la masa». Esa palabra sustituye a la lista entera.",10,"excel-ironcalc"],
  ["let","LET","Para repartir la cuenta de un restaurante, anotas en una servilleta el total y el número de personas. Después divides mirando esas dos notas.",20,"excel-ironcalc"],
  ["lambda","LAMBDA","Piensa en un impreso con dos huecos que dice «multiplica ___ por ___». La cuenta ya está impresa. Tú solo rellenas los huecos.",30,"excel-ironcalc"],
  ["map-y-byrow-bycol","MAP y BYROW/BYCOL","En la caja de una tienda se repite la misma cuenta en cada línea, cantidad por precio. Cada línea aporta sus datos y recibe su importe.",40,"excel-ironcalc"],
  ["reduce-y-scan","REDUCE y SCAN","Cada vez que metes dinero en una hucha o alcancía, apuntas cuánto hay dentro. Lo que apuntas parte siempre de lo que ya había.",50,"excel-ironcalc"],
  ["formulas-matriciales-clasicas","Fórmulas matriciales clásicas","Para saber cuánto cuestan dos pedidos, calculas cada línea y después sumas. Esta fórmula hace las dos cosas en una sola celda. Las llaves son la señal de que un Excel antiguo entendió el encargo.",60,"excel-ironcalc"],
  ["offset-e-indirect","OFFSET e INDIRECT","Puedes guiar a alguien hasta una casa de dos maneras. Una es decir «desde la farmacia, una puerta más abajo». La otra es darle la dirección escrita en un papel.",70,"excel-ironcalc"],
]);
group("analisis-de-datos/excel/ordenar-y-filtrar",[
  ["definicion","Ordenar y filtrar","Imagina un montón de tarjetas, una por pedido. Ordenar es cambiarlas de sitio: siguen todas, en otro orden. Filtrar es apartar un momento las que no te interesan: las demás se quedan como estaban.",10,"excel-ironcalc"],
  ["orden-ascendente-y-descendente","Orden ascendente y descendente","Puedes colocar a varias personas por estatura empezando por la más baja o por la más alta. Las personas son las mismas; cambia el sentido.",20,"excel-ironcalc"],
  ["orden-por-varias-columnas","Orden por varias columnas","Una lista de clase va por apellido. Cuando dos personas comparten apellido, decide el nombre.",30,"excel-ironcalc"],
  ["filtros-por-valor-y-condicion","Filtros por valor y condición","Piensa en dos coladores, uno debajo del otro. Al final solo queda lo que pasa por los dos.",40,"excel-ironcalc"],
  ["top-n-y-filtro-avanzado","Top N y filtro avanzado","Piensa en un concurso con dos premios. La segunda persona y las dos siguientes tienen los mismos puntos. Dejar fuera a dos sería injusto, así que se premia a las cuatro. Si pides los dos importes más altos, pasa igual:",50,"excel-ironcalc"],
]);
group("analisis-de-datos/excel/limpieza-y-transformacion-de-datos",[
  ["definicion","Limpieza y transformación de datos","Dos llaves te parecen idénticas, pero una no abre: tiene una mota de suciedad que no habías visto. La limpias y abre. La llave es la misma; solo le quitaste lo que estorbaba. Con los datos, quien nota la mota es Excel.",10,"excel-ironcalc"],
  ["detectar-duplicados","Detectar duplicados","Alguien lee en voz alta los nombres de unas papeletas y tú haces una marca junto a cada nombre. Si uno acaba con más de una marca, está repetido.",20,"excel-ironcalc"],
  ["quitar-duplicados","Quitar duplicados","Repasas un montón de tarjetas de arriba abajo. La primera de cada correo se queda. Si ese correo vuelve a salir, tiras la tarjeta entera, con todo lo que lleva escrito.",30,"excel-ironcalc"],
  ["texto-en-columnas","Texto en columnas","Una tableta de chocolate se parte por sus líneas marcadas. En el código, esas líneas son los guiones.",40,"excel-ironcalc"],
  ["espacios-invisibles","Espacios invisibles","La sal y el azúcar se ven iguales en la cuchara; la etiqueta del bote dice cuál es cuál. En Excel, la etiqueta de cada carácter es un número.",50,"excel-ironcalc"],
  ["valores-vacios-e-imputacion","Valores vacíos e imputación","En un álbum falta un cromo. Puedes escribir «falta» en su hueco. También puedes dibujar cómo crees que era, si al lado pones que es un dibujo tuyo. Lo que no vale es hacerlo pasar por el original.",60,"excel-ironcalc"],
  ["tipos-e-identificadores","Tipos e identificadores","En un equipo, la camiseta 10 no vale el doble que la 5. El número no mide nada: solo dice quién es cada jugador.",70,"excel-ironcalc"],
]);
group("analisis-de-datos/excel/validacion-de-datos",[
  ["definicion","Validación de datos","En la puerta de un cine miran cada entrada: si es válida, pasas; si no, te quedas fuera. La regla hace lo mismo con cada valor, justo cuando lo escribes.",10,"excel-ironcalc"],
  ["listas-desde-rangos","Listas desde rangos","En un restaurante, los camareros leen el menú del día en una pizarra. Cuando cambia un plato, se corrige la pizarra y no hay que avisar a cada camarero. Aquí la pizarra son unas celdas.",20,"excel-ironcalc"],
  ["restricciones-numericas-y-fechas","Restricciones numéricas y fechas","En algunas atracciones de feria solo subes si mides entre dos marcas de la pared. Medir justo lo que dice una marca también vale. Una regla de 1 a 100 unidades funciona igual:",30,"excel-ironcalc"],
  ["validacion-personalizada","Validación personalizada","En una carrera, cada corredor lleva un número en la camiseta, y antes de dar uno miras que nadie lo tenga ya. La regla hace algo parecido: cuenta cuántas veces está el número en la columna, incluido el que acabas de escribir. Si está una sola vez, nadie más lo tiene:",40,"excel-ironcalc"],
]);
group("analisis-de-datos/excel/formato-condicional",[
  ["definicion","Formato condicional","En un coche, la luz de la gasolina se enciende cuando queda poca. Nadie la pulsa: depende del nivel. Aquí el color de una celda depende de su valor.",10,"excel-ironcalc"],
  ["reglas-con-formulas","Reglas con fórmulas","En un restaurante, un cartel de «reservada» sobre una mesa vale para todas sus sillas. Aquí la mesa es la fila y las sillas, sus celdas. El cartel es el estado del pedido, que está en la columna G: por ejemplo, cancelled (cancelado).",20,"excel-ironcalc"],
  ["duplicados","Duplicados","Dos personas apuntaron cosas en la misma lista de la compra. Antes de salir, la repasas y rodeas con un círculo lo que está más de una vez.",30,"excel-ironcalc"],
  ["barras-escalas-e-iconos","Barras, escalas e iconos","Pones varios lápices juntos y ves enseguida cuál es el más largo, sin medirlos. Una barra dentro de la celda hace lo mismo con un número. También sirven un color o una flecha:",40,"excel-ironcalc"],
  ["administrar-reglas","Administrar reglas","En un almacén hay una hoja con dos instrucciones. La primera: «si pesa más de 20 kilos, al suelo». La segunda: «si pesa más de 5 kilos, a la mesa». Un paquete de 30 kilos cumple las dos. Lees de arriba abajo, haces caso a la primera que sirve y lo dejas en el suelo. Excel hace lo mismo con sus reglas.",50,"excel-ironcalc"],
]);
group("analisis-de-datos/excel/tablas-dinamicas",[
  ["definicion","Tablas dinámicas","Tienes tickets de compra mezclados. Los separas en montones, uno por tienda, y apuntas cuánto suma cada montón. Los tickets siguen iguales; lo nuevo es la hoja con las sumas.",10,"excel-ironcalc"],
  ["filas-columnas-y-filtros","Filas, columnas y filtros","Un horario de clases tiene las horas a un lado y los días arriba. Para saber qué toca, miras donde se cruzan. Con las ventas pasa igual: aquí las frutas están a un lado y los días arriba.",20,"excel-ironcalc"],
  ["suma-recuento-y-promedio","Suma, recuento y promedio","Con las mismas tres compras puedes contestar tres preguntas distintas. Cambia la cuenta, no las compras.",30,"excel-ironcalc"],
  ["agrupar-fechas","Agrupar fechas","Guardas los recibos en carpetas, una por mes. Para saber en qué carpeta va cada uno, solo miras el mes de su fecha.",40,"excel-ironcalc"],
  ["mostrar-valores-como","Mostrar valores como","Una pizza tiene 8 porciones. Ana come 6 y Luis, 2. Puedes decir «6 porciones» o «el 75 % de la pizza». Es la misma cantidad contada de otra forma.",50,"excel-ironcalc"],
  ["campos-y-elementos-calculados","Campos y elementos calculados","Tienes la hoja con el total de cada tienda. Quieres el 10 %, que es 10 de cada 100: 10 ÷ 100 = 0.10. Tomas la calculadora, multiplicas cada total por 0.10 y apuntas el resultado al lado. No vuelves a los tickets: trabajas con los totales.",60,"excel-ironcalc"],
  ["segmentadores-y-escala-de-tiempo","Segmentadores y escala de tiempo","En un ascensor pulsas el botón de un piso y queda encendido: cualquiera ve adónde vas. Aquí los botones son los valores de un campo, y solo se cuentan los datos del botón encendido.",70,"excel-ironcalc"],
  ["actualizar-y-cambiar-origen","Actualizar y cambiar origen","Una tabla dinámica es como una foto de los datos. Si después entra alguien en la sala, en la foto no aparece. Tienes que hacer otra.",80,"excel-ironcalc"],
  ["getpivotdata","GETPIVOTDATA","En la biblioteca puedes pedir «el tercer libro del estante» o pedirlo por su título. Si alguien añade un libro, el tercero pasa a ser otro; el título sigue llevando al mismo.",90,"excel-ironcalc"],
]);
group("analisis-de-datos/excel/graficos",[
  ["definicion","Gráficos","Tres amigos apilan sus monedas, una pila al lado de otra. No hace falta contarlas para ver quién tiene más: es la pila más alta.",10,"excel-ironcalc"],
  ["barras-y-columnas","Barras y columnas","Pones tres lápices sobre la mesa, todos con un extremo pegado al mismo borde. El que más sobresale es el más largo. Si uno no empezara en el borde, la comparación no valdría.",20,"excel-ironcalc"],
  ["lineas","Líneas","En la pared marcas la altura de una niña en cada cumpleaños. Si unes las marcas con una raya, la raya cuenta cómo creció: donde sube mucho, creció mucho.",30,"excel-ironcalc"],
  ["dispersion","Dispersión","En el suelo de una plaza hay baldosas. Todos salen de la misma esquina. Le dices a cada persona: camina hacia la derecha tantos pasos como años tienes y, después, hacia el fondo tantos como hermanos tienes. Desde un balcón, el fondo se ve arriba. Miras si los mayores acaban más arriba.",40,"excel-ironcalc"],
  ["circular-y-anillos","Circular y anillos","Cortas una pizza en trozos. Quien pone más dinero se lleva un trozo más grande. Todos los trozos juntos forman la pizza entera, ni más ni menos.",50,"excel-ironcalc"],
  ["combinado-y-eje-secundario","Combinado y eje secundario","En la página del tiempo, las columnas dicen cuánta lluvia cayó y la raya, la temperatura. A la izquierda hay una regla de litros. A la derecha, otra de grados.",60,"excel-ironcalc"],
  ["histograma-pareto-y-caja","Histograma","En una fiesta hay tres mesas: hasta 10 años, de 11 a 20 y de 21 a 30. Cada invitado se sienta en la suya. Al final no miras los nombres; cuentas las sillas ocupadas de cada mesa.",70,"excel-ironcalc"],
  ["diagrama-de-pareto","Diagrama de Pareto","Vas a vaciar un trastero. Empiezas por la caja más grande y sigues con la segunda. Con dos cajas fuera ya has liberado casi todo el sitio; las demás apenas se notan.",72,"excel-ironcalc"],
  ["caja-y-bigotes","Caja y bigotes","Siete amigos hacen el mismo puzzle. Se ponen en fila, del que menos tardó al que más. El cuarto está justo en medio de los siete. A su izquierda quedan tres, y el segundo está en medio de ellos. A su derecha quedan otros tres, y el sexto está en medio. Entre el segundo y el sexto va el grupo central.",74,"excel-ironcalc"],
  ["cascada","Cascada","Una hucha empieza con 10 monedas. Metes 5 y sacas 3. Al abrirla hay 12. Cada movimiento sale desde donde te dejó el anterior, como los peldaños de una escalera.",80,"excel-ironcalc"],
  ["minigraficos","Minigráficos","En una libreta apuntas cada semana lo que mide cada planta. Al final del renglón haces un garabato que sube, baja o se queda plano. No sustituye a los números; te dice dónde mirar.",90,"excel-ironcalc"],
  ["graficos-dinamicos","Gráficos dinámicos","Ana y Luis comparten en el teléfono la lista de la compra: leche, pan y huevos. Luis quita el pan en su teléfono y desaparece también en el de Ana. Si lo hubiera quitado Ana, habría pasado lo mismo. No son dos listas, es una sola vista en dos sitios.",100,"excel-ironcalc"],
]);
group("analisis-de-datos/excel/metricas-de-negocio",[
  ["definicion","Métricas de negocio","¿Cuánto mide Iván? Con zapatos, 173 centímetros. Descalzo, 170. Los dos números están bien medidos, pero contestan a preguntas distintas. Si quieres comparar a dos personas, mídelas igual: las dos descalzas.",10,"excel-ironcalc"],
  ["volumen-y-ticket-promedio","Ticket promedio","En un puesto de fruta, tres personas pagan 10, 20 y 60. En total son 90. Si las tres hubieran pagado lo mismo, serían 30 cada una.",20,"excel-ironcalc"],
  ["porcentaje-y-ratio","Porcentaje y ratio","Juegas 4 partidos y ganas 3. Con 3 limones haces 6 vasos de limonada. Las dos cosas se comparan dividiendo, pero no se leen igual:",30,"excel-ironcalc"],
  ["crecimiento-y-variacion","Crecimiento y variación","Dos plantas crecen 5 centímetros. La pequeña medía 10: ha crecido la mitad de su altura. La grande medía 100, y casi no se nota.",40,"excel-ironcalc"],
  ["comparar-con-la-fila-anterior","Comparar con la fila anterior","Una familia marca en la pared la altura de su hija cada vez que cumple años. Para saber cuánto creció, miden desde la marca anterior.",45,"excel-ironcalc"],
  ["cumplimiento-de-meta","Cumplimiento de meta","Quieres ahorrar 200 para una bici y ya tienes 150. Llevas 150 de 200, el 75 %. Te faltan 50.",50,"excel-ironcalc"],
  ["clientes-unicos","Clientes únicos","Un gimnasio apunta a cada persona que entra. Al final del día la lista tiene cuatro entradas. Pero son dos personas.",60,"excel-ironcalc"],
  ["media-ponderada","Media ponderada","Escribe el precio de cada cuaderno en su propia fila. Ahora la media sale bien: 4 + 2 + 2 + 2 = 10, y 10 ÷ 4 = 2.50.",70,"excel-ironcalc"],
  ["acumulado-y-comparacion-con-anterior","Acumulado","Un coche nuevo tiene un contador de kilómetros. No dice cuántos hiciste hoy: dice todos los que llevas.",80,"excel-ironcalc"],
  ["tasa-de-conversion","Conversión","Organizas un partido. Avisas a 20 amigos, contestan 10 y vienen 5. En cada paso se queda la mitad.",85,"excel-ironcalc"],
  ["conversion-y-retencion","Retención","Una clase de baile empieza con 10 alumnos. Un mes después tiene 12. Siguen 7 de los primeros y han entrado 5 nuevos.",90,"excel-ironcalc"],
  ["margen-y-rentabilidad","Margen bruto","Vendes un sándwich a 5. El pan y el relleno te costaron 3. Te quedan 2.",100,"excel-ironcalc"],
]);
group("analisis-de-datos/excel/estadistica-descriptiva",[
  ["definicion","Estadística descriptiva","Describe esta fila de personas a alguien que no la ve. Puedes decir: «Son cinco. De media miden 170 centímetros. La más baja mide 150 y la más alta, 190». Con cuatro números, quien escucha ya se la imagina.",10,"excel-ironcalc"],
  ["median-y-mode-sngl","MEDIAN","Pon a los amigos en fila, del que menos lleva al que más. El del medio lleva 30. Dos llevan menos que él y dos, más.",20,"excel-ironcalc"],
  ["moda","MODE.SNGL","Apila las cajas vendidas, cada número en su montón. El montón más alto es el del 38.",25,"excel-ironcalc"],
  ["stdev-s-y-stdev-p","Desviación estándar","Mira cuatro viajes de cada uno. El azul se aparta siempre 2 minutos de los 20. El rojo se aparta 10.",30,"excel-ironcalc"],
  ["muestra-y-poblacion","Muestra y población","Imagina que pudieras ver las ocho. Las resaltadas son las que cronometraste:",35,"excel-ironcalc"],
  ["var-s-y-var-p","Varianza","Una habitación cuadrada mide 10 metros de lado. Su suelo tiene 100 metros cuadrados, porque 10 × 10 = 100. El 10 y el 100 hablan de la misma habitación. La varianza es como el suelo, y la desviación estándar, como el lado.",40,"excel-ironcalc"],
  ["percentile-inc-y-quartile-inc","PERCENTILE.INC","Pon tus once entregas en fila, de la más rápida a la más lenta. De la primera a la última hay 10 pasos. Camina 9 de los 10 y mira dónde estás:",50,"excel-ironcalc"],
  ["cuartiles","QUARTILE.INC","Escribe los datos ordenados en una tira de papel, con la misma distancia entre ellos. El primero va en un extremo y el último, en el otro. Dóblala por la mitad y vuelve a doblarla por la mitad. Al abrirla hay tres pliegues y cuatro partes iguales.",55,"excel-ironcalc"],
  ["correl","CORREL","Pon una regla sobre los puntos. Aquí todos la tocan, y la relación es total, 1:",60,"excel-ironcalc"],
  ["rank-eq-y-rank-avg","RANK.EQ y RANK.AVG","En un concurso, Ana saca 90 puntos, Luis y Eva sacan 80, y Leo, 70. Luis y Eva comparten la medalla de plata, y no hay bronce. Leo es el cuarto, porque tres personas van delante de él.",70,"excel-ironcalc"],
  ["deteccion-de-valores-atipicos","Detección de valores atípicos","La caja del gráfico es una casa, y a cada lado tiene un jardín que mide una casa y media. Donde acaba el jardín hay una valla. Quien está fuera de la valla está demasiado lejos.",80,"excel-ironcalc"],
]);
group("analisis-de-datos/excel/pronosticos-y-analisis-estadistico",[
  ["definicion","Pronósticos y análisis estadístico","Estás en la parada. Han pasado autobuses a las 8:00, a las 8:10 y a las 8:20. Nadie te lo ha dicho, pero esperas otro a las 8:30. Has mirado lo que ya pasó y has supuesto que seguirá igual.",10,"excel-ironcalc"],
  ["forecast-linear-y-trend","FORECAST.LINEAR","Dibuja un punto por semana. Pon encima una regla, de modo que pase lo más cerca posible de los cinco. Alárgala hasta la semana 6 y mira a qué altura llega.",20,"excel-ironcalc"],
  ["promedio-movil","Promedio móvil","Escribe las seis ventas una debajo de otra. Recorta en un cartón una ventana por la que se vean tres. Ponla sobre las tres primeras y calcula su media. Baja el cartón una semana: por abajo entra una nueva y por arriba sale la más antigua. Vuelve a calcular.",30,"excel-ironcalc"],
  ["forecast-ets","FORECAST.ETS","Estos son tres años de la heladería. Cada cuatro trimestres hay una montaña, y cada montaña es 10 más alta que la anterior. Tapa el gráfico con la mano. ¿Cómo dibujarías el cuarto año?",40,"excel-ironcalc"],
  ["regresion","Regresión lineal","Un bote tiene 10 monedas. Cada semana metes 5. Con esos dos números, 10 al empezar y 5 por semana, cualquiera puede calcular cuántas habrá en cualquier semana. La semana 4 habrá 10 + 5 × 4 = 30.",45,"excel-ironcalc"],
  ["analysis-toolpak-y-regresion","Herramientas para análisis","Compras un taladro y en la caja hay una bolsa con más puntas. La bolsa es tuya desde el primer día. Solo tienes que abrirla una vez; después, cada trabajo consiste en elegir la punta y usarla.",50,"excel-ironcalc"],
  ["pruebas-de-hipotesis","Prueba de hipótesis","Imagina que tu amiga no distingue nada y contesta al azar. En cada vaso acierta la mitad de las veces. Dos aciertos seguidos ya cuestan más: la mitad de la mitad. Y cada vaso nuevo vuelve a partir por dos.",60,"excel-ironcalc"],
  ["t-test","T.TEST","Dos panaderías, Norte y Sur, pesan cuatro panecillos cada una. En los dos dibujos las medias son 20 y 30 gramos. En este, el más ligero de Sur pesa más que cualquiera de Norte:",65,"excel-ironcalc"],
]);
group("analisis-de-datos/excel/importacion-y-conexiones",[
  ["definicion","Importación y conexiones","Copias a mano una receta en tu cuaderno. Si además anotas al lado el título del libro y la página, siempre podrás volver a mirarla. Pegar es copiar la receta. Importar es copiarla y anotar de dónde salió.",10,"excel-ironcalc"],
  ["csv-txt-y-delimitadores","Archivos CSV y delimitadores","Dictas una lista por teléfono y dices también los signos: «nombre coma edad, línea nueva, Ana coma treinta y cuatro». Quien escucha sabe que cada coma cambia de columna y cada línea nueva cambia de fila. Un CSV es ese dictado, escrito.",20,"excel-ironcalc"],
  ["codificacion-utf-8","Codificación UTF-8","Dos amigos se escriben con números en lugar de letras. Funciona mientras los dos usen la misma tabla. Si uno lee el mensaje 1 2 3 con otra, sale otra palabra.",22,"excel-ironcalc"],
  ["deteccion-de-tipos","Detección del tipo de datos","Alguien ordena tus papeles mirándolos por encima. Todo lo que solo lleva cifras va al cajón de los números, y en ese cajón se borran los ceros de delante, porque 00123 y 123 valen lo mismo. Un código debía ir al cajón de los textos.",25,"excel-ironcalc"],
  ["otros-libros-y-carpetas","Importar de otro libro","Un libro es como un mueble con cajones. Lees los rótulos, eliges uno y te llevas una copia de lo que hay dentro. El mueble se queda como estaba.",30,"excel-ironcalc"],
  ["importar-una-carpeta","Importar una carpeta","Tienes un sobre de recibos por cada día. Los vacías todos en una sola pila y, para no perder el rastro, escribes en cada recibo de qué sobre salió.",35,"excel-ironcalc"],
  ["bases-de-datos-y-odbc","Importar de una base de datos","Es como la sala de revistas de una biblioteca. Las revistas no se prestan: vas a la dirección, muestras tu carnet, pides una y te llevas una fotocopia.",40,"excel-ironcalc"],
  ["odbc","ODBC","Hablas español y necesitas algo de alguien que solo habla japonés. No aprendes japonés: hablas con un traductor, siempre en español, y él se encarga del resto.",45,"excel-ironcalc"],
  ["actualizar-y-administrar-conexiones","Actualizar una conexión","Copiaste en un papel el menú que cuelga en la pared del comedor. Cuando lo cambian, tu papel no se entera. Vuelves a la pared, lo copias entero y tiras el papel viejo, con las líneas que hubieras añadido en él.",50,"excel-ironcalc"],
  ["cambiar-origen","Cambiar el origen de una conexión","Tu vecina cambia de número de teléfono. No borras su contacto con todas sus notas. Lo abres y corriges el número.",55,"excel-ironcalc"],
]);
group("analisis-de-datos/excel/power-query",[
  ["definicion","Power Query","La primera vez que usas una cafetera le dices qué hacer: moler, calentar y servir. Desde entonces solo cambias los granos y pulsas un botón. Los granos son nuevos y los pasos son los mismos.",10,"excel-ironcalc"],
  ["pasos-aplicados","Pasos aplicados","Dibujas una casa en un papel. Encima pones una hoja transparente con el jardín y, sobre ella, otra con la cerca. Si ya no quieres el jardín, sacas su hoja. La casa y la cerca siguen ahí.",15,"excel-ironcalc"],
  ["encabezados","Promover los encabezados","En una lista de asistencia alguien escribió «Nombre» en el primer renglón, y al pasar lista llamaron a un alumno llamado Nombre. Esa palabra no es un alumno. Tenía que ir arriba, como título.",18,"excel-ironcalc"],
  ["tipos-y-encabezados","Tipo de una columna","En un formulario de papel, la casilla Fecha tiene hueco para el día, el mes y el año. No hay hueco para la hora, así que nadie la escribe. La casilla decide qué cabe en ella.",20,"excel-ironcalc"],
  ["configuracion-regional","Configuración regional","La misma nota, leída por dos personas:",25,"excel-ironcalc"],
  ["filtrar-y-seleccionar-columnas","Filtrar las filas de una consulta","Tapar no es colar. Si tapas con la mano la pulpa de un vaso de jugo, la pulpa sigue en el vaso. Si pasas el jugo por un colador, al vaso solo llega el jugo.",30,"excel-ironcalc"],
  ["elegir-columnas","Quitar otras columnas","Vas de viaje y le dejas a alguien una nota para hacer tu maleta. Puedes escribir lo que no debe meter o lo que sí. Si en el armario aparece un abrigo nuevo, con la primera nota acaba en la maleta. Con la segunda, no.",35,"excel-ironcalc"],
  ["columna-personalizada-y-condicional","Columna personalizada","La cajera pasa un producto, mira cuántos llevas, mira el precio y escribe el total de esa línea. Después hace lo mismo con la siguiente. Cada línea se calcula con sus propios datos.",40,"excel-ironcalc"],
  ["columna-condicional","Columna condicional","En un almacén hay tres cajas en fila: grande, mediano y pequeño. Tomas un pedido y preguntas en orden: ¿es de 300 o más? A la primera caja. Si no, ¿es de 200 o más? A la segunda. Si tampoco, a la tercera. En cuanto un pedido entra en una caja, dejas de preguntar.",45,"excel-ironcalc"],
  ["recortar-y-limpiar-texto","Recortar y limpiar el texto de una columna","Para saber si dos llaves son iguales, las pones una sobre otra. Si una lleva cinta pegada, no encajan, aunque abran la misma puerta. Primero la limpias y después comparas.",47,"excel-ironcalc"],
  ["valor-null","Valor null","En un restaurante pides sopa, pan y pescado. La sopa vale 5, el pan es gratis y la carta no dice el precio del pescado. ¿Cuánto vas a pagar? No se sabe. Gratis y «no lo dice» no son lo mismo.",48,"excel-ironcalc"],
  ["limpiar-texto-null-y-duplicados","Quitar duplicados en una consulta","En la puerta de una fiesta apuntas a cada persona que entra. Si alguien sale y vuelve, ya está en tu lista y no lo apuntas otra vez. La gente puede pasar cinco veces y tu lista tener tres nombres.",50,"excel-ironcalc"],
  ["group-by","Agrupar por","Vacías una alcancía, o hucha, en la mesa. Haces un montón con las monedas de 5, otro con las de 2 y otro con las de 1. Después cuentas cada montón. No decidiste antes cuántos montones habría: salieron de las monedas.",60,"excel-ironcalc"],
  ["merge","Combinar consultas","En una tintorería cada bolsa lleva un número. En el cuaderno, junto a cada número, está el nombre. Antes de repartir, buscas el número de cada bolsa en el cuaderno y escribes el nombre en la bolsa. Quien trajo dos bolsas tendrá su nombre en las dos.",70,"excel-ironcalc"],
  ["tipos-de-combinacion","Tipos de combinación","Tienes la lista de invitados y la de quienes llegaron. Según lo que quieras saber, te quedas con unas personas o con otras:",75,"excel-ironcalc"],
  ["referencia-de-una-consulta","Referencia de una consulta","La receta de la pizza puede decir «usa la salsa de la página 4» o traer la salsa copiada entera. Un día mejoras la salsa de la página 4. La primera pizza mejora también. La segunda sigue con la salsa vieja.",78,"excel-ironcalc"],
  ["append","Anexar consultas","Dos hojas de firmas de la misma reunión, una por puerta. Grapas la segunda debajo de la primera y tienes una lista más larga. No hay que emparejar a nadie: son personas distintas, y las dos hojas tienen las mismas columnas.",80,"excel-ironcalc"],
  ["pivot-y-unpivot","Anular dinamización de columnas","En el boletín del colegio cada materia es una columna. Para apuntar las notas en tarjetas sueltas, haces una por nota y copias en ella el alumno y la materia. Lo que era un encabezado pasa a estar escrito en la tarjeta.",90,"excel-ironcalc"],
  ["pivot","Columna dinámica","Es el camino contrario al del boletín de la ficha anterior. Tienes un montón de tarjetas con alumno, materia y nota, y quieres el boletín: un alumno por fila y una materia por columna. Si un alumno no tiene tarjeta de una materia, ese hueco queda vacío.",95,"excel-ironcalc"],
  ["parametros-y-lenguaje-m","Lenguaje M","Una receta escrita con cuidado le pone nombre a cada cosa que sale. Después usa ese nombre en la línea siguiente. Al final dice qué se lleva a la mesa.",100,"excel-ironcalc"],
  ["parametros","Parámetro de una consulta","En la entrada de la feria hay un cartel: «altura mínima, 120 cm». En cada atracción miran ese cartel. Si mañana dice 130, cambia para todas, sin avisar a nadie.",105,"excel-ironcalc"],
  ["carga-y-actualizacion","Elegir dónde se carga una consulta","Para la sopa haces antes un caldo. El caldo hace falta, pero no lo llevas a la mesa. A la mesa va la sopa.",110,"excel-ironcalc"],
]);
group("analisis-de-datos/excel/modelo-de-datos-y-power-pivot",[
  ["definicion","Modelo de datos y Power Pivot","En una biblioteca, cada préstamo se anota solo con el número de socio. El barrio no se copia en cada préstamo: está una vez, en la lista de socios. ¿En qué barrio vive quien se llevó «Mapas»? Sigues el 12 hasta esa lista.",10,"excel-ironcalc"],
  ["ventana-de-power-pivot","Ventana de Power Pivot","En una casa ves las habitaciones, pero no los tubos que van por dentro de las paredes. El plano enseña las dos cosas. Si algo se rompe, lo arreglas en la casa, no en el plano.",15,"excel-ironcalc"],
  ["clave-principal-y-clave-externa","Clave principal y clave externa","En una clase hay dos personas que se llaman Ana López. Si un examen dice «Ana López», no sabes de quién es. Si dice «alumno 15», no hay duda.",18,"excel-ironcalc"],
  ["claves-relaciones-y-cardinalidad","Relación de uno a varios","Un autobús lleva a varias personas. Cada persona va en un solo autobús. Por eso el número del autobús se escribe junto a cada persona, y no al revés.",20,"excel-ironcalc"],
  ["tablas-de-hechos-y-de-dimensiones","Tablas de hechos y de dimensiones","Una peluquería tiene una agenda y una libreta de contactos. En la agenda hay una línea por cada cita, y crece todos los días. En la libreta hay una línea por persona, y casi no cambia.",25,"excel-ironcalc"],
  ["esquema-estrella","Esquema en estrella","En un pueblo, todas las calles llegan a la plaza. Para ir de la escuela al mercado, pasas por la plaza. No hay más caminos, así que nadie se pierde.",30,"excel-ironcalc"],
  ["tabla-calendario","Tabla de calendario","Una agenda solo tiene los días en que anotaste algo. El calendario de la pared los tiene todos. Con los dos juntos ves también los días libres.",40,"excel-ironcalc"],
  ["pivot-desde-el-modelo","Tabla dinámica del modelo","En un restaurante, cada silla tiene un número. En la caja queda desde qué silla se pagó y cuánto. En el plano de la sala está en qué mesa va cada silla. Para saber cuánto dejó cada mesa hacen falta las dos listas.",50,"excel-ironcalc"],
  ["recuento-distinto","Recuento distinto","El vigilante de un estacionamiento anota la placa de cada auto que entra. Al final de la semana hay cuatro líneas, pero solo dos autos.",55,"excel-ironcalc"],
]);
group("analisis-de-datos/excel/dax-en-excel",[
  ["definicion","DAX en Excel","DAX es la manera de escribir cuentas dentro del modelo. No señala celdas: llama a las tablas y a las columnas por su nombre.",10,"excel-ironcalc"],
  ["medida","Medida de DAX","Una medida es una cuenta con nombre que Excel repite en cada fila del resumen. Como tiene nombre, puedes usarla para escribir otras cuentas.",15,"excel-ironcalc"],
  ["columnas-calculadas","Columna calculada del modelo","Una columna calculada del modelo añade un dato a cada fila, hecho con los datos que la fila ya tiene.",20,"excel-ironcalc"],
  ["contexto-de-fila","Contexto de fila","El contexto de fila es la fila que DAX tiene delante en cada momento de la cuenta.",25,"excel-ironcalc"],
  ["medidas-y-contexto-de-filtro","Contexto de filtro","El contexto de filtro son las condiciones que deciden qué filas cuenta una medida en cada celda del resumen.",30,"excel-ironcalc"],
  ["sumx","SUMX","SUMX hace la cuenta línea por línea y al final suma.",40,"excel-ironcalc"],
  ["countrows","COUNTROWS","COUNTROWS cuenta filas, sin mirar lo que hay escrito en ellas.",45,"excel-ironcalc"],
  ["distinctcount-y-countrows","DISTINCTCOUNT","DISTINCTCOUNT recorre una columna y cuenta cada valor una sola vez, por mucho que se repita.",50,"excel-ironcalc"],
  ["calculate","CALCULATE","CALCULATE repite una cuenta con un filtro cambiado.",60,"excel-ironcalc"],
  ["divide","DIVIDE","DIVIDE divide, y si no se puede, deja la casilla vacía.",70,"excel-ironcalc"],
  ["related","RELATED","RELATED sigue la relación hasta la otra tabla y vuelve con el dato que le pides.",80,"excel-ironcalc"],
  ["filter","FILTER en DAX","FILTER en DAX es un colador: entra una tabla y sale otra con menos filas.",90,"excel-ironcalc"],
  ["all-y-removefilters","ALL y REMOVEFILTERS","ALL le dice a una cuenta que olvide un filtro.",100,"excel-ironcalc"],
  ["rankx","RANKX","RANKX compara a cada uno con todos sus rivales y dice qué puesto le toca.",110,"excel-ironcalc"],
  ["inteligencia-de-tiempo","Inteligencia de tiempo","La inteligencia de tiempo cambia las fechas que mira una celda. En lugar de «este mes», mira «desde el 1 de enero hasta el final de este mes».",120,"excel-ironcalc"],
  ["dateadd","DATEADD","DATEADD toma las fechas de una celda y las mueve en el calendario.",125,"excel-ironcalc"],
]);
group("analisis-de-datos/excel/dashboards-y-reportes",[
  ["definicion","Dashboards y reportes","Al manejar un auto miras el tablero un segundo: la velocidad, la gasolina y poco más. No puedes pararte a leer. En el taller te dan otra cosa: una hoja con cada pieza y su precio, para leerla con calma.",10,"excel-ironcalc"],
  ["tarjetas-kpi-y-metas","Tarjetas KPI y metas","El contador de pasos del celular no enseña solo 8800. Dice también que querías llegar a 8000 y que te pasaste un 10 %.",20,"excel-ironcalc"],
  ["interactividad","Interactividad","Un interruptor puede encender varias lámparas, pero solo las que tienen el cable conectado a él. Las demás se quedan como estaban.",30,"excel-ironcalc"],
  ["diseno-de-un-dashboard","Diseño de un dashboard","En la portada de un periódico, la noticia más importante va arriba y con letras enormes. Debajo hay una foto que la acompaña. Los detalles están en las páginas de dentro.",35,"excel-ironcalc"],
  ["diseno-y-actualizacion","Actualizar un dashboard","En el estadio, el marcador cambia solo con cada gol. En la calle, un bar tiene el resultado en una pizarra, y alguien lo escribe con tiza. Por eso pone también hasta qué minuto llega.",40,"excel-ironcalc"],
]);
group("analisis-de-datos/excel/analisis-de-escenarios",[
  ["definicion","Análisis de escenarios","Antes de salir miras el mapa del celular. En auto tardas 20 minutos. Pulsas «a pie» y dice 90. No has salido de casa: cambiaste una sola cosa y viste la consecuencia.",10,"excel-ironcalc"],
  ["goal-seek","Buscar objetivo","Abres la ducha. No sabes cuánto hay que girar la llave, pero sí qué temperatura quieres. Giras un poco, notas el agua y corriges, hasta que está bien.",20,"excel-ironcalc"],
  ["scenario-manager","Administrador de escenarios","En algunos autos el asiento tiene memoria. El botón 1 guarda tu posición y el 2, la de otra persona. Pulsas uno y el asiento se coloca entero: altura, distancia y respaldo a la vez. La posición que tenía antes se pierde, salvo que esté guardada en otro botón.",30,"excel-ironcalc"],
  ["data-tables","Tabla de datos","En la tienda de fotocopias hay un cartel. Alguien hizo la misma cuenta una vez por línea, y tú solo buscas la tuya.",40,"excel-ironcalc"],
  ["tabla-de-datos-con-dos-entradas","Tabla de datos con dos entradas","En la agencia de envíos hay un cartel en la pared. A la izquierda está el peso y arriba, el destino. Pones un dedo en tu peso, otro en tu destino, y donde se cruzan está el precio.",45,"excel-ironcalc"],
  ["solver","Solver","Preparas la maleta para un viaje en avión. Hay un límite de peso y otro de espacio. No metes solo lo que más te gusta: buscas la mezcla que más te sirve sin pasarte de ninguno de los dos.",50,"excel-ironcalc"],
]);
group("analisis-de-datos/excel/funciones-financieras-y-presupuestos",[
  ["definicion","Funciones financieras y presupuestos","Mira los movimientos de una cuenta del banco. Cada línea dice cuándo pasó y cuánto dinero fue. El signo dice hacia dónde: con + entró en la cuenta y con − salió.",10,"excel-ironcalc"],
  ["tasa-de-interes","Tasa de interés","El dinero prestado se alquila, como una bici. Nadie dice «la bici cuesta 5». Dice «5 la hora», porque el precio de un alquiler no se entiende sin su tiempo.",15,"excel-ironcalc"],
  ["valor-presente","Valor presente","Pones 100 en una cuenta que paga el 10 % al año. Al cabo de un año hay 110. Al segundo año el 10 % se calcula sobre 110, y hay 121.",18,"excel-ironcalc"],
  ["pmt","PMT","Imagina que cada mes devuelves 100 más el interés de lo que aún debes. El primer mes debes 1200: pagas 100 + 12 = 112. El último mes solo debes 100: pagas 100 + 1 = 101. Son doce pagos distintos.",20,"excel-ironcalc"],
  ["npv-e-irr","NPV","Tienes 10 dólares y 10 euros. No dices «tengo 20»: primero pasas todo a una sola moneda y después sumas.",30,"excel-ironcalc"],
  ["irr","IRR","En el salto de altura se sube el listón poco a poco. Lo pasas a 1.10, lo pasas a 1.15 y lo tiras a 1.20. Lo más alto que puedes saltar, tu límite, está entre 1.15 y 1.20.",35,"excel-ironcalc"],
  ["xnpv-y-xirr","XNPV","Alquilas un auto dos veces, a 20 por día. La primera vez lo tienes 3 días y la segunda, 30. Son dos alquileres, pero nadie te cobraría lo mismo por los dos.",40,"excel-ironcalc"],
  ["xirr","XIRR","Dos autos recorren 60 kilómetros. Uno tarda 30 minutos y el otro, 90. Para compararlos no hace falta que los dos viajen justo una hora: se dice cuánto harían en una hora.",45,"excel-ironcalc"],
  ["presupuesto-y-forecast","Presupuesto","Vas al mercado con una lista y lo que piensas gastar en cada cosa. Al volver, pones al lado lo que dice el ticket:",50,"excel-ironcalc"],
  ["proyeccion-de-cierre","Proyección de cierre","Pensabas tardar 60 minutos en auto. A mitad de camino, el mapa del celular dice que llegarás más tarde. Ha juntado lo que ya has tardado con lo que calcula que falta.",55,"excel-ironcalc"],
]);
group("analisis-de-datos/excel/control-de-calidad-y-conciliacion",[
  ["definicion","Control de calidad y conciliación","Por la mañana suben 30 personas al autobús de una excursión. Antes de volver, la guía cuenta los asientos ocupados.",10,"excel-ironcalc"],
  ["unicidad-y-granularidad","Granularidad","En una boda hay esta lista de invitaciones:",20,"excel-ironcalc"],
  ["integridad-referencial","Integridad referencial","En el guardarropa de un teatro cuelgan tu abrigo en una percha con número y te dan un papel con el mismo número.",30,"excel-ironcalc"],
  ["completitud-y-rangos","Completitud","En la inscripción a una carrera, las casillas con asterisco hay que llenarlas:",40,"excel-ironcalc"],
  ["valores-validos","Valores válidos","En una clínica anotan la temperatura de tres personas:",45,"excel-ironcalc"],
  ["cruces-y-conciliacion","Conciliación","Ana y Leo viajan juntos y cada uno apunta lo que gastan entre los dos. Al volver comparan sus libretas:",50,"excel-ironcalc"],
  ["cruzar-dos-listas","Cruzar dos listas","Invitas a tres personas a cenar y vienen tres. ¿Todo bien? Pones las dos listas en una sola:",55,"excel-ironcalc"],
  ["control-de-errores-y-excepciones","Lista de excepciones","En el control del aeropuerto, todas las maletas pasan por una máquina. Solo algunas se apartan:",60,"excel-ironcalc"],
]);
group("analisis-de-datos/excel/auditoria-y-rendimiento",[
  ["definicion","Auditoría y rendimiento","En la cafetería te traen la cuenta. Dice que el total es 31, y repasas cada línea:",10,"excel-ironcalc"],
  ["mostrar-formulas","Mostrar fórmulas","Tres personas traen un flan a una fiesta. Los tres se ven iguales. Pides que cada una ponga su receta al lado:",15,"excel-ironcalc"],
  ["precedentes-y-dependientes","Precedentes y dependientes","El agua de un pueblo sale de un manantial, llega a un depósito y de ahí va a la fuente de la plaza.",20,"excel-ironcalc"],
  ["evaluar-formula-y-errores","Evaluar fórmula","En un video, un mago hace desaparecer una moneda. A velocidad normal no ves cómo. Lo pasas imagen por imagen:",30,"excel-ironcalc"],
  ["comprobacion-de-errores","Comprobación de errores","El corrector del celular subraya las palabras que no conoce:",35,"excel-ironcalc"],
  ["referencias-circulares","Referencias circulares","Buscas una palabra en un diccionario mal hecho:",40,"excel-ironcalc"],
  ["calculo-automatico-y-manual","Cálculo automático y manual","En la cancha del barrio, el marcador lo cambia una persona a mano:",50,"excel-ironcalc"],
  ["funciones-volatiles","Funciones volátiles","Hay un dado sobre una mesa que tiembla con cualquier toque:",55,"excel-ironcalc"],
  ["rangos-acotados-y-funciones-volatiles","Rangos acotados","Perdiste las llaves en tu habitación. Puedes buscarlas allí o en todo el edificio:",60,"excel-ironcalc"],
  ["calculos-repetidos","Cálculos repetidos","En una fiesta hay 8 personas y todas quieren saber cuántas son.",65,"excel-ironcalc"],
]);
group("analisis-de-datos/excel/archivos-colaboracion-y-proteccion",[
  ["definicion","Archivos, colaboración y protección","La lista de compras está pegada en el refrigerador. Todos escriben en la misma, así que siempre está completa. Si cada quien se lleva una fotocopia, lo que uno escribe en la suya no aparece en las demás.",10,"excel-ironcalc"],
  ["xlsx-xlsm-y-csv","XLSX, XLSM y CSV","Una amiga te pide tu receta de pan. Puedes prestarle el cuaderno entero o mandarle una foto de esa página. En la foto se lee la receta, pero no están las demás páginas, ni el reverso, donde hiciste las cuentas.",20,"excel-ironcalc"],
  ["proteccion-de-hoja-y-libro","Proteger una hoja","Un mueble tiene varios cajones y una palanca. Cada cajón trae un gancho. Con la palanca arriba, los ganchos no hacen nada. Al bajarla, sujeta por el gancho todos los cajones que lo tengan. Si quieres seguir abriendo el de los lápices, le quitas antes el gancho.",30,"excel-ironcalc"],
  ["proteger-la-estructura-del-libro","Proteger la estructura del libro","Un cuaderno de argollas guarda hojas de papel. Si les pones un candado a las argollas, nadie puede sacar una hoja, meter otra ni cambiarlas de orden. Pero el cuaderno se abre, y se puede escribir en cada página.",35,"excel-ironcalc"],
  ["contrasena-de-apertura","Contraseña para abrir un libro","Una postal la lee cualquiera que la tenga en la mano. Una carta dentro de una caja con llave, no: antes hay que abrir la caja.",37,"excel-ironcalc"],
  ["compartir-un-libro","Compartir un libro","A tu hermana le das una llave de tu casa: entra, riega las plantas y mueve lo que haga falta. A un amigo lo recibes de visita: mira, pero no toca nada. La casa es la misma para los dos.",38,"excel-ironcalc"],
  ["coautoria-comentarios-e-historial","Coautoría","Dos personas escriben en el mismo pizarrón. Si cada una usa su parte, quedan las dos cosas. Si escriben en el mismo lugar, se lee lo último, porque para escribirlo hubo que borrar lo de antes.",40,"excel-ironcalc"],
  ["comentarios","Comentarios","En la receta de un pastel, Marta pega una nota adhesiva junto al azúcar: «¿No es mucha?». Luis contesta debajo: «No, es para el grande». La receta sigue igual, y la duda queda al lado de lo que pregunta.",43,"excel-ironcalc"],
  ["historial-de-versiones","Historial de versiones","Una familia construye su casa y toma una foto cada semana. Si un día alguien derriba una pared, en la foto de la semana anterior se ve cómo era.",46,"excel-ironcalc"],
  ["vinculos-externos","Vínculos externos","En tu cuaderno tienes: «La hora del autobús está en el cartel de la calle Sol». El cartel se muda a la calle Luna. Tú vas a la calle Sol, no lo encuentras y te quedas con la última hora que habías copiado.",50,"excel-ironcalc"],
]);
group("analisis-de-datos/excel/macros-y-vba",[
  ["definicion","Macros y VBA","Algunos pianos eléctricos tienen un botón para grabar. Lo pulsas, tocas una canción y lo pulsas otra vez. Desde entonces el piano toca solo la canción cuando se lo pides, con las mismas teclas y en el mismo orden. Si te equivocaste en una nota, también la repite.",10,"excel-ironcalc"],
  ["habilitar-contenido","Abrir un libro con macros","Tocan a la puerta: «Vengo a revisar el gas». Si llamaste tú al técnico, abres. Si no esperabas a nadie, no abres, por mucho que insista. Primero llamas a la compañía y preguntas.",15,"excel-ironcalc"],
  ["codigo-de-una-macro","El código de una macro","El piano que grabó tu canción también puede imprimir la partitura: cada renglón dice qué nota tocar. Si en el tercero hay un fa y querías un mi, corriges ese renglón. No tocas la canción de nuevo.",17,"excel-ironcalc"],
  ["editor-vba-y-procedimientos","Escribir un procedimiento Sub","En un cuaderno de cocina, cada receta tiene un título, sus pasos y un final. Si alguien pide «sopa», abres el cuaderno, buscas ese título y sigues sus pasos hasta el final. No cocinas el cuaderno entero.",20,"excel-ironcalc"],
  ["objetos-rangos-y-variables","Objetos y propiedades","«Pinta la puerta de rojo», te dicen por teléfono. ¿Qué puerta? Pintarías la que tienes delante. «Pinta de rojo la puerta de la casa 5 de la calle Luna» no deja dudas, estés en la calle que estés.",30,"excel-ironcalc"],
  ["variables","Variables con Dim y Option Explicit","Preparas una cena. Cuentas a los invitados una sola vez y lo anotas en un papelito: «invitados: 6». Miras el papelito para saber cuántos platos poner y otra vez para saber cuántos panes comprar, dos por persona. Al terminar la cena, tiras el papelito.",35,"excel-ironcalc"],
  ["if-then-else","Decidir con If","En la entrada del metro acercas la tarjeta. Si tiene saldo, la puerta se abre. Si no, se enciende una luz roja. Pasa una cosa o la otra, nunca las dos.",37,"excel-ironcalc"],
  ["condiciones-y-bucles","Repetir con For Each","Tienes un montón de cartas y quieres saber cuántas son facturas. Tomas la primera, la miras y, si es una factura, haces una raya en un papel. Tomas la siguiente y repites. Cuando se acaba el montón, cuentas las rayas.",40,"excel-ironcalc"],
  ["for-next-y-cells","Recorrer filas con For y Cells","El vigilante de un hotel recorre las habitaciones de la 2 a la 9. En cada una mira la cama y, si no hay nadie, apaga la lámpara. No le basta con «la siguiente cama». Con el número de la habitación encuentra las dos cosas: la cama de la 4 y la lámpara de la 4.",45,"excel-ironcalc"],
  ["eventos-y-formularios","Eventos","La luz del refrigerador se enciende sola al abrir la puerta. Nadie pulsa un interruptor: lo tiene la propia puerta, en el marco. Si el interruptor estuviera en otra pared, abrir la puerta no encendería nada.",50,"excel-ironcalc"],
  ["userform","Un formulario propio con UserForm","En la recepción de un hospital no te dejan escribir en el libro de visitas. Te dan un papel con un renglón: «Nombre». Lo rellenas y lo entregas. La persona de recepción copia el dato en la línea correcta y tira el papel.",55,"excel-ironcalc"],
]);
group("analisis-de-datos/excel/office-scripts-y-automatizacion-de-flujos",[
  ["definicion","Office Scripts y automatización de flujos","Si pegas la receta del pan en tu refrigerador, solo sirve en tu cocina. Si la guardas en tu celular, puedes hacer ese pan en cualquier cocina donde entres. La receta no está en la cocina: va contigo.",10,"excel-ironcalc"],
  ["codigo-de-un-script","El código de un script","Le pides a alguien que deje un sobre. Si le dices «en la oficina donde yo esté», el sobre puede acabar en cualquier sitio. Si le das la dirección completa, en orden y sin saltarte nada, siempre llega al mismo cajón.",15,"excel-ironcalc"],
  ["leer-y-escribir-matrices","Leer y escribir matrices","Quieres pasar la lista de la pizarra a una cartulina que está en otro salón. No vas y vienes por cada palabra. Copias la lista entera en un papel, caminas una vez y la pasas completa.",20,"excel-ironcalc"],
  ["power-automate","Power Automate","Algo pone en marcha la alarma de una casa: se abre una ventana. Entonces la alarma hace varias cosas, siempre en el mismo orden: suena la sirena y te llega un mensaje. Nadie tiene que estar ahí.",30,"excel-ironcalc"],
  ["programar-un-flujo","Programar un flujo","El riego automático abre el agua a las 6, haya alguien en casa o no. Solo mira su propio reloj. Si ese reloj tiene la hora de otra ciudad, riega a las 6 de allá.",35,"excel-ironcalc"],
]);
group("analisis-de-datos/google-sheets/celdas-y-rangos",[
  ["hoja","Hoja","Una hoja es un papel cuadriculado. Las columnas van de arriba abajo y se nombran con letras. Las filas van de izquierda a derecha y se nombran con números.",5,"google-sheets-ironcalc"],
  ["celda","Celda","Cada casilla de una hoja es una celda. Su dirección es la letra de su columna y el número de su fila, en ese orden: B3 es el cruce de la columna B y la fila 3.",7,"google-sheets-ironcalc"],
  ["definicion","Celdas y rangos","Una fórmula es una cuenta que la celda guarda y Google Sheets hace por ti. La celda muestra el resultado. Lo que guarda se lee en la barra de fórmulas (Formula bar), encima de la cuadrícula.",10,"google-sheets-ironcalc"],
  ["rango-contiguo","Rango contiguo","Un rango es un bloque de celdas vecinas. Se nombra con la primera celda, dos puntos y la última: B2:B4 va de B2 a B4, las dos incluidas. Los dos puntos se leen «hasta».",20,"google-sheets-ironcalc"],
  ["hojas-y-libros","Hojas y libros","Una hoja de cálculo es como un cuaderno y sus hojas son las páginas. Los nombres se parecen, pero la hoja de cálculo contiene las hojas.",30,"google-sheets-ironcalc"],
  ["seleccionar-y-editar","Seleccionar y editar","Editar es corregir lo que ya está escrito, no empezar de nuevo. Un clic solo elige la celda; si entonces escribes, lo nuevo ocupa el lugar de todo lo anterior. Un doble clic entra en la celda y te deja tocar solo una parte.",40,"google-sheets-ironcalc"],
  ["autorrelleno","Autorrelleno","Escribes la primera fórmula y el autorrelleno escribe las de abajo. Cada una usa los datos de su propia fila.",50,"google-sheets-ironcalc"],
]);
group("analisis-de-datos/google-sheets/referencias",[
  ["definicion","Referencias","En =Ventas!J2*2 hay dos piezas. Una mira lo que diga J2 de Ventas, como quien mira el reloj para saber la hora. La otra es un número que tú escribiste, y ahí se queda.",10,"google-sheets-ironcalc"],
  ["otra-hoja","Referencias a otra hoja","El espacio parte el nombre en dos: Google Sheets lee Precios por un lado y 2026 por otro. Las comillas simples son como los bordes de una etiqueta. Todo lo que queda entre ellas es un solo nombre.",15,"google-sheets-ironcalc"],
  ["relativas","Relativas","Una fórmula copiada dice lo mismo desde su nuevo lugar. Es como decir «la casa de al lado»: si te mudas, la casa de al lado es otra.",20,"google-sheets-ironcalc"],
  ["absolutas","Absolutas","El signo $ es un candado para lo que va justo después. En $B$1, el primero cierra la letra B y el segundo, el número 1. Con los dos cerrados, la copia no puede mover la referencia.",30,"google-sheets-ironcalc"],
  ["mixtas","Mixtas","A veces basta un candado. Si el dato está siempre en la misma columna, cierras la letra. Si está siempre en la misma fila, cierras el número.",40,"google-sheets-ironcalc"],
  ["rangos-con-nombre","Rangos con nombre","Es como guardar un contacto en el celular: buscas a tu hermana por su nombre y el teléfono sabe qué número marcar. Aquí escribes paquetes_pedidos y Google Sheets sabe a qué celda ir.",50,"google-sheets-ironcalc"],
]);
group("analisis-de-datos/google-sheets/tipos-y-formatos",[
  ["formato-de-numero","Formato de número","Una celda guarda un valor, y el formato de número decide cómo se muestra. Es como escribir una cantidad con o sin el signo de pesos: la cantidad es la misma.",3,"google-sheets-ironcalc"],
  ["porcentaje","Porcentaje","25% significa 25 de cada 100: 25 ÷ 100 = 0.25. La hoja guarda 0.25, y el formato Porcentaje lo muestra como 25%.",6,"google-sheets-ironcalc"],
  ["definicion","Tipos y formatos","Piensa en un frasco de cocina. El formato es su etiqueta y el tipo es lo que hay dentro: sal o azúcar. Puedes cambiar la etiqueta las veces que quieras, y el contenido sigue siendo el mismo.",10,"google-sheets-ironcalc"],
  ["numeros-y-texto","Números y texto","Google Sheets mira lo que escribes y adivina su tipo. Si solo ve cifras, supone que es una cantidad, y como cantidad 001 y 1 son lo mismo. El apóstrofo es como una nota de «frágil» en una caja: pide que la dejen tal como está.",20,"google-sheets-ironcalc"],
  ["moneda-y-decimales","Moneda y decimales","El formato Moneda es un sello con un solo dibujo: la moneda del país que sigue tu archivo. Para las demás necesitas otro sello. Cambiar de sello no cambia el dinero: el número de la celda es el mismo.",30,"google-sheets-ironcalc"],
  ["fecha-como-numero","Fecha como número","La hoja numera los días uno tras otro, como las páginas de un calendario muy largo. Ese número es el número de serie de la fecha, y el formato de fecha lo muestra como día, mes y año.",35,"google-sheets-ironcalc"],
  ["fechas-y-horas","Fechas y horas","Si un día entero vale 1, medio día vale 0.5 y un cuarto de día, 0.25. Las horas son porciones de ese 1, como las de una pizza.",40,"google-sheets-ironcalc"],
  ["configuracion-regional","Configuración regional","Los países escriben los números y las fechas con reglas distintas, igual que en unos se conduce por la derecha y en otros por la izquierda. Ninguna es mejor; lo peligroso es mezclarlas. La configuración regional le dice al archivo cuál seguir.",50,"google-sheets-ironcalc"],
]);
group("analisis-de-datos/google-sheets/operadores-y-formulas",[
  ["definicion","Operadores y fórmulas","Una fórmula es una frase corta: «cantidad por precio». Tiene dos cosas, la cantidad y el precio, y una palabra que dice qué hacer con ellas, «por». En la fórmula, esa palabra es un signo.",10,"google-sheets-ironcalc"],
  ["aritmetica","Aritmética","Es una calculadora escrita. Como el teclado no tiene × ni ÷, se usan * y /. El quinto signo, ^, multiplica un número por sí mismo.",20,"google-sheets-ironcalc"],
  ["prioridad-y-parentesis","Prioridad y paréntesis","Es como la fila de un aeropuerto. Multiplicar y dividir tienen paso preferente; sumar y restar esperan. Lo que va entre paréntesis pasa antes que nadie.",25,"google-sheets-ironcalc"],
  ["comparaciones","Comparaciones","Una comparación es una pregunta que solo admite dos respuestas, sí o no. Google Sheets contesta TRUE (verdadero) si es que sí y FALSE (falso) si es que no.",30,"google-sheets-ironcalc"],
  ["concatenacion-con","Concatenación con &","El signo & es el enganche entre dos vagones de tren: une el de la izquierda con el de la derecha y no pone nada en medio. Si quieres un guion o un espacio, es otro vagón y también se engancha.",40,"google-sheets-ironcalc"],
  ["porcentajes","Porcentajes","El importe completo es el 100%, como una pizza entera. Si quitas el 20%, queda el 80%. No hace falta calcular lo que quitas: basta con tomar la parte que queda.",50,"google-sheets-ironcalc"],
  ["funciones-y-argumentos","Funciones y argumentos","Una función es como una máquina con nombre. Le metes los datos en el orden que pide y sale un resultado. No necesitas saber qué ocurre dentro.",60,"google-sheets-ironcalc"],
]);
group("analisis-de-datos/google-sheets/agregacion",[
  ["definicion","Agregación","Es como el marcador de un partido, que resume muchas jugadas en un número. Los importes de Ventas son 200, 300, 600, 100, 300, 400, 200 y 300, y el resumen depende de lo que quieras saber:",10,"google-sheets-ironcalc"],
  ["sum","SUM","SUM es una canasta: le señalas un tramo del estante y echa dentro todo lo que hay. Las dos fórmulas de abajo suman las cantidades 2, 1, 2 y 1 de Ventas:",20,"google-sheets-ironcalc"],
  ["average","AVERAGE","Tres amigos tienen 2, 6 y 4 caramelos. Los juntan, son 12, y los reparten por igual. A cada uno le tocan 4, y ese es el promedio.",30,"google-sheets-ironcalc"],
  ["count","COUNT","COUNT es como el torniquete del metro, pero solo deja pasar números. No los suma: cuenta cuántos pasaron.",40,"google-sheets-ironcalc"],
  ["counta","COUNTA","COUNTA cuenta las sillas ocupadas, sin mirar quién está sentado. En la columna C de Clientes hay cuatro sillas ocupadas y una libre, la de Diego:",50,"google-sheets-ironcalc"],
  ["countblank","COUNTBLANK","Ahora cuentas las sillas libres. En la columna E de Clientes, email, hay una: la de Diego.",60,"google-sheets-ironcalc"],
  ["countunique","COUNTUNIQUE","Al pasar lista, cada nombre se cuenta la primera vez que aparece. Las demás veces ya está contado.",70,"google-sheets-ironcalc"],
  ["min-y-max","MIN y MAX","Pon a los números en fila, del más bajo al más alto, como en una foto escolar. Los que quedan en las puntas son los valores extremos.",80,"google-sheets-ironcalc"],
  ["product","PRODUCT","SUM pone un + entre los números del rango. PRODUCT pone un *. Con 2, 3 y 4 en las celdas B2, B3 y B4:",85,"google-sheets-ironcalc"],
  ["product-y-sumsq","PRODUCT y SUMSQ","La superficie de un cuadrado es su lado multiplicado por sí mismo. Primero calculas la de cada alfombra y después las juntas.",90,"google-sheets-ironcalc"],
  ["sumproduct","SUMPRODUCT","Es lo que hace la caja del supermercado. Multiplica las unidades de cada producto por su precio y lo va sumando. Con los tres primeros pedidos de Ventas:",100,"google-sheets-ironcalc"],
  ["average-weighted","AVERAGE.WEIGHTED","Escribe el precio de cada cuaderno por separado: 100, 100 y 300. Ahora el 100 aparece dos veces y tira del promedio hacia abajo.",110,"google-sheets-ironcalc"],
  ["subtotal","SUBTOTAL","SUBTOTAL es una cámara: solo entra en la foto lo que está a la vista. SUM, en cambio, trabaja con la lista completa. Con cuatro pedidos de 700, 500, 400 y 800, y el de 400 oculto:",120,"google-sheets-ironcalc"],
]);
group("analisis-de-datos/google-sheets/agregaciones-con-condiciones",[
  ["definicion","Agregaciones con condiciones","Repasas la lista con un marcador en la mano. Pintas solo las filas que valen y sumas esas. Las otras siguen ahí, sin pintar.",10,"google-sheets-ironcalc"],
  ["sumif","SUMIF","Cada venta deja un recibo con un nombre. Haces un montón por persona y sumas cada montón:",15,"google-sheets-ironcalc"],
  ["sumif-y-sumifs","SUMIF y SUMIFS","En la puerta de un concierto te piden la entrada y un documento. Con una sola cosa no pasas.",20,"google-sheets-ironcalc"],
  ["countif","COUNTIF","Así se cuentan los votos: sacas los papeles uno por uno y sumas uno cada vez que lees el nombre que buscas.",25,"google-sheets-ironcalc"],
  ["countif-y-countifs","COUNTIF y COUNTIFS","En un cajón buscas camisetas azules de talla M. Las miras una por una, y solo cuentas la que es azul y además M.",30,"google-sheets-ironcalc"],
  ["averageif-y-averageifs","AVERAGEIF y AVERAGEIFS","Dos grupos hicieron el mismo examen. Para saber cómo le fue al grupo A, juntas solo sus notas, 8 y 6, y las repartes entre dos, no entre cuatro. Da 7.",40,"google-sheets-ironcalc"],
  ["minifs-y-maxifs","MINIFS y MAXIFS","Buscas el vuelo más barato sin escalas. Primero tachas los que hacen escala, aunque cuesten poco. Después comparas los que quedan.",50,"google-sheets-ironcalc"],
  ["countuniqueifs","COUNTUNIQUEIFS","Pasas lista y te saltas a dos clases de personas: las que no cumplen y las que ya contaste.",60,"google-sheets-ironcalc"],
  ["comodines","Comodines","En algunos juegos de cartas, el comodín vale por la carta que te falta. Aquí vale por las letras que no conoces:",65,"google-sheets-ironcalc"],
  ["criterios-con-operadores-y-comodines","Criterios con operadores y comodines","En un parque de diversiones, un cartel dice: «Para subir hay que medir 120 cm o más». No pide una altura exacta, sino llegar a la raya o pasarla.",70,"google-sheets-ironcalc"],
]);
group("analisis-de-datos/google-sheets/funciones-logicas",[
  ["definicion","Funciones lógicas","En la mesa de empaque hay una regla: si el pedido llega a 500, papel de regalo; si no, una bolsa. Primero contestas la pregunta y después haces lo que toca.",10,"google-sheets-ironcalc"],
  ["if","IF","Antes de salir miras por la ventana. Si llueve, llevas paraguas; si no llueve, lentes de sol. Siempre llevas una de las dos cosas, y nunca las dos.",20,"google-sheets-ironcalc"],
  ["ifs","IFS","En una feria, el premio depende de tus puntos. Quien atiende lee la lista desde arriba y te da el primero al que llegas:",30,"google-sheets-ironcalc"],
  ["switch","SWITCH","Es un diccionario muy pequeño. Buscas la palabra en la primera columna y lees lo que tiene al lado:",40,"google-sheets-ironcalc"],
  ["and","AND","En el banco, una caja fuerte se abre con dos llaves: la tuya y la del empleado. Si falta una, no se abre.",43,"google-sheets-ironcalc"],
  ["or","OR","Una casa tiene dos puertas, la de delante y la de atrás. Para entrar te sirve cualquiera que esté abierta. Solo te quedas fuera si las dos están cerradas.",45,"google-sheets-ironcalc"],
  ["not","NOT","El cartel de una tienda tiene dos caras: abierto y cerrado. Si lo giras, dice lo contrario.",47,"google-sheets-ironcalc"],
  ["and-or-not-xor","AND OR NOT XOR","Una luz de escalera tiene un interruptor abajo y otro arriba. Con la luz apagada, tocas uno y se enciende. Si tocas también el otro, se vuelve a apagar.",50,"google-sheets-ironcalc"],
  ["true-y-false","TRUE y FALSE","En un examen de verdadero o falso no escribes una frase ni haces una cuenta: marcas una de dos opciones. TRUE y FALSE son esas dos marcas. Para la hoja no son ni un texto ni un número.",60,"google-sheets-ironcalc"],
]);
group("analisis-de-datos/google-sheets/vacios-errores-y-diagnostico",[
  ["definicion","Vacíos, errores y diagnóstico","Distingue datos ausentes, tipos incorrectos y fallas de cálculo.",10,"google-sheets-ironcalc"],
  ["isblank","ISBLANK","Comprueba si una celda está realmente vacía.",20,"google-sheets-ironcalc"],
  ["isnumber-e-istext","ISNUMBER e ISTEXT","Comprueban tipos de valores.",30,"google-sheets-ironcalc"],
  ["iferror","IFERROR","Reemplaza cualquier error de una expresión.",40,"google-sheets-ironcalc"],
  ["ifna-e-isna","IFNA e ISNA","IFNA reemplaza exclusivamente #N/A; ISNA lo detecta.",50,"google-sheets-ironcalc"],
  ["iserror-y-error-type","ISERROR y ERROR.TYPE","ISERROR detecta errores; ERROR.TYPE identifica su categoría.",60,"google-sheets-ironcalc"],
  ["errores-frecuentes","Errores frecuentes","#N/A indica ausencia; #REF! referencia inválida o salida bloqueada; #VALUE! tipo incorrecto; #DIV/0! división inválida; #NAME? nombre desconocido.",70,"google-sheets-ironcalc"],
  ["type-e-isformula","TYPE e ISFORMULA","TYPE devuelve un código del tipo de dato; ISFORMULA comprueba si una celda contiene una fórmula.",80,"google-sheets-ironcalc"],
  ["formulatext-isref-y-cell","FORMULATEXT, ISREF y CELL","Permiten inspeccionar expresiones, referencias válidas y metadatos de una celda.",90,"google-sheets-ironcalc"],
]);
group("analisis-de-datos/google-sheets/busqueda-y-referencia",[
  ["definicion","Búsqueda y referencia","Recupera información de otra tabla usando una clave, como un JOIN de consulta.",10,"google-sheets-ironcalc"],
  ["vlookup","VLOOKUP","Busca en la primera columna del rango y devuelve una columna a la derecha.",20,"google-sheets-ironcalc"],
  ["hlookup","HLOOKUP","Busca horizontalmente en la primera fila y devuelve otra fila.",30,"google-sheets-ironcalc"],
  ["xlookup","XLOOKUP","Busca en un rango y devuelve el elemento correspondiente de otro rango.",40,"google-sheets-ironcalc"],
  ["index","INDEX","Recupera un valor por número de fila y columna dentro de un rango.",50,"google-sheets-ironcalc"],
  ["match-y-xmatch","MATCH y XMATCH","Devuelven la posición de una coincidencia; XMATCH usa exacta por defecto.",60,"google-sheets-ironcalc"],
  ["index-y-match","INDEX y MATCH","Combina posición de una clave con extracción de un valor.",70,"google-sheets-ironcalc"],
  ["lookup-y-coincidencia-aproximada","LOOKUP y coincidencia aproximada","Encuentra el valor asociado al umbral inferior en un rango ordenado.",80,"google-sheets-ironcalc"],
  ["choose","CHOOSE","Selecciona una opción según su índice numérico.",90,"google-sheets-ironcalc"],
  ["offset-e-indirect","OFFSET e INDIRECT","OFFSET desplaza una referencia; INDIRECT interpreta texto como dirección.",100,"google-sheets-ironcalc"],
  ["row-column-rows-columns","ROW COLUMN ROWS COLUMNS","ROW y COLUMN indican posición; ROWS y COLUMNS cuentan dimensiones.",110,"google-sheets-ironcalc"],
  ["address","ADDRESS","Construye una referencia como texto.",120,"google-sheets-ironcalc"],
]);
group("analisis-de-datos/google-sheets/texto",[
  ["definicion","Texto","Las funciones de texto extraen y transforman cadenas.",10,"google-sheets-ironcalc"],
  ["left-right-mid","LEFT RIGHT MID","Extraen caracteres del inicio, final o posición indicada.",20,"google-sheets-ironcalc"],
  ["len","LEN","Cuenta caracteres incluidos espacios.",30,"google-sheets-ironcalc"],
  ["trim-y-clean","TRIM y CLEAN","TRIM ajusta espacios normales; CLEAN elimina caracteres de control ASCII no imprimibles.",40,"google-sheets-ironcalc"],
  ["upper-lower-proper","UPPER LOWER PROPER","Cambian mayúsculas, minúsculas o capitalización de palabras.",50,"google-sheets-ironcalc"],
  ["find-y-search","FIND y SEARCH","Devuelven la posición de un fragmento; FIND distingue mayúsculas, SEARCH no.",60,"google-sheets-ironcalc"],
  ["replace-y-substitute","REPLACE y SUBSTITUTE","REPLACE cambia por posición; SUBSTITUTE por coincidencia textual.",70,"google-sheets-ironcalc"],
  ["concat-y-concatenate","CONCAT y CONCATENATE","CONCAT une dos valores; CONCATENATE puede unir varios.",80,"google-sheets-ironcalc"],
  ["textjoin-y-join","TEXTJOIN y JOIN","Unen elementos con delimitador; TEXTJOIN permite ignorar vacíos.",90,"google-sheets-ironcalc"],
  ["split","SPLIT","Divide texto por un delimitador y devuelve columnas.",100,"google-sheets-ironcalc"],
  ["exact","EXACT","Compara texto distinguiendo mayúsculas.",110,"google-sheets-ironcalc"],
  ["char-code-rept-t","CHAR CODE REPT T","CHAR convierte código en carácter, CODE hace lo inverso, REPT repite texto y T devuelve texto o cadena vacía.",120,"google-sheets-ironcalc"],
]);
group("analisis-de-datos/google-sheets/conversiones",[
  ["definicion","Conversiones","Transforman un valor entre representaciones numéricas y textuales.",10,"google-sheets-ironcalc"],
  ["value","VALUE","Interpreta texto según los formatos reconocidos por la región.",20,"google-sheets-ironcalc"],
  ["text-y-to-text","TEXT y TO_TEXT","TEXT aplica un patrón y devuelve texto; TO_TEXT convierte a texto sin elegir patrón explícito.",30,"google-sheets-ironcalc"],
  ["to-pure-number-y-n","TO_PURE_NUMBER y N","TO_PURE_NUMBER elimina formato de valores numéricos; N convierte números y booleanos, entre otros tipos, a números.",40,"google-sheets-ironcalc"],
  ["conversion-de-separadores-regionales","Conversión de separadores regionales","Si el texto importado usa separadores distintos a los del archivo, normalízalos antes de VALUE.",50,"google-sheets-ironcalc"],
]);
group("analisis-de-datos/google-sheets/expresiones-regulares",[
  ["definicion","Expresiones regulares","Las expresiones regulares describen patrones de texto; Sheets usa RE2.",10,"google-sheets-ironcalc"],
  ["regexmatch","REGEXMATCH","Devuelve si un texto cumple un patrón.",20,"google-sheets-ironcalc"],
  ["regexextract","REGEXEXTRACT","Extrae la primera coincidencia o los grupos de captura.",30,"google-sheets-ironcalc"],
  ["regexreplace","REGEXREPLACE","Sustituye coincidencias del patrón.",40,"google-sheets-ironcalc"],
]);
group("analisis-de-datos/google-sheets/funciones-numericas",[
  ["definicion","Funciones numéricas","Transforman cifras y controlan precisión matemática.",10,"google-sheets-ironcalc"],
  ["round-roundup-rounddown","ROUND ROUNDUP ROUNDDOWN","Redondean al más cercano, lejos de cero o hacia cero, respectivamente.",20,"google-sheets-ironcalc"],
  ["ceiling-y-floor","CEILING y FLOOR","Ajustan a múltiplos superiores o inferiores para números positivos.",30,"google-sheets-ironcalc"],
  ["int-y-trunc","INT y TRUNC","INT redondea hacia menos infinito; TRUNC elimina decimales hacia cero.",40,"google-sheets-ironcalc"],
  ["abs-y-mod","ABS y MOD","ABS devuelve magnitud; MOD devuelve residuo de división.",50,"google-sheets-ironcalc"],
  ["power-y-sqrt","POWER y SQRT","Calculan potencia y raíz cuadrada.",60,"google-sheets-ironcalc"],
  ["iseven-e-isodd","ISEVEN e ISODD","Comprueban si un entero es par o impar.",70,"google-sheets-ironcalc"],
  ["rand-y-randbetween","RAND y RANDBETWEEN","Generan valores aleatorios, continuo entre 0 y 1 o entero en un intervalo inclusivo.",80,"google-sheets-ironcalc"],
]);
group("analisis-de-datos/google-sheets/fechas-y-horas",[
  ["definicion","Fechas y horas","Las fechas reales permiten filtrar, agrupar, calcular duraciones y comparar periodos.",10,"google-sheets-ironcalc"],
  ["today-y-now","TODAY y NOW","Devuelven la fecha actual o fecha y hora actuales según la zona del archivo.",20,"google-sheets-ironcalc"],
  ["date-y-datevalue","DATE y DATEVALUE","DATE construye fecha con componentes numéricos; DATEVALUE interpreta una cadena reconocida.",30,"google-sheets-ironcalc"],
  ["year-month-day","YEAR MONTH DAY","Extraen año, mes y día de una fecha.",40,"google-sheets-ironcalc"],
  ["time-hour-minute-second","TIME HOUR MINUTE SECOND","TIME construye una hora; las otras funciones extraen sus componentes.",50,"google-sheets-ironcalc"],
  ["weekday-weeknum-isoweeknum","WEEKDAY WEEKNUM ISOWEEKNUM","Devuelven día de semana o número de semana; ISOWEEKNUM sigue ISO 8601.",60,"google-sheets-ironcalc"],
  ["days-y-datedif","DAYS y DATEDIF","DAYS calcula diferencia en días; DATEDIF puede contar unidades completas entre fechas.",70,"google-sheets-ironcalc"],
  ["edate-y-eomonth","EDATE y EOMONTH","Desplazan meses o devuelven el último día del mes desplazado.",80,"google-sheets-ironcalc"],
  ["networkdays-y-workday","NETWORKDAYS y WORKDAY","Calculan días hábiles o desplazan una fecha por días laborales; permiten festivos.",90,"google-sheets-ironcalc"],
  ["yearfrac","YEARFRAC","Expresa la fracción de año entre dos fechas según una convención de días.",100,"google-sheets-ironcalc"],
  ["periodos-mensuales","Periodos mensuales","Normaliza cada fecha al inicio de su mes para agrupar sin mezclar años.",110,"google-sheets-ironcalc"],
  ["rangos-de-fechas","Rangos de fechas","Usa inicio incluido y fin excluido para cubrir periodos completos, incluso horas.",120,"google-sheets-ironcalc"],
]);
group("analisis-de-datos/google-sheets/ordenar-y-filtrar",[
  ["definicion","Ordenar y filtrar","Ordenar cambia la posición de filas; filtrar muestra un subconjunto sin borrar el resto.",10,"google-sheets-ironcalc"],
  ["ordenamiento-de-rango","Ordenamiento de rango","Ordena datos según una o varias columnas y conserva las relaciones entre celdas.",20,"google-sheets-ironcalc"],
  ["vistas-de-filtro","Vistas de filtro","Guardan un filtro u orden personal sin imponerlo a colaboradores.",30,"google-sheets-ironcalc"],
  ["congelar-y-agrupar","Congelar y agrupar","Congelar conserva encabezados a la vista; agrupar filas o columnas permite plegarlas.",40,"google-sheets-ironcalc"],
]);
group("analisis-de-datos/google-sheets/arrays-y-expansion",[
  ["definicion","Arrays y expansión","Un array contiene varios valores y puede ocupar más de una celda como resultado de una fórmula.",10,"google-sheets-ironcalc"],
  ["literales-de-arrays","Literales de arrays","Con la región indicada, la coma separa columnas y el punto y coma filas.",20,"google-sheets-ironcalc"],
  ["arrayformula","ARRAYFORMULA","Permite aplicar ciertas expresiones a rangos y expandir resultados.",30,"google-sheets-ironcalc"],
  ["sequence","SEQUENCE","Genera números consecutivos con filas, columnas, inicio y paso.",40,"google-sheets-ironcalc"],
  ["transpose","TRANSPOSE","Intercambia filas y columnas.",50,"google-sheets-ironcalc"],
  ["errores-de-expansion","Errores de expansión","Si una fórmula de matriz necesita celdas ocupadas, puede producir #REF!.",60,"google-sheets-ironcalc"],
]);
group("analisis-de-datos/google-sheets/filter-sort-unique",[
  ["definicion","FILTER SORT UNIQUE","Generan tablas derivadas que se actualizan cuando cambia el origen.",10,"google-sheets-ironcalc"],
  ["filter","FILTER","Devuelve filas o columnas que cumplen condiciones booleanas.",20,"google-sheets-ironcalc"],
  ["sort","SORT","Ordena una salida por índice de columna o rango de ordenación.",30,"google-sheets-ironcalc"],
  ["sortn","SORTN","Devuelve los primeros n registros según el orden y el tratamiento de empates.",40,"google-sheets-ironcalc"],
  ["unique","UNIQUE","Elimina filas duplicadas en el resultado; con varios campos considera la fila completa.",50,"google-sheets-ironcalc"],
  ["unique-exactamente-una-vez","UNIQUE exactamente una vez","El tercer argumento TRUE devuelve valores que solo aparecen una vez.",60,"google-sheets-ironcalc"],
  ["combinacion-de-funciones","Combinación de funciones","Puedes filtrar, deduplicar y ordenar la salida en una expresión.",70,"google-sheets-ironcalc"],
]);
group("analisis-de-datos/google-sheets/manipulacion-de-matrices",[
  ["definicion","Manipulación de matrices","Las funciones de matrices apilan, seleccionan o reorganizan bloques sin copiar manualmente.",10,"google-sheets-ironcalc"],
  ["vstack-y-hstack","VSTACK y HSTACK","Apilan rangos vertical u horizontalmente.",20,"google-sheets-ironcalc"],
  ["tocol-torow-flatten","TOCOL TOROW FLATTEN","TOCOL y TOROW convierten una matriz en una columna o fila; FLATTEN apila elementos por filas.",30,"google-sheets-ironcalc"],
  ["choosecols-y-chooserows","CHOOSECOLS y CHOOSEROWS","Seleccionan posiciones concretas de columnas o filas.",40,"google-sheets-ironcalc"],
  ["array-constrain","ARRAY_CONSTRAIN","Limita el tamaño de una salida a un número de filas y columnas.",50,"google-sheets-ironcalc"],
  ["wraprows-y-wrapcols","WRAPROWS y WRAPCOLS","Reorganizan una fila o columna en bloques de tamaño fijo.",60,"google-sheets-ironcalc"],
]);
group("analisis-de-datos/google-sheets/let-y-lambda",[
  ["definicion","LET y LAMBDA","LET nombra resultados intermedios; LAMBDA define cálculos parametrizados.",10,"google-sheets-ironcalc"],
  ["let","LET","Asigna nombres locales a expresiones dentro de una fórmula.",20,"google-sheets-ironcalc"],
  ["lambda","LAMBDA","Define una función con parámetros y una expresión; se puede invocar directamente o desde funciones auxiliares.",30,"google-sheets-ironcalc"],
  ["map","MAP","Aplica una LAMBDA a cada valor o combinación de valores de arrays alineados.",40,"google-sheets-ironcalc"],
  ["reduce","REDUCE","Recorre un array y actualiza un acumulador hasta producir un resultado final.",50,"google-sheets-ironcalc"],
  ["scan","SCAN","Devuelve cada resultado intermedio del acumulador.",60,"google-sheets-ironcalc"],
  ["byrow-y-bycol","BYROW y BYCOL","Aplican una LAMBDA a cada fila o columna de una matriz.",70,"google-sheets-ironcalc"],
  ["makearray","MAKEARRAY","Crea una matriz calculando cada posición con una LAMBDA de fila y columna.",80,"google-sheets-ironcalc"],
  ["named-functions","Named Functions","Guardan una fórmula reutilizable con nombre y argumentos definidos desde la interfaz.",90,"google-sheets-ironcalc"],
]);
group("analisis-de-datos/google-sheets/query",[
  ["definicion","QUERY","QUERY consulta una tabla mediante el lenguaje de Google Visualization.",10,"google-sheets-ironcalc"],
  ["select-y-columnas","SELECT y columnas","Selecciona columnas por identificador, no necesariamente por encabezado visible.",20,"google-sheets-ironcalc"],
  ["where","WHERE","Filtra según comparaciones, operadores lógicos y valores.",30,"google-sheets-ironcalc"],
  ["fechas-en-query","Fechas en QUERY","Los literales de fecha se escriben date 'yyyy-mm-dd'.",40,"google-sheets-ironcalc"],
  ["group-by-y-agregaciones","GROUP BY y agregaciones","Agrupa filas y calcula sum, avg, count, min o max.",50,"google-sheets-ironcalc"],
  ["order-by-limit-offset","ORDER BY LIMIT OFFSET","Ordena, limita y omite filas del resultado.",60,"google-sheets-ironcalc"],
  ["pivot","PIVOT","Convierte valores distintos de una columna en columnas agregadas.",70,"google-sheets-ironcalc"],
  ["label-y-format","LABEL y FORMAT","LABEL cambia encabezados y FORMAT cambia representación visual en la salida.",80,"google-sheets-ironcalc"],
  ["patrones-y-nulos","Patrones y nulos","WHERE admite contains, starts with, ends with, matches, like e is null.",90,"google-sheets-ironcalc"],
  ["parametros-dinamicos","Parámetros dinámicos","Puedes construir el texto de la consulta a partir de celdas; valida entradas de usuario.",100,"google-sheets-ironcalc"],
  ["tipos-y-limites-de-query","Tipos y límites de QUERY","No es SQL completo: no tiene JOIN, HAVING, DISTINCT ni funciones de ventana; en columnas mixtas el tipo mayoritario determina el tipo y los valores minoritarios se tratan como nulos.",110,"google-sheets-ironcalc"],
]);
group("analisis-de-datos/google-sheets/funciones-de-base-de-datos",[
  ["definicion","Funciones de base de datos","Las funciones D* resumen registros de una tabla con encabezados según un rango de criterios.",10,"google-sheets-ironcalc"],
  ["dsum-y-daverage","DSUM y DAVERAGE","Suman o promedian un campo de los registros filtrados.",20,"google-sheets-ironcalc"],
  ["dcount-y-dcounta","DCOUNT y DCOUNTA","Cuentan valores numéricos o no vacíos en un campo de registros filtrados.",30,"google-sheets-ironcalc"],
  ["dmin-y-dmax","DMIN y DMAX","Devuelven extremos de un campo filtrado.",40,"google-sheets-ironcalc"],
  ["dget","DGET","Extrae un valor cuando exactamente un registro satisface el criterio.",50,"google-sheets-ironcalc"],
  ["criterios-and-y-or","Criterios AND y OR","En el rango de criterios, una fila combina columnas con AND; varias filas representan OR.",60,"google-sheets-ironcalc"],
]);
group("analisis-de-datos/google-sheets/estadistica-descriptiva",[
  ["definicion","Estadística descriptiva","Describe centro, dispersión, posición y distribución de datos.",10,"google-sheets-ironcalc"],
  ["median-y-mode","MEDIAN y MODE","MEDIAN encuentra el centro ordenado; MODE el valor más frecuente.",20,"google-sheets-ironcalc"],
  ["stdev-s-stdev-p-var-s-var-p","STDEV.S STDEV.P VAR.S VAR.P","Miden dispersión muestral o poblacional; varianza usa unidades al cuadrado.",30,"google-sheets-ironcalc"],
  ["percentile-y-quartile","PERCENTILE y QUARTILE","Calculan umbrales de posición interpolando valores.",40,"google-sheets-ironcalc"],
  ["rank-rank-eq-rank-avg","RANK RANK.EQ RANK.AVG","Asignan posición; RANK.EQ comparte el mejor puesto en empates y RANK.AVG promedia posiciones empatadas.",50,"google-sheets-ironcalc"],
  ["large-y-small","LARGE y SMALL","Devuelven el k-ésimo mayor o menor valor, incluyendo empates.",60,"google-sheets-ironcalc"],
  ["frequency","FREQUENCY","Cuenta observaciones por límites superiores de intervalos y agrega un intervalo final.",70,"google-sheets-ironcalc"],
  ["valores-atipicos-e-iqr","Valores atípicos e IQR","El rango intercuartílico Q3−Q1 permite definir límites orientativos de valores atípicos.",80,"google-sheets-ironcalc"],
  ["promedio-movil","Promedio móvil","Promedia una ventana de observaciones consecutivas.",90,"google-sheets-ironcalc"],
]);
group("analisis-de-datos/google-sheets/estadistica-y-pronostico",[
  ["definicion","Estadística y pronóstico","Las funciones estadísticas permiten medir relación, ajustar tendencias y evaluar evidencia bajo supuestos.",10,"google-sheets-ironcalc"],
  ["correl-y-covariance","CORREL y COVARIANCE","CORREL mide asociación lineal normalizada; COVARIANCE.P y COVARIANCE.S miden covariación.",20,"google-sheets-ironcalc"],
  ["slope-intercept-rsq","SLOPE INTERCEPT RSQ","Obtienen pendiente, intercepto y coeficiente de determinación de una regresión lineal simple.",30,"google-sheets-ironcalc"],
  ["forecast-y-trend","FORECAST y TREND","Proyectan valores suponiendo una relación lineal estimada.",40,"google-sheets-ironcalc"],
  ["linest","LINEST","Devuelve coeficientes de regresión lineal y opcionalmente estadísticas adicionales.",50,"google-sheets-ironcalc"],
  ["t-test","T.TEST","Devuelve un valor p de una prueba t según colas y tipo de muestra.",60,"google-sheets-ironcalc"],
  ["z-test","Z.TEST","Devuelve la probabilidad unilateral de una prueba z sobre la media.",70,"google-sheets-ironcalc"],
  ["chisq-test","CHISQ.TEST","Compara frecuencias observadas con esperadas y devuelve valor p.",80,"google-sheets-ironcalc"],
  ["intervalos-de-confianza","Intervalos de confianza","CONFIDENCE.T y CONFIDENCE.NORM calculan márgenes de error bajo supuestos diferentes.",90,"google-sheets-ironcalc"],
]);
group("analisis-de-datos/google-sheets/matrices-matematicas",[
  ["definicion","Matrices matemáticas","Operaciones de álgebra lineal sobre arreglos numéricos.",10,"google-sheets-ironcalc"],
  ["mmult","MMULT","Multiplica matrices; columnas de la primera deben igualar filas de la segunda.",20,"google-sheets-ironcalc"],
  ["mdeterm-y-minverse","MDETERM y MINVERSE","Calculan determinante e inversa de una matriz cuadrada.",30,"google-sheets-ironcalc"],
]);
group("analisis-de-datos/google-sheets/calidad-y-limpieza-de-datos",[
  ["definicion","Calidad y limpieza de datos","Detecta duplicados, vacíos, tipos incorrectos e inconsistencias antes de calcular indicadores.",10,"google-sheets-ironcalc"],
  ["detectar-duplicados","Detectar duplicados","Cuenta apariciones de una clave de negocio para marcar repeticiones.",20,"google-sheets-ironcalc"],
  ["eliminar-duplicados","Eliminar duplicados","La herramienta de limpieza modifica el rango y conserva un registro por combinación seleccionada.",30,"google-sheets-ironcalc"],
  ["normalizacion-de-claves","Normalización de claves","Ajusta tipo, espacios y caso antes de buscar o agrupar.",40,"google-sheets-ironcalc"],
  ["dividir-texto-y-sugerencias-de-limpieza","Dividir texto y sugerencias de limpieza","Las herramientas visuales detectan inconsistencias o separan campos por delimitador.",50,"google-sheets-ironcalc"],
  ["reconciliacion","Reconciliación","Compara claves y totales entre tablas para encontrar diferencias.",60,"google-sheets-ironcalc"],
  ["granularidad-y-doble-conteo","Granularidad y doble conteo","Define qué representa una fila antes de combinar fuentes.",70,"google-sheets-ironcalc"],
]);
group("analisis-de-datos/google-sheets/tablas-estructuradas",[
  ["definicion","Tablas estructuradas","Las tablas de Sheets organizan rangos con encabezados, tipos de columna y referencias por nombre.",10,"google-sheets-ironcalc"],
  ["referencias-de-tabla","Referencias de tabla","Permiten referir una columna por nombre en vez de coordenadas fijas.",20,"google-sheets-ironcalc"],
  ["tipos-de-columna-y-vistas","Tipos de columna y vistas","Los tipos ayudan a identificar entradas inconsistentes; las vistas permiten filtrar o agrupar sin modificar la tabla base.",30,"google-sheets-ironcalc"],
]);
group("analisis-de-datos/google-sheets/tablas-dinamicas",[
  ["definicion","Tablas dinámicas","Resumen interactivo que agrupa registros por dimensiones y calcula métricas sin escribir fórmulas.",10,"google-sheets-ironcalc"],
  ["filas-columnas-valores-filtros","Filas columnas valores filtros","Filas y columnas son dimensiones, valores son agregaciones, filtros limitan registros.",20,"google-sheets-ironcalc"],
  ["agrupar-fechas","Agrupar fechas","Agrupa fechas reales por año, mes u otros periodos desde la tabla dinámica.",30,"google-sheets-ironcalc"],
  ["porcentajes-y-campos-calculados","Porcentajes y campos calculados","La opción Mostrar como transforma agregados en porcentajes; un campo calculado permite derivar métricas.",40,"google-sheets-ironcalc"],
  ["getpivotdata","GETPIVOTDATA","Extrae un agregado de una tabla dinámica por campos y elementos.",50,"google-sheets-ironcalc"],
  ["segmentadores","Segmentadores","Filtran tablas dinámicas y gráficos compatibles que comparten datos.",60,"google-sheets-ironcalc"],
]);
group("analisis-de-datos/google-sheets/visualizacion",[
  ["definicion","Visualización","Los gráficos representan comparaciones, tendencias y distribuciones.",10,"google-sheets-ironcalc"],
  ["barras-y-columnas","Barras y columnas","Comparan magnitudes entre categorías.",20,"google-sheets-ironcalc"],
  ["lineas","Líneas","Representan evolución de una métrica ordenada en el tiempo.",30,"google-sheets-ironcalc"],
  ["dispersion-e-histogramas","Dispersión e histogramas","Dispersión compara pares numéricos; histograma cuenta observaciones por intervalos.",40,"google-sheets-ironcalc"],
  ["graficos-combinados-y-ejes","Gráficos combinados y ejes","Combinan series de distinto tipo y permiten un eje secundario si unidades difieren.",50,"google-sheets-ironcalc"],
  ["sparkline","SPARKLINE","Dibuja un gráfico compacto dentro de una celda.",60,"google-sheets-ironcalc"],
  ["formato-condicional","Formato condicional","Cambia apariencia según una condición, sin alterar el valor.",70,"google-sheets-ironcalc"],
  ["escalas-de-color","Escalas de color","Representan magnitudes relativas mediante colores.",80,"google-sheets-ironcalc"],
]);
group("analisis-de-datos/google-sheets/validacion-y-control",[
  ["definicion","Validación y control","Controla entradas, protege fórmulas y conserva consistencia.",10,"google-sheets-ironcalc"],
  ["listas-desplegables","Listas desplegables","Ofrecen opciones predefinidas o tomadas de un rango.",20,"google-sheets-ironcalc"],
  ["checkboxes","Checkboxes","Representan estados booleanos o valores personalizados.",30,"google-sheets-ironcalc"],
  ["validacion-personalizada","Validación personalizada","Una fórmula booleana establece criterios más específicos.",40,"google-sheets-ironcalc"],
  ["proteccion-de-hojas-y-rangos","Protección de hojas y rangos","Limita quién puede editar rangos o muestra advertencias.",50,"google-sheets-ironcalc"],
]);
group("analisis-de-datos/google-sheets/colaboracion-y-auditoria",[
  ["definicion","Colaboración y auditoría","Sheets permite trabajo simultáneo, comentarios, versiones y permisos de archivo.",10,"google-sheets-ironcalc"],
  ["permisos-y-acceso-externo","Permisos y acceso externo","Lector, comentarista y editor tienen capacidades distintas; acceso general puede ampliar exposición.",20,"google-sheets-ironcalc"],
  ["historial-de-versiones","Historial de versiones","Permite revisar cambios y restaurar versiones anteriores.",30,"google-sheets-ironcalc"],
  ["comentarios-y-notas","Comentarios y notas","Comentarios permiten conversaciones y asignación según permisos; notas añaden información local a la celda.",40,"google-sheets-ironcalc"],
  ["auditoria-de-formulas","Auditoría de fórmulas","Inspecciona fórmulas, dependencias y resultados anómalos mediante barra de fórmulas, FORMULATEXT y búsqueda.",50,"google-sheets-ironcalc"],
]);
group("analisis-de-datos/google-sheets/metricas-de-negocio",[
  ["definicion","Métricas de negocio","Una métrica convierte datos en una medida útil para tomar decisiones.",10,"google-sheets-ironcalc"],
  ["ingresos-costos-y-utilidad","Ingresos costos y utilidad","Utilidad bruta es ingreso menos costo de mercancía para las mismas ventas.",20,"google-sheets-ironcalc"],
  ["margen-y-markup","Margen y markup","Margen divide utilidad por ingresos; markup divide utilidad por costo.",30,"google-sheets-ironcalc"],
  ["ticket-promedio","Ticket promedio","Divide ingresos entre cantidad de pedidos elegibles.",40,"google-sheets-ironcalc"],
  ["tasas-y-ratios","Tasas y ratios","Dividen un numerador por una base definida; el formato porcentaje solo cambia presentación.",50,"google-sheets-ironcalc"],
  ["conversion-y-funnel","Conversión y funnel","Mide avance entre etapas de una población de eventos o usuarios.",60,"google-sheets-ironcalc"],
  ["crecimiento-mom-qoq-yoy","Crecimiento MoM QoQ YoY","Compara una métrica con el mes, trimestre o año anterior mediante actual/anterior−1.",70,"google-sheets-ironcalc"],
  ["segmentacion","Segmentación","Divide registros en grupos útiles para el análisis según reglas definidas.",80,"google-sheets-ironcalc"],
  ["retencion-y-churn","Retención y churn","Retención mide cuántos integrantes de una cohorte siguen activos; churn mide bajas de esa cohorte.",90,"google-sheets-ironcalc"],
  ["cohortes","Cohortes","Agrupa personas según un evento de entrada y mide resultados en periodos posteriores.",100,"google-sheets-ironcalc"],
  ["pareto","Pareto","Ordena contribuciones de mayor a menor y calcula su proporción acumulada.",110,"google-sheets-ironcalc"],
  ["presupuesto-y-variaciones","Presupuesto y variaciones","Compara valores reales con objetivos en importe y porcentaje.",120,"google-sheets-ironcalc"],
  ["escenarios-y-punto-de-equilibrio","Escenarios y punto de equilibrio","Cambia supuestos controlados para estimar resultados alternativos; equilibrio cubre costos totales.",130,"google-sheets-ironcalc"],
  ["kpis-y-dashboards","KPIs y dashboards","Un tablero combina indicadores definidos, dimensiones, filtros y series para supervisar resultados.",140,"google-sheets-ironcalc"],
]);
group("analisis-de-datos/google-sheets/finanzas",[
  ["definicion","Finanzas","Las funciones financieras modelan dinero a través del tiempo con flujos y tasas.",10,"google-sheets-ironcalc"],
  ["pv-fv-pmt","PV FV PMT","PV y FV calculan valor presente y futuro; PMT calcula pago periódico.",20,"google-sheets-ironcalc"],
  ["rate","RATE","Estima la tasa periódica que hace compatibles los flujos.",30,"google-sheets-ironcalc"],
  ["npv-e-irr","NPV e IRR","NPV descuenta flujos al final de periodos regulares; IRR estima la tasa que hace su valor presente neto cero.",40,"google-sheets-ironcalc"],
  ["xnpv-y-xirr","XNPV y XIRR","Descuentan y calculan rentabilidad usando fechas explícitas para flujos irregulares.",50,"google-sheets-ironcalc"],
  ["roi-y-depreciacion","ROI y depreciación","ROI relaciona ganancia con inversión; SLN distribuye depreciación lineal sobre vida útil.",60,"google-sheets-ironcalc"],
  ["sensibilidad-y-goal-seek","Sensibilidad y Goal Seek","La sensibilidad compara resultados para distintos supuestos; Goal Seek busca un valor de entrada para alcanzar una meta.",70,"google-sheets-ironcalc"],
]);
group("analisis-de-datos/google-sheets/importacion-y-fuentes-externas",[
  ["definicion","Importación y fuentes externas","Sheets puede importar archivos, leer hojas externas y conectar datos de servicios.",10,"google-sheets-ironcalc"],
  ["csv-tsv-xlsx","CSV TSV XLSX","CSV y TSV son texto delimitado; XLSX conserva estructura y fórmulas con posibles incompatibilidades.",20,"google-sheets-ironcalc"],
  ["importrange","IMPORTRANGE","Trae un rango de otro archivo de Sheets autorizado.",30,"google-sheets-ironcalc"],
  ["importdata","IMPORTDATA","Lee datos CSV o TSV de una URL accesible por Sheets.",40,"google-sheets-ironcalc"],
  ["importhtml","IMPORTHTML","Extrae una tabla o lista HTML por índice.",50,"google-sheets-ironcalc"],
  ["importxml","IMPORTXML","Extrae contenido HTML/XML mediante XPath.",60,"google-sheets-ironcalc"],
  ["importfeed","IMPORTFEED","Importa elementos o metadatos de una fuente RSS o Atom.",70,"google-sheets-ironcalc"],
  ["googlefinance","GOOGLEFINANCE","Consulta determinados datos financieros actuales o históricos.",80,"google-sheets-ironcalc"],
  ["google-forms","Google Forms","Puede enviar respuestas a una hoja de cálculo vinculada.",90,"google-sheets-ironcalc"],
  ["connected-sheets-y-bigquery","Connected Sheets y BigQuery","Permiten explorar conjuntos de datos de BigQuery desde Sheets sin importar necesariamente todas las filas.",100,"google-sheets-ironcalc"],
  ["looker-studio","Looker Studio","Consume hojas de cálculo como fuentes para reportes interactivos.",110,"google-sheets-ironcalc"],
]);
group("analisis-de-datos/google-sheets/rendimiento-y-calculo",[
  ["definicion","Rendimiento y cálculo","El tiempo de recálculo depende de rangos, dependencias, funciones externas y tamaño del archivo.",10,"google-sheets-ironcalc"],
  ["rangos-abiertos-y-dependencias","Rangos abiertos y dependencias","Referencias de columna completa pueden procesar muchas celdas; cadenas largas introducen dependencias.",20,"google-sheets-ironcalc"],
  ["funciones-volatiles","Funciones volátiles","NOW, TODAY, RAND y RANDBETWEEN pueden recalcularse y propagar cambios.",30,"google-sheets-ironcalc"],
  ["referencias-circulares","Referencias circulares","Una fórmula circular depende de sí misma directa o indirectamente.",40,"google-sheets-ironcalc"],
  ["calculo-iterativo-y-recalculo","Cálculo iterativo y recálculo","La configuración permite controlar recálculo y, opcionalmente, iteración de referencias circulares.",50,"google-sheets-ironcalc"],
  ["optimizacion-de-importaciones","Optimización de importaciones","Importa rangos pequeños o resultados resumidos en origen; evita dependencias entre muchos archivos.",60,"google-sheets-ironcalc"],
]);
group("analisis-de-datos/google-sheets/macros-y-apps-script",[
  ["definicion","Macros y Apps Script","Apps Script usa JavaScript para automatizar hojas y ampliar su interfaz; las macros registran acciones repetibles.",10,"google-sheets-ironcalc"],
  ["macros","Macros","Registran acciones de la interfaz y generan un script reutilizable.",20,"google-sheets-ironcalc"],
  ["spreadsheetapp-y-rangos","SpreadsheetApp y rangos","El servicio permite leer y escribir celdas mediante objetos de archivo, hoja y rango.",30,"google-sheets-ironcalc"],
  ["escritura-por-lotes","Escritura por lotes","setValues escribe una matriz con las mismas dimensiones que el rango; evita llamadas celda por celda.",40,"google-sheets-ironcalc"],
  ["funciones-personalizadas","Funciones personalizadas","Una función JavaScript puede invocarse desde una celda y devolver un valor o matriz.",50,"google-sheets-ironcalc"],
  ["triggers-simples","Triggers simples","Funciones como onOpen y onEdit se ejecutan ante eventos definidos y tienen restricciones de autorización.",60,"google-sheets-ironcalc"],
  ["triggers-instalables","Triggers instalables","Permiten programar ejecuciones o responder a eventos con la autorización del creador.",70,"google-sheets-ironcalc"],
  ["apis-externas-desde-script","APIs externas desde script","UrlFetchApp realiza solicitudes HTTP desde Apps Script con autorización según contexto.",80,"google-sheets-ironcalc"],
]);
group("analisis-de-datos/google-sheets/google-sheets-api-y-python",[
  ["definicion","Google Sheets API y Python","La API permite leer o modificar archivos de Sheets desde otros programas con credenciales autorizadas.",10,"google-sheets-ironcalc"],
  ["autenticacion-y-oauth","Autenticación y OAuth","OAuth delega permisos de un usuario; una cuenta de servicio actúa con su propia identidad y necesita acceso al archivo.",20,"google-sheets-ironcalc"],
  ["lectura-y-escritura-de-valores","Lectura y escritura de valores","values.get lee rangos; values.update y append escriben con modo RAW o USER_ENTERED.",30,"google-sheets-ironcalc"],
  ["peticiones-por-lotes","Peticiones por lotes","values.batchUpdate escribe múltiples rangos; spreadsheets.batchUpdate cambia estructura, formatos y otros objetos.",40,"google-sheets-ironcalc"],
  ["cuotas-y-reintentos","Cuotas y reintentos","La API limita solicitudes; ante 429 aplica espera exponencial con variación aleatoria y límite de intentos.",50,"google-sheets-ironcalc"],
  ["gspread-y-pandas","gspread y pandas","gspread facilita acceso a Sheets y pandas permite transformar los registros en DataFrames.",60,"google-sheets-ironcalc"],
]);
group("analisis-de-datos/google-sheets/gemini-en-sheets",[
  ["definicion","Gemini en Sheets","Gemini puede asistir en generación de fórmulas, tablas, gráficos y análisis según cuenta, región y edición.",10,"google-sheets-ironcalc"],
  ["verificacion-de-resultados","Verificación de resultados","Una propuesta de IA puede contener referencias incorrectas o supuestos no declarados.",20,"google-sheets-ironcalc"],
]);
group("analisis-de-datos/httpx/fundamentos-http",[
  ["definicion","Fundamentos HTTP","HTTP es el protocolo de intercambio entre un cliente y un servidor. HTTPX permite construir peticiones y leer respuestas en Python.",10,"python-httpx"],
  ["instalacion-e-importacion","Instalación e importación","Instala HTTPX en el entorno de Python que ejecuta tu código e impórtalo como módulo.",20,"python-httpx"],
  ["cliente-servidor-y-endpoint","Cliente, servidor y endpoint","Un endpoint es una ruta que ofrece una operación de una API; la URL incluye el esquema, host y ruta.",30,"python-httpx"],
  ["metodos-seguros-e-idempotentes","Métodos seguros e idempotentes","Un método seguro no solicita cambios de estado; uno idempotente tiene el mismo efecto pretendido si se repite. GET es seguro; PUT y DELETE son idempotentes por semántica HTTP, POST normalmente no.",40,"python-httpx"],
]);
group("analisis-de-datos/httpx/metodos-http",[
  ["definicion","Métodos HTTP","Los métodos indican qué operación deseas realizar sobre un recurso. HTTPX ofrece funciones directas (`httpx.get`, `httpx.post`, `httpx.put`, `httpx.patch`, `httpx.delete`, `httpx.head`, `httpx.options`, `httpx.request`) y métodos equivalentes de Client.",10,"python-httpx"],
  ["get","GET","GET solicita una representación del recurso, normalmente sin cuerpo.",20,"python-httpx"],
  ["post","POST","POST envía datos para que el servidor los procese; a menudo crea un recurso.",30,"python-httpx"],
  ["put","PUT","PUT solicita crear o sustituir la representación del recurso identificado.",40,"python-httpx"],
  ["patch","PATCH","PATCH solicita una modificación parcial según el formato que acepta el servidor.",50,"python-httpx"],
  ["delete","DELETE","DELETE solicita eliminar la asociación del recurso con su URI.",60,"python-httpx"],
  ["head","HEAD","HEAD solicita los encabezados que corresponderían a GET sin el cuerpo de respuesta.",70,"python-httpx"],
  ["options","OPTIONS","OPTIONS solicita las opciones de comunicación disponibles para un recurso.",80,"python-httpx"],
  ["request","request()","`httpx.request()` y `client.request()` permiten seleccionar el método dinámicamente.",90,"python-httpx"],
]);
group("analisis-de-datos/httpx/url-y-parametros",[
  ["definicion","URL y parámetros","La ruta identifica el recurso y los parámetros de consulta ajustan la selección solicitada.",10,"python-httpx"],
  ["path-parameters","Path parameters","Un valor en la ruta identifica un recurso particular; no es un argumento especial de HTTPX.",20,"python-httpx"],
  ["params","params","`params` acepta pares clave-valor que HTTPX incorpora en la query de la URL.",30,"python-httpx"],
  ["parametros-repetidos","Parámetros repetidos","Una lista de pares permite repetir el mismo nombre de parámetro.",40,"python-httpx"],
  ["url-y-queryparams","URL y QueryParams","`httpx.URL` y `httpx.QueryParams` representan URLs y parámetros como objetos. Sus operaciones de modificación devuelven nuevas instancias.",50,"python-httpx"],
]);
group("analisis-de-datos/httpx/encabezados-http",[
  ["definicion","Encabezados HTTP","Los headers son metadatos de una petición o respuesta, como el formato o las credenciales.",10,"python-httpx"],
  ["accept-y-content-type","Accept y Content-Type","Accept indica formatos que acepta el cliente; Content-Type describe el formato del cuerpo enviado o recibido.",20,"python-httpx"],
  ["httpx-headers","httpx.Headers","Es una colección de encabezados que permite recuperar valores repetidos.",30,"python-httpx"],
  ["authorization","Authorization","Este encabezado transporta credenciales según el esquema de autenticación.",40,"python-httpx"],
]);
group("analisis-de-datos/httpx/cuerpo-de-la-peticion",[
  ["definicion","Cuerpo de la petición","El cuerpo contiene los datos enviados al servidor. HTTPX permite serializar JSON, formularios, bytes y archivos.",10,"python-httpx"],
  ["json","json","Serializa un objeto Python compatible con JSON y asigna el Content-Type correspondiente.",20,"python-httpx"],
  ["data","data","Codifica campos de formulario, normalmente como application/x-www-form-urlencoded.",30,"python-httpx"],
  ["content","content","Envía texto, bytes o un iterable de bytes como contenido directo.",40,"python-httpx"],
  ["files-y-multipart","files y multipart","`files` crea un cuerpo multipart para adjuntar archivos; puede combinarse con `data` para campos adicionales.",50,"python-httpx"],
]);
group("analisis-de-datos/httpx/response-y-contenido",[
  ["definicion","Response y contenido","Cada petición devuelve un objeto `httpx.Response` con estado, encabezados, contenido y metadatos.",10,"python-httpx"],
  ["status-code-y-reason-phrase","status_code y reason_phrase","El código numérico expresa el estado HTTP; la frase es una descripción auxiliar.",20,"python-httpx"],
  ["json","json()","Interpreta el cuerpo como JSON y devuelve objetos Python.",30,"python-httpx"],
  ["text-y-encoding","text y encoding","`text` decodifica bytes como texto; `encoding` indica o permite establecer la codificación antes de leerlo.",40,"python-httpx"],
  ["content","content","`content` devuelve el cuerpo en bytes después de decodificar la compresión HTTP.",50,"python-httpx"],
  ["headers","headers","La respuesta ofrece los encabezados enviados por el servidor.",60,"python-httpx"],
  ["url-y-request","url y request","`response.url` identifica la URL de la petición asociada y `response.request` permite inspeccionarla.",70,"python-httpx"],
  ["elapsed-y-http-version","elapsed y http_version","`elapsed` mide el tiempo hasta que se cierra la respuesta; `http_version` informa el protocolo de esa respuesta.",80,"python-httpx"],
  ["links","links","`response.links` interpreta los enlaces del encabezado Link, útiles para paginación.",90,"python-httpx"],
  ["default-encoding","default_encoding","Configura la codificación de respaldo para respuestas de texto que no indican charset. Acepta un nombre de codificación o una función de detección.",100,"python-httpx"],
]);
group("analisis-de-datos/httpx/estados-http-y-validacion",[
  ["definicion","Estados HTTP y validación","Los estados HTTP distinguen respuestas informativas, exitosas, redirecciones y errores.",10,"python-httpx"],
  ["familias-y-httpx-codes","Familias y httpx.codes","Los códigos 1xx informan, 2xx indican éxito, 3xx redirección u otro estado de esa familia, 4xx problemas del cliente y 5xx del servidor. `httpx.codes` da nombres a códigos comunes.",20,"python-httpx"],
  ["propiedades-is","Propiedades is_*","`is_informational`, `is_success`, `is_redirect`, `is_client_error`, `is_server_error` e `is_error` clasifican el código.",30,"python-httpx"],
  ["raise-for-status","raise_for_status()","Lanza `HTTPStatusError` si la respuesta no es 2xx; requiere que la respuesta esté asociada con una petición.",40,"python-httpx"],
  ["respuestas-vacias-e-invalidas","Respuestas vacías e inválidas","Comprueba el estado y el formato antes de interpretar el cuerpo.",50,"python-httpx"],
]);
group("analisis-de-datos/httpx/client-y-sesiones",[
  ["definicion","Client y sesiones","`httpx.Client` conserva configuración, cookies y conexiones entre peticiones.",10,"python-httpx"],
  ["context-manager-y-close","Context manager y close()","`with` cierra el cliente al terminar; si se crea manualmente, llama a `close()` en un `finally`.",20,"python-httpx"],
  ["base-url","base_url","Permite resolver rutas relativas contra una URL base del cliente.",30,"python-httpx"],
  ["configuracion-compartida","Configuración compartida","Headers, params, cookies y auth pueden definirse en el cliente; los ajustes por petición pueden completar o sustituir valores según el parámetro.",40,"python-httpx"],
  ["connection-pooling-y-limits","Connection pooling y Limits","Un cliente real reutiliza conexiones. `Limits` ajusta conexiones totales, persistentes y caducidad de conexiones inactivas.",50,"python-httpx"],
]);
group("analisis-de-datos/httpx/cookies-y-sesiones-http",[
  ["definicion","Cookies y sesiones HTTP","Las cookies son valores que el servidor puede establecer y que el cliente devuelve cuando corresponden al dominio y ruta.",10,"python-httpx"],
  ["cookies-por-peticion-y-por-cliente","Cookies por petición y por cliente","`cookies` permite inicializar valores; un cliente conserva cookies de las respuestas.",20,"python-httpx"],
  ["httpx-cookies","httpx.Cookies","Permite gestionar valores con `set`, `get` y `delete`, teniendo en cuenta dominio y ruta.",30,"python-httpx"],
]);
group("analisis-de-datos/httpx/redirecciones",[
  ["definicion","Redirecciones","Una redirección indica que el cliente debe consultar otra URL; HTTPX no las sigue por defecto.",10,"python-httpx"],
  ["follow-redirects-y-history","follow_redirects y history","Activa el seguimiento automático y consulta `history` para ver las respuestas intermedias.",20,"python-httpx"],
  ["next-request","next_request","Permite inspeccionar y enviar manualmente la petición que continuaría una redirección.",30,"python-httpx"],
  ["max-redirects","max_redirects","Limita los saltos automáticos; un exceso produce `TooManyRedirects`.",40,"python-httpx"],
]);
group("analisis-de-datos/httpx/timeouts",[
  ["definicion","Timeouts","Un timeout limita cuánto se espera en una fase de la comunicación. HTTPX usa por defecto cinco segundos de inactividad de red, no un plazo total de ejecución.",10,"python-httpx"],
  ["timeout-por-peticion","Timeout por petición","`timeout` puede definirse al llamar una petición o como configuración del cliente.",20,"python-httpx"],
  ["httpx-timeout","httpx.Timeout","Permite distinguir espera de conexión, lectura, escritura y adquisición de una conexión del pool.",30,"python-httpx"],
  ["excepciones-de-timeout","Excepciones de timeout","ConnectTimeout, ReadTimeout, WriteTimeout y PoolTimeout heredan de TimeoutException.",40,"python-httpx"],
]);
group("analisis-de-datos/httpx/excepciones",[
  ["definicion","Excepciones","HTTPX distingue una respuesta HTTP no exitosa de una petición que no pudo completarse por problemas de transporte.",10,"python-httpx"],
  ["httpstatuserror","HTTPStatusError","Se genera al llamar `raise_for_status()` sobre una respuesta no 2xx. Incluye request y response.",20,"python-httpx"],
  ["requesterror-y-httperror","RequestError y HTTPError","RequestError agrupa fallos de petición; HTTPError es la base común de RequestError y HTTPStatusError.",30,"python-httpx"],
  ["transporterror-y-networkerror","TransportError y NetworkError","TransportError agrupa fallos del transporte. NetworkError incluye ConnectError, ReadError, WriteError y CloseError.",40,"python-httpx"],
  ["protocolo-y-otros-errores","Protocolo y otros errores","ProtocolError agrupa LocalProtocolError y RemoteProtocolError; ProxyError y UnsupportedProtocol son errores de transporte; DecodingError y TooManyRedirects son RequestError.",50,"python-httpx"],
  ["invalidurl-y-cookieconflict","InvalidURL y CookieConflict","Son excepciones específicas de URL y cookies, fuera de HTTPError.",60,"python-httpx"],
  ["streamerror","StreamError","Agrupa errores de uso de streams: StreamConsumed, StreamClosed, ResponseNotRead y RequestNotRead.",70,"python-httpx"],
]);
group("analisis-de-datos/httpx/autenticacion",[
  ["definicion","Autenticación","La autenticación identifica al cliente frente a un servicio. HTTPX permite headers y mecanismos integrados mediante `auth`.",10,"python-httpx"],
  ["api-key","API Key","La API puede pedir una clave en un header o parámetro definido por su contrato. No existe un parámetro universal de API key en HTTPX.",20,"python-httpx"],
  ["bearer-token","Bearer Token","Un token Bearer se envía normalmente como `Authorization: Bearer TOKEN`.",30,"python-httpx"],
  ["basicauth","BasicAuth","HTTPX acepta `auth=(usuario, contraseña)` o `httpx.BasicAuth`. Basic codifica las credenciales, no las cifra.",40,"python-httpx"],
  ["digestauth","DigestAuth","Digest responde a un desafío de autenticación del servidor; no requiere construir manualmente el header de respuesta al desafío.",50,"python-httpx"],
  ["netrcauth","NetRCAuth","Lee credenciales desde un archivo netrc, mediante la biblioteca estándar de Python.",60,"python-httpx"],
  ["variables-de-entorno","Variables de entorno","Lee credenciales de configuración externa en lugar de incluirlas en el código fuente.",70,"python-httpx"],
  ["oauth-2-0-y-renovacion","OAuth 2.0 y renovación","OAuth 2.0 define flujos para obtener tokens de acceso. HTTPX transporta solicitudes y tokens, pero no implementa por sí solo todo el flujo OAuth.",80,"python-httpx"],
  ["autenticacion-personalizada","Autenticación personalizada","Subclasifica `httpx.Auth` y define `auth_flow` para modificar o encadenar peticiones.",90,"python-httpx"],
]);
group("analisis-de-datos/httpx/https-y-configuracion-del-entorno",[
  ["definicion","HTTPS y configuración del entorno","HTTPS usa TLS para proteger la comunicación y autenticar el servidor con certificados. HTTPX verifica certificados de forma predeterminada.",10,"python-httpx"],
  ["sslcontext-y-ca-personalizada","SSLContext y CA personalizada","`verify` acepta un `ssl.SSLContext` para elegir autoridades de confianza o configurar TLS.",20,"python-httpx"],
  ["certificados-de-cliente","Certificados de cliente","En TLS mutuo el cliente también presenta un certificado y su clave. Usa un contexto SSL con `load_cert_chain`.",30,"python-httpx"],
  ["trust-env","trust_env","HTTPX usa por defecto variables de entorno de proxies y certificados. `trust_env=False` desactiva esa configuración implícita.",40,"python-httpx"],
  ["ssl-cert-file-y-ssl-cert-dir","SSL_CERT_FILE y SSL_CERT_DIR","Permiten señalar un archivo de CA o un directorio preparado para OpenSSL cuando se confía en el entorno.",50,"python-httpx"],
]);
group("analisis-de-datos/httpx/proxies-y-protocolos",[
  ["definicion","Proxies y protocolos","Un proxy intermedia las conexiones entre cliente y destino. HTTPX admite configuración explícita o desde el entorno.",10,"python-httpx"],
  ["http-proxy-https-proxy-all-proxy-y-no-proxy","HTTP_PROXY, HTTPS_PROXY, ALL_PROXY y NO_PROXY","Las primeras tres variables definen proxies para esquemas concretos o para todos; NO_PROXY excluye destinos.",20,"python-httpx"],
  ["socks","SOCKS","HTTPX admite proxy SOCKS con la dependencia opcional correspondiente.",30,"python-httpx"],
  ["mounts","mounts","Permite seleccionar transportes por esquema o patrón de URL.",40,"python-httpx"],
  ["http-1-1-y-http-2","HTTP/1.1 y HTTP/2","HTTPX admite HTTP/1.1 y puede habilitar HTTP/2 con `http2=True`; la versión efectiva depende del servidor y la negociación.",50,"python-httpx"],
  ["compresion-y-dependencias-opcionales","Compresión y dependencias opcionales","HTTPX decodifica formatos HTTP de compresión admitidos; Brotli y Zstandard requieren extras opcionales.",60,"python-httpx"],
]);
group("analisis-de-datos/httpx/streaming-y-archivos",[
  ["definicion","Streaming y archivos","El streaming procesa el cuerpo progresivamente, sin necesitar cargarlo completo en memoria.",10,"python-httpx"],
  ["httpx-stream-y-client-stream","httpx.stream() y client.stream()","Son context managers de respuestas en streaming; la forma directa crea su propio cliente.",20,"python-httpx"],
  ["iter-bytes-y-descarga","iter_bytes() y descarga","Itera bytes decodificados y permite escribir cada bloque en disco.",30,"python-httpx"],
  ["iter-text-e-iter-lines","iter_text() e iter_lines()","`iter_text` produce texto por bloques; `iter_lines` devuelve líneas de texto sin sus terminadores.",40,"python-httpx"],
  ["iter-raw","iter_raw()","Produce bytes sin decodificar Content-Encoding. No equivale a capturar todos los bytes del protocolo de red.",50,"python-httpx"],
  ["read-y-cierre","read() y cierre","`read()` consume y almacena el cuerpo; tras leerlo puedes consultar content o text. `close()` cierra una respuesta síncrona.",60,"python-httpx"],
  ["num-bytes-downloaded","num_bytes_downloaded","Cuenta los bytes del cuerpo recibidos mientras se consume el stream; puede diferir del tamaño descomprimido.",70,"python-httpx"],
  ["subir-archivos-desde-disco","Subir archivos desde disco","Abre el archivo en modo binario y mantenlo abierto durante la petición multipart.",80,"python-httpx"],
  ["iter-text","iter_text()","Lee el cuerpo de un stream como bloques de texto decodificado.",90,"python-httpx"],
]);
group("analisis-de-datos/httpx/programacion-asincrona",[
  ["definicion","Programación asíncrona","AsyncClient permite esperar operaciones de red sin bloquear el bucle de eventos. La concurrencia ayuda cuando hay varias esperas de I/O.",10,"python-httpx"],
  ["asyncclient-async-with-y-aclose","AsyncClient, async with y aclose()","Usa `async with` para liberar el cliente o llama a `await c.aclose()` en finally.",20,"python-httpx"],
  ["asyncio-gather","asyncio.gather()","Ejecuta varias corutinas concurrentemente y devuelve sus resultados en el orden de los argumentos.",30,"python-httpx"],
  ["semaphore","Semaphore","Limita cuántas tareas pueden acceder simultáneamente a una sección; no impone por sí mismo una tasa de peticiones por segundo.",40,"python-httpx"],
  ["cancelacion-y-plazo-total","Cancelación y plazo total","Una tarea asíncrona puede cancelarse; `asyncio.wait_for` limita el tiempo total esperado de una operación y solicita cancelación al vencer.",50,"python-httpx"],
  ["anyio-y-trio","AnyIO y Trio","HTTPX AsyncClient puede funcionar en backends asyncio y Trio; AnyIO facilita código compatible con ambos.",60,"python-httpx"],
]);
group("analisis-de-datos/httpx/streaming-asincrono",[
  ["definicion","Streaming asíncrono","Los métodos de streaming asíncronos entregan bloques con `async for` y mantienen abierta la respuesta con `async with`.",10,"python-httpx"],
  ["aiter-bytes-aiter-text-y-aiter-lines","aiter_bytes(), aiter_text() y aiter_lines()","Son las variantes asíncronas de los iteradores de bytes, texto y líneas.",20,"python-httpx"],
  ["aiter-raw","aiter_raw()","Itera los bytes del cuerpo sin decodificar compresión HTTP.",30,"python-httpx"],
  ["aread-y-aclose","aread() y aclose()","`aread` lee el cuerpo completo; `aclose` libera el stream. Con `send(stream=True)` debes garantizar el cierre manual.",40,"python-httpx"],
  ["aiter-text","aiter_text()","Itera texto decodificado de una respuesta asíncrona.",50,"python-httpx"],
]);
group("analisis-de-datos/httpx/paginacion",[
  ["definicion","Paginación","Una API paginada devuelve una parte de los registros en cada respuesta. Debes solicitar las páginas restantes según el contrato del servicio.",10,"python-httpx"],
  ["paginas-numeradas","Páginas numeradas","Envía page y el tamaño definido por la API. Detén el bucle según los metadatos o la regla de terminación documentada.",20,"python-httpx"],
  ["offset-y-limit","Offset y limit","Offset señala cuántos registros omitir y limit el máximo que se solicita.",30,"python-httpx"],
  ["cursor","Cursor","El cursor es un token que el servidor entrega para continuar; trátalo como opaco, aunque parezca un número.",40,"python-httpx"],
  ["enlaces-next","Enlaces next","Algunas APIs entregan la URL de la próxima página en Link o en el JSON.",50,"python-httpx"],
]);
group("analisis-de-datos/httpx/limites-y-reintentos",[
  ["definicion","Límites y reintentos","Los servicios pueden limitar el ritmo de consultas o fallar temporalmente. Reintenta solo operaciones adecuadas, con límite y pausas.",10,"python-httpx"],
  ["retry-after","Retry-After","El servidor puede indicar una espera en segundos o una fecha HTTP. Interpreta el formato y respeta el límite antes de volver a consultar.",20,"python-httpx"],
  ["retries-del-transporte","Retries del transporte","`HTTPTransport(retries=n)` reintenta ConnectError y ConnectTimeout en el transporte real. No reintenta por sí mismo 429 ni 503.",30,"python-httpx"],
  ["backoff-exponencial-y-jitter","Backoff exponencial y jitter","El backoff aumenta las pausas tras fallos; el jitter agrega variación para reducir reintentos simultáneos de múltiples clientes.",40,"python-httpx"],
  ["reintentar-una-consulta","Reintentar una consulta","Repite una consulta ante estados transitorios definidos por la política. Para POST verifica idempotencia o usa una clave de idempotencia si la API la admite.",50,"python-httpx"],
  ["control-de-ritmo","Control de ritmo","Limita la frecuencia de inicio de peticiones según el contrato de la API, incluso si las conexiones son rápidas.",60,"python-httpx"],
  ["retry-after-como-fecha","Retry-After como fecha","Cuando Retry-After es una fecha HTTP, calcula los segundos restantes respecto a la hora actual UTC.",70,"python-httpx"],
]);
group("analisis-de-datos/httpx/datos-de-api-y-validacion",[
  ["definicion","Datos de API y validación","El formato del cuerpo y la estructura de los registros dependen de la API. HTTPX transporta datos; Python y otras bibliotecas los interpretan.",10,"python-httpx"],
  ["json-anidado-y-modulo-json","JSON anidado y módulo json","`.json()` interpreta el cuerpo HTTP; `json.dumps` y `json.loads` serializan e interpretan texto JSON fuera de la petición.",20,"python-httpx"],
  ["validacion-de-estructura","Validación de estructura","Comprueba que el resultado tenga los campos y tipos requeridos antes de usarlo.",30,"python-httpx"],
  ["csv-xml-y-html","CSV, XML y HTML","Selecciona el parser según el formato real: csv, ElementTree o una biblioteca HTML. HTTPX no analiza automáticamente estos formatos.",40,"python-httpx"],
  ["rest-y-graphql","REST y GraphQL","REST suele exponer recursos mediante rutas y métodos; GraphQL recibe una consulta que selecciona campos según su esquema.",50,"python-httpx"],
  ["interpretar-xml","Interpretar XML","ElementTree interpreta documentos XML y permite seleccionar elementos.",60,"python-httpx"],
  ["interpretar-html","Interpretar HTML","Un parser HTML extrae elementos de páginas; HTTPX solo recupera el documento.",70,"python-httpx"],
]);
group("analisis-de-datos/httpx/extraccion-y-etl",[
  ["definicion","Extracción y ETL","ETL significa extraer, transformar y cargar datos. HTTPX se encarga principalmente de la extracción y del envío de resultados cuando la API lo requiere.",10,"python-httpx"],
  ["extraccion-incremental","Extracción incremental","Recupera registros nuevos o modificados usando un marcador de fecha, ID o cursor que admita la API.",20,"python-httpx"],
  ["eliminar-duplicados","Eliminar duplicados","Al combinar páginas o reintentos, identifica registros por una clave estable y aplica una regla de actualización.",30,"python-httpx"],
  ["checkpoint-y-recuperacion","Checkpoint y recuperación","Persiste el cursor o marcador después de guardar cada lote correctamente. Una carga idempotente permite reanudar sin duplicar registros.",40,"python-httpx"],
  ["pandas-y-json-normalize","Pandas y json_normalize","Convierte registros JSON en un DataFrame para limpiar, agregar y analizar datos tabulares.",50,"python-httpx"],
  ["exportacion-csv-y-json","Exportación CSV y JSON","Guarda los registros en un formato que pueda utilizar otra herramienta.",60,"python-httpx"],
  ["exportacion-excel","Exportación Excel","Utiliza pandas con un motor Excel para guardar un DataFrame como hoja de cálculo.",70,"python-httpx"],
  ["carga-sql","Carga SQL","Usa un driver o biblioteca de base de datos para guardar los registros extraídos. HTTPX no reemplaza al cliente SQL.",80,"python-httpx"],
  ["cache-condicional-etag-y-last-modified","Caché condicional: ETag y Last-Modified","Un servidor puede devolver 304 si la representación no cambió. Guarda la respuesta anterior y envía su validador en la siguiente consulta.",90,"python-httpx"],
]);
group("analisis-de-datos/httpx/request-y-response-explicitos",[
  ["definicion","Request y Response explícitos","`Request` representa una petición preparada y `Response` una respuesta. Son útiles para inspección, pruebas y transportes.",10,"python-httpx"],
  ["build-request","build_request()","Construye una petición aplicando la URL base y configuración compartida del cliente.",20,"python-httpx"],
  ["send","send()","Envía una petición ya construida; no vuelve a combinar todos los ajustes como build_request.",30,"python-httpx"],
  ["response-construida","Response construida","`httpx.Response` permite crear una respuesta artificial con estado, headers y contenido.",40,"python-httpx"],
]);
group("analisis-de-datos/httpx/event-hooks-y-diagnostico",[
  ["definicion","Event hooks y diagnóstico","Los event hooks ejecutan funciones en etapas de la petición y la respuesta. Sirven para métricas, registro y validaciones compartidas.",10,"python-httpx"],
  ["hook-request","Hook request","El hook request se ejecuta antes de enviar la petición; recibe un Request.",20,"python-httpx"],
  ["hook-response","Hook response","Se ejecuta al recibir la respuesta, antes de leer automáticamente el cuerpo. Puede centralizar raise_for_status.",30,"python-httpx"],
  ["hooks-asincronos","Hooks asíncronos","AsyncClient requiere funciones hook asíncronas.",40,"python-httpx"],
  ["logging-y-monitoreo","Logging y monitoreo","Usa logging para registrar fallos, estados, latencia y progreso; HTTPX y httpcore también emiten logs diagnósticos.",50,"python-httpx"],
]);
group("analisis-de-datos/httpx/transportes",[
  ["definicion","Transportes","Un transporte ejecuta la petición a bajo nivel y devuelve una respuesta. HTTPX permite sustituirlo para pruebas o configuraciones especiales.",10,"python-httpx"],
  ["httptransport-y-asynchttptransport","HTTPTransport y AsyncHTTPTransport","Son transportes de red síncrono y asíncrono; permiten configurar parámetros de bajo nivel como retries y local_address.",20,"python-httpx"],
  ["unix-domain-sockets","Unix Domain Sockets","`uds` permite conectar a un servicio local mediante un socket Unix en lugar de TCP.",30,"python-httpx"],
  ["wsgitransport","WSGITransport","Conecta un cliente síncrono directamente a una aplicación WSGI de Python, sin servidor de red.",40,"python-httpx"],
  ["asgitransport","ASGITransport","Conecta AsyncClient a una aplicación ASGI sin servidor de red.",50,"python-httpx"],
  ["transportes-personalizados","Transportes personalizados","Subclasifica BaseTransport o AsyncBaseTransport para implementar `handle_request` o `handle_async_request`.",60,"python-httpx"],
]);
group("analisis-de-datos/httpx/extensiones-de-bajo-nivel",[
  ["definicion","Extensiones de bajo nivel","Las extensiones son diccionarios de datos auxiliares asociados con peticiones y respuestas. Su interpretación depende del transporte.",10,"python-httpx"],
  ["request-extensions-y-response-extensions","request.extensions y response.extensions","Permiten acceder a información de bajo nivel como timeout, versión HTTP y metadatos específicos del transporte.",20,"python-httpx"],
  ["tracing","Tracing","La extensión trace permite observar eventos internos de httpcore cuando el transporte lo soporta.",30,"python-httpx"],
]);
group("analisis-de-datos/httpx/pruebas-de-integraciones-http",[
  ["definicion","Pruebas de integraciones HTTP","Las pruebas con respuestas simuladas comprueban cómo el código procesa datos y errores sin depender de un servicio externo.",10,"python-httpx"],
  ["mocktransport","MockTransport","Recibe una función que transforma Request en Response, o que lanza errores de prueba.",20,"python-httpx"],
  ["respx","RESPX","Biblioteca externa para interceptar peticiones HTTPX y verificar rutas y llamadas mediante mocks.",30,"python-httpx"],
  ["pytest-httpx","pytest-httpx","Plugin de pytest que proporciona la fixture `httpx_mock` para registrar respuestas y comprobar peticiones.",40,"python-httpx"],
]);
group("analisis-de-datos/httpx/compatibilidad-con-requests",[
  ["definicion","Compatibilidad con Requests","HTTPX y Requests comparten muchas convenciones, pero difieren en opciones, excepciones y soporte asíncrono.",10,"python-httpx"],
  ["diferencias-de-configuracion","Diferencias de configuración","HTTPX no sigue redirecciones por defecto, tiene timeouts predeterminados y usa `proxy` para un proxy único; Requests usa otras opciones.",20,"python-httpx"],
  ["diferencias-de-excepciones-y-sesiones","Diferencias de excepciones y sesiones","HTTPX usa `HTTPError`, `RequestError` y `HTTPStatusError`; Client corresponde funcionalmente a Session de Requests. HTTPX ofrece AsyncClient nativo.",30,"python-httpx"],
]);
group("analisis-de-datos/json/formato-json",[
  ["definicion","Formato JSON","JSON es un formato textual para intercambiar datos estructurados. El módulo `json` convierte ese texto en objetos Python y viceversa.",10,"python-json"],
  ["objetos-y-arreglos","Objetos y arreglos","Un objeto JSON contiene pares clave-valor; un arreglo es una secuencia de valores. Pueden contenerse entre sí.",20,"python-json"],
  ["tipos","Tipos JSON y Python","Los objetos se convierten en `dict`, los arreglos en `list`, las cadenas en `str`, los números enteros en `int` y los decimales en `float` por defecto; `true`, `false` y `null` se convierten en `True`, `False` y `None`.",30,"python-json"],
  ["sintaxis","Sintaxis válida","JSON exige comillas dobles en claves y cadenas, sin comentarios ni comas finales. Un documento puede tener un valor escalar en la raíz.",40,"python-json"],
  ["heterogeneas","Estructuras heterogéneas","Un arreglo puede mezclar tipos y los objetos pueden tener campos diferentes; esto no garantiza una estructura tabular consistente.",50,"python-json"],
]);
group("analisis-de-datos/json/deserializacion",[
  ["definicion","Deserialización","Deserializar convierte un documento JSON en valores Python para poder consultarlos o modificarlos.",10,"python-json"],
  ["loads","json.loads()","`json.loads(s)` interpreta un documento completo contenido en una cadena, bytes o bytearray.",20,"python-json"],
  ["load","json.load()","`json.load(fp)` interpreta un documento completo desde un objeto de archivo legible.",30,"python-json"],
  ["tipos-de-entrada","str, bytes y bytearray","`loads` admite texto y datos binarios codificados en UTF-8, UTF-16 o UTF-32.",40,"python-json"],
]);
group("analisis-de-datos/json/serializacion",[
  ["definicion","Serialización","Serializar convierte objetos Python compatibles en texto JSON, para almacenarlos o intercambiarlos.",10,"python-json"],
  ["dumps","json.dumps()","`json.dumps(obj)` devuelve una cadena JSON. No crea un archivo.",20,"python-json"],
  ["dump","json.dump()","`json.dump(obj, fp)` escribe texto JSON en un archivo abierto para escritura y devuelve `None`.",30,"python-json"],
  ["round-trip","Round-trip","Un round-trip serializa y deserializa para comprobar si los valores se conservan. No todos los tipos Python tienen una representación idéntica en JSON.",40,"python-json"],
]);
group("analisis-de-datos/json/archivos-y-codificacion",[
  ["definicion","Archivos y codificación","La apertura de archivos y su codificación determinan cómo se lee o escribe el documento; son operaciones de Python, no parámetros de `json.load`.",10,"python-json"],
  ["modos","Modos r, w y a","`r` lee; `w` crea o reemplaza; `a` añade al final sin borrar.",20,"python-json"],
  ["utf-8-y-bom","UTF-8 y BOM","UTF-8 es la codificación habitual de intercambio. Un BOM es una marca inicial que puede causar rechazo si queda dentro del texto leído.",30,"python-json"],
  ["modificar-documento","Modificar un documento","Para modificar un arreglo JSON normal, lee el documento, actualiza el objeto Python y vuelve a serializarlo.",40,"python-json"],
  ["multiples-dump","Múltiples llamadas a dump()","JSON no delimita automáticamente documentos consecutivos. Dos llamadas a `dump` en el mismo archivo pueden producir contenido que no representa un documento válido.",50,"python-json"],
]);
group("analisis-de-datos/json/formato-de-salida",[
  ["definicion","Formato de salida","Los parámetros de `dump` y `dumps` permiten ajustar la representación textual sin cambiar la estructura de datos.",10,"python-json"],
  ["indent","indent","`indent` agrega sangría y saltos de línea; puede ser un entero o una cadena. `None` mantiene salida sin sangría.",20,"python-json"],
  ["ensure-ascii","ensure_ascii","Con `ensure_ascii=True` (predeterminado) los caracteres no ASCII se escapan; con `False` se conservan visibles.",30,"python-json"],
  ["sort-keys","sort_keys","`sort_keys=True` ordena las claves de cada objeto al generar el JSON.",40,"python-json"],
  ["separators","separators","`separators=(separador_de_elementos, separador_clave_valor)` controla el espacio alrededor de comas y dos puntos.",50,"python-json"],
]);
group("analisis-de-datos/json/navegacion",[
  ["definicion","Navegación y transformación","Después de deserializar, trabajas con listas y diccionarios normales de Python.",10,"python-json"],
  ["clave-e-indice","Acceso por clave e índice","Los diccionarios se consultan por clave y las listas por índice entero desde cero.",20,"python-json"],
  ["get","get()","`dict.get(clave, alternativa)` devuelve el valor existente o la alternativa si la clave no existe.",30,"python-json"],
  ["keys-values-items","keys(), values() e items()","Estas operaciones de `dict` permiten consultar claves, valores o pares clave-valor, respectivamente.",40,"python-json"],
  ["iteracion-y-filtrado","Iteración y filtrado","Un `for` recorre registros; una condición `if` permite conservar únicamente los que cumplen una regla.",50,"python-json"],
  ["comprensiones","Comprensiones","Una comprensión crea una nueva lista o diccionario a partir de una iteración, con un filtro opcional.",60,"python-json"],
  ["modificaciones","Agregar, actualizar y eliminar","Los objetos Python deserializados son modificables: asignación para agregar o actualizar, `pop` para retirar claves y `append` para añadir elementos.",70,"python-json"],
  ["aplanamiento-manual","Aplanamiento manual","Aplanar es transformar campos anidados en columnas o generar una fila por elemento de un arreglo interno.",80,"python-json"],
]);
group("analisis-de-datos/json/errores-y-validacion",[
  ["definicion","Errores y validación","Un JSON puede ser sintácticamente válido y aun así tener datos incorrectos para el negocio. Separa errores de lectura, de sintaxis y de estructura.",10,"python-json"],
  ["json-decode-error","JSONDecodeError","`json.JSONDecodeError` indica que el decodificador no pudo interpretar el documento. Es una subclase de `ValueError`.",20,"python-json"],
  ["posicion-del-error","Posición del error","`JSONDecodeError` ofrece `msg`, `pos`, `lineno`, `colno` y `doc` para diagnosticar el texto. `pos` comienza en cero; línea y columna en uno.",30,"python-json"],
  ["errores-de-archivo","FileNotFoundError y UnicodeDecodeError","Un archivo inexistente o bytes incompatibles con la codificación pueden impedir la lectura antes de interpretar JSON.",40,"python-json"],
  ["type-error-y-key-error","TypeError y KeyError","`TypeError` puede indicar un objeto que el codificador no admite; `KeyError` indica que una clave buscada no existe en un diccionario.",50,"python-json"],
  ["nulos-y-ausentes","null frente a clave inexistente","Un campo con `null` existe y se convierte en `None`; un campo ausente no está en el diccionario.",60,"python-json"],
  ["validar-tipos","Campos obligatorios y tipos","`isinstance` y pruebas de pertenencia permiten comprobar campos, tipos y reglas antes de analizar.",70,"python-json"],
  ["limpieza-de-tipos","Limpieza de tipos","Los datos externos pueden representar un número como texto. Convierte de forma explícita y separa registros no convertibles.",80,"python-json"],
  ["claves-duplicadas","Claves duplicadas","El decodificador estándar conserva el último valor de una clave repetida en un mismo objeto. Esto puede ocultar datos.",90,"python-json"],
  ["json-schema","JSON Schema","JSON Schema describe requisitos de estructura y tipos; la biblioteca externa `jsonschema` puede comprobarlos.",100,"python-json"],
]);
group("analisis-de-datos/json/tipos-especiales",[
  ["definicion","Tipos especiales y compatibilidad","Algunos tipos Python no tienen equivalente JSON directo; otros cambian de representación. Decide cómo conservar significado antes de serializar.",10,"python-json"],
  ["tuplas-y-claves","Tuplas y claves numéricas","Las tuplas se convierten en arreglos y las claves numéricas se convierten en cadenas; el round-trip puede cambiar el objeto.",20,"python-json"],
  ["skipkeys","skipkeys","`skipkeys=True` omite claves no admitidas en vez de lanzar `TypeError`. Las claves admisibles incluyen `str`, `int`, `float`, `bool` y `None`.",30,"python-json"],
  ["default","default","`default` recibe objetos que no puede serializar el codificador estándar y debe devolver un valor compatible o lanzar `TypeError`.",40,"python-json"],
  ["datetime","datetime y date","Las fechas no se serializan directamente con `json`; ISO 8601 es una representación textual habitual.",50,"python-json"],
  ["decimal","Decimal","`Decimal` permite representar importes decimales con precisión, pero no es serializable directamente. Puedes usar una cadena o unidades monetarias enteras según el contrato de intercambio.",60,"python-json"],
  ["objetos-personalizados","Objetos personalizados","Para serializar instancias de clases propias, define una representación compatible, por ejemplo mediante `dataclasses.asdict`.",70,"python-json"],
  ["allow-nan","allow_nan","Por defecto, Python permite escribir `NaN`, `Infinity` y `-Infinity`, aunque no son números JSON estándar. `allow_nan=False` rechaza esos valores.",80,"python-json"],
  ["check-circular","check_circular","`check_circular=True` detecta ciclos en estructuras contenedoras durante la serialización. Desactivarlo puede provocar recursión excesiva.",90,"python-json"],
]);
group("analisis-de-datos/json/decodificacion-personalizada",[
  ["definicion","Decodificación personalizada","Los parámetros del decodificador permiten cambiar cómo se interpretan los números y objetos JSON. Se utilizan cuando el contrato de datos requiere un tratamiento especial.",10,"python-json"],
  ["parse-float","parse_float","`parse_float` recibe el texto de cada número JSON con parte decimal o exponente. Por defecto se utiliza `float`.",20,"python-json"],
  ["parse-int","parse_int","`parse_int` recibe el texto de cada número entero JSON. Por defecto se utiliza `int`.",30,"python-json"],
  ["parse-constant","parse_constant","`parse_constant` se invoca para los tokens no estándar `NaN`, `Infinity` y `-Infinity` aceptados por el decodificador de Python.",40,"python-json"],
  ["object-hook","object_hook","`object_hook` recibe cada objeto JSON ya convertido en diccionario y su retorno lo reemplaza. No se invoca para arreglos como tales.",50,"python-json"],
  ["object-pairs-hook","object_pairs_hook","`object_pairs_hook` recibe los pares de cada objeto antes de formar un diccionario. Tiene prioridad sobre `object_hook` si se proporcionan ambos.",60,"python-json"],
  ["strict","strict","`strict=False` permite caracteres de control sin escapar dentro de cadenas JSON. No habilita comas finales ni comentarios.",70,"python-json"],
]);
group("analisis-de-datos/json/encoder-y-decoder",[
  ["definicion","JSONEncoder y JSONDecoder","`JSONEncoder` y `JSONDecoder` son las clases que realizan la codificación y la decodificación. Se pueden instanciar o extender para personalizar el comportamiento.",10,"python-json"],
  ["encode","encode()","`JSONEncoder.encode(obj)` devuelve el documento JSON como `str`, aplicando las opciones del codificador.",20,"python-json"],
  ["decode","decode()","`JSONDecoder.decode(s)` convierte un documento completo en valores Python. En esta interfaz de clase, `s` es texto.",30,"python-json"],
  ["iterencode","iterencode()","`JSONEncoder.iterencode(obj)` genera fragmentos de texto para escribir o transmitir el documento progresivamente. Los fragmentos no son registros independientes.",40,"python-json"],
  ["raw-decode","raw_decode()","`JSONDecoder.raw_decode(s)` devuelve el valor inicial y el índice donde termina ese valor. Puede dejar texto posterior sin consumir.",50,"python-json"],
  ["cls-encoder","cls con JSONEncoder","El parámetro `cls` permite usar una subclase de `JSONEncoder` que personalice `default`.",60,"python-json"],
  ["cls-decoder","cls con JSONDecoder","El parámetro `cls` permite usar una subclase de `JSONDecoder` con una configuración propia.",70,"python-json"],
]);
group("analisis-de-datos/json/jsonl-y-documentos-grandes",[
  ["definicion","JSON Lines y documentos grandes","JSON Lines (JSONL) almacena un valor JSON válido por línea, normalmente un registro. Permite procesar archivos sin cargar todos los registros a la vez.",10,"python-json"],
  ["lectura-lineas","Leer línea por línea","Recorre un archivo JSONL con `for` y deserializa cada línea. El archivo no necesita cargarse entero en memoria.",20,"python-json"],
  ["escritura-jsonl","Escribir y añadir registros","Para escribir JSONL, serializa cada registro sin sangría y agrega un salto de línea. El modo `a` permite añadir registros al final.",30,"python-json"],
  ["memoria","Memoria y procesamiento incremental","`json.load` interpreta un documento completo y construye su estructura en memoria. JSONL permite consumir registros uno a uno; para arreglos JSON enormes se necesita un parser incremental externo o cambiar de formato.",40,"python-json"],
  ["errores-jsonl","Errores por registro","Puedes identificar la línea que falla y decidir si detener el procesamiento o registrar el error.",50,"python-json"],
]);
group("analisis-de-datos/json/seguridad-y-terminal",[
  ["definicion","Seguridad y validación en terminal","El módulo analiza datos, no código, pero documentos no confiables pueden consumir memoria y CPU en exceso. Limita recursos y valida el contenido.",10,"python-json"],
  ["limites","Limitar tamaño y profundidad","Limita los bytes antes de parsear; considera límites de profundidad, número de registros y tamaños de campos. El módulo no ofrece un parámetro general `max_depth`.",20,"python-json"],
  ["json-tool","python -m json.tool","`python -m json.tool` permite revisar sintaxis y formatear un documento desde terminal sin escribir un script.",30,"python-json"],
  ["opciones-json-tool","Opciones de json.tool","La interfaz de terminal permite ordenar claves, conservar Unicode, compactar y procesar JSONL mediante opciones de línea de comandos.",40,"python-json"],
]);
group("analisis-de-datos/json/apis-http",[
  ["definicion","APIs HTTP","Muchas APIs entregan documentos JSON como respuestas HTTP. La biblioteca externa `requests` permite pedirlos y convertirlos en objetos Python.",10,"python-json"],
  ["requests-get","requests.get()","`requests.get(url, params=..., timeout=...)` realiza una petición HTTP GET. `params` configura parámetros de consulta; `timeout` limita esperas de conexión y lectura.",20,"python-json"],
  ["response-json","response.json() y errores HTTP","`response.json()` deserializa el cuerpo. Puede fallar si el cuerpo no es JSON, y puede devolver JSON aun cuando el estado HTTP indique un error.",30,"python-json"],
  ["registros-y-metadatos","Extraer registros y metadatos","Una API puede devolver un objeto envolvente con registros en una clave y metadatos como total o página en otras.",40,"python-json"],
  ["paginacion","Paginación","Una API paginada divide registros en respuestas. El indicador de página siguiente puede ser una URL, un número o un cursor.",50,"python-json"],
]);
group("analisis-de-datos/json/pandas-y-json",[
  ["definicion","Pandas y JSON","Pandas permite representar registros JSON como DataFrames y exportarlos. `json` sigue siendo útil para inspeccionar o transformar estructuras antes de tabularlas.",10,"python-json"],
  ["read-json","pd.read_json()","`pd.read_json` importa documentos JSON según la orientación de sus datos. Para arreglos de registros planos usa `orient=\"records\"`.",20,"python-json"],
  ["json-normalize","pd.json_normalize()","`pd.json_normalize` convierte objetos anidados en columnas, usando por defecto un punto para separar niveles de claves.",30,"python-json"],
  ["record-path-y-meta","record_path y meta","`record_path` indica qué lista anidada se convierte en filas; `meta` conserva campos del objeto padre.",40,"python-json"],
  ["nulos-pandas","Nulos al tabular","Pandas puede representar campos nulos y ausentes como valores faltantes. Si debes distinguirlos, registra la presencia de la clave antes de convertir a tabla.",50,"python-json"],
  ["to-json","df.to_json() y orient","`DataFrame.to_json` genera texto o escribe un archivo. `orient` controla la estructura: `records` produce un arreglo de filas; otras orientaciones, como `split`, guardan información separada de columnas e índice.",60,"python-json"],
  ["pandas-jsonl","JSONL con pandas","Pandas lee y escribe JSONL con `lines=True`; al escribir usa `orient=\"records\"`. `chunksize` permite iterar por bloques.",70,"python-json"],
]);
group("analisis-de-datos/json/conversion-de-formatos",[
  ["definicion","Conversión entre formatos","JSON puede intercambiarse con CSV, Excel y formatos tabulares. Al convertir, selecciona el nivel de filas y las columnas necesarias.",10,"python-json"],
  ["json-a-csv","JSON a CSV","`csv.DictWriter` convierte diccionarios planos en filas delimitadas. Declara las columnas para obtener una salida consistente.",20,"python-json"],
  ["csv-a-json","CSV a JSON","`csv.DictReader` lee cada fila como diccionario de cadenas. Convierte los campos numéricos explícitamente antes de serializar.",30,"python-json"],
  ["json-a-excel","JSON a Excel","Un DataFrame plano se puede guardar en una hoja Excel mediante `to_excel`. Las entidades anidadas pueden ir en hojas separadas.",40,"python-json"],
  ["excel-a-json","Excel a JSON","Lee una hoja con pandas y exporta sus filas con `to_json(orient=\"records\")`. Los nulos y fechas requieren una política de conversión.",50,"python-json"],
]);
group("analisis-de-datos/matplotlib/fundamentos",[
  ["definicion","Fundamentos de Matplotlib","Matplotlib convierte datos numéricos, categóricos o temporales en figuras. `pyplot` es su interfaz de uso habitual.",10,"python-matplotlib"],
  ["figure-axes-axis","Figure, Axes y Axis","`Figure` es el lienzo completo; `Axes` es la región de dibujo y `Axis` administra la escala y las marcas de cada eje.",20,"python-matplotlib"],
  ["figure-figsize","plt.figure y figsize","`figure()` crea un lienzo; `figsize` especifica su anchura y altura en pulgadas.",30,"python-matplotlib"],
  ["subplots","plt.subplots","`subplots()` crea una figura y uno o varios `Axes` en una sola operación.",40,"python-matplotlib"],
  ["pyplot-y-objetos","pyplot y orientación a objetos","`pyplot` actúa sobre la figura y los ejes activos; la interfaz orientada a objetos usa referencias explícitas a `fig` y `ax`.",50,"python-matplotlib"],
  ["show-close","show y close","`show()` presenta las figuras abiertas; `close()` libera la figura de la gestión de pyplot.",60,"python-matplotlib"],
]);
group("analisis-de-datos/matplotlib/lineas",[
  ["definicion","Gráficas de líneas","`plot()` conecta puntos en el orden recibido. Se usa para tendencias o secuencias ordenadas.",10,"python-matplotlib"],
  ["varias-series","Varias series","Cada llamada a `plot()` añade una serie al mismo `Axes`.",20,"python-matplotlib"],
  ["step-stairs","step y stairs","`step()` dibuja cambios escalonados entre coordenadas; `stairs()` recibe alturas e intervalos delimitados por bordes.",30,"python-matplotlib"],
  ["stem","stem","`stem()` representa valores discretos con segmentos desde una línea base hasta cada punto.",40,"python-matplotlib"],
]);
group("analisis-de-datos/matplotlib/barras",[
  ["definicion","Gráficas de barras","`bar()` compara magnitudes entre categorías mediante barras verticales. `barh()` las representa horizontalmente.",10,"python-matplotlib"],
  ["barh","Barras horizontales","`barh()` usa categorías en y y magnitudes en x; ayuda cuando hay etiquetas largas.",20,"python-matplotlib"],
  ["barras-agrupadas","Barras agrupadas","Desplaza las barras de cada serie sobre el eje x para comparar valores lado a lado.",30,"python-matplotlib"],
  ["barras-apiladas","Barras apiladas","`bottom` indica dónde empieza cada barra vertical; permite sumar componentes de una categoría.",40,"python-matplotlib"],
]);
group("analisis-de-datos/matplotlib/distribuciones",[
  ["definicion","Histogramas y distribuciones","`hist()` divide valores numéricos en intervalos y muestra su frecuencia o densidad.",10,"python-matplotlib"],
  ["bins","bins","`bins` puede ser una cantidad de intervalos, sus bordes o un método automático.",20,"python-matplotlib"],
  ["density","density","`density=True` normaliza el histograma para que el área total de las barras sea 1.",30,"python-matplotlib"],
  ["boxplot","boxplot","`boxplot()` resume mediana, cuartiles y valores potencialmente atípicos.",40,"python-matplotlib"],
  ["violinplot","violinplot","`violinplot()` estima la forma de una distribución mediante densidad suavizada.",50,"python-matplotlib"],
  ["ecdf","ecdf","`ecdf()` muestra la proporción de observaciones menores o iguales a cada valor sin intervalos arbitrarios.",60,"python-matplotlib"],
]);
group("analisis-de-datos/matplotlib/dispersion",[
  ["definicion","Dispersión y relaciones","`scatter()` representa cada observación con sus coordenadas x e y. Permite explorar asociaciones entre variables.",10,"python-matplotlib"],
  ["tamano-color","Tamaño y color","`s` controla el área de cada marcador en puntos cuadrados y `c` puede representar una variable numérica.",20,"python-matplotlib"],
  ["hist2d","hist2d","`hist2d()` cuenta observaciones en celdas rectangulares de dos dimensiones.",30,"python-matplotlib"],
  ["hexbin","hexbin","`hexbin()` agrupa observaciones en celdas hexagonales y colorea su frecuencia u otra medida agregada.",40,"python-matplotlib"],
]);
group("analisis-de-datos/matplotlib/areas-composicion",[
  ["definicion","Composición, áreas e incertidumbre","Las gráficas de áreas, sectores y error ayudan a mostrar acumulación, partes de un total o incertidumbre.",10,"python-matplotlib"],
  ["pie","pie","`pie()` muestra componentes mutuamente excluyentes de un total positivo.",20,"python-matplotlib"],
  ["fill-between","fill_between","`fill_between()` rellena el espacio entre dos curvas o entre una curva y una línea base.",30,"python-matplotlib"],
  ["stackplot","stackplot","`stackplot()` apila áreas para representar componentes que cambian a lo largo de x.",40,"python-matplotlib"],
  ["errorbar","errorbar","`errorbar()` dibuja valores con barras de incertidumbre o variabilidad proporcionadas por el usuario.",50,"python-matplotlib"],
]);
group("analisis-de-datos/matplotlib/mapas-de-calor",[
  ["definicion","Mapas de calor e imágenes","Un mapa de calor asigna colores a una matriz numérica. Permite comparar magnitudes en dos dimensiones.",10,"python-matplotlib"],
  ["imshow-matshow","imshow y matshow","`imshow()` representa un array como imagen; `matshow()` ofrece valores predeterminados apropiados para matrices.",20,"python-matplotlib"],
  ["pcolormesh","pcolormesh","`pcolormesh()` colorea celdas de una cuadrícula, que puede tener bordes no uniformes.",30,"python-matplotlib"],
  ["colorbar","colorbar","`colorbar()` muestra la correspondencia entre valores y colores de un objeto mapeado.",40,"python-matplotlib"],
  ["contour-contourf","contour y contourf","`contour()` dibuja líneas de igual valor; `contourf()` rellena las bandas entre niveles.",50,"python-matplotlib"],
]);
group("analisis-de-datos/matplotlib/titulos-etiquetas-leyendas",[
  ["definicion","Títulos, etiquetas y leyendas","Los títulos explican qué se muestra; las etiquetas indican variables y unidades; las leyendas identifican series.",10,"python-matplotlib"],
  ["titulos","set_title y suptitle","`set_title()` titula un panel; `suptitle()` titula la figura completa.",20,"python-matplotlib"],
  ["etiquetas-ejes","set_xlabel y set_ylabel","Los nombres de los ejes describen la variable representada, idealmente con su unidad.",30,"python-matplotlib"],
  ["legend","legend, label y loc","`label` identifica un elemento y `legend()` muestra las etiquetas. `loc` determina la ubicación de la leyenda.",40,"python-matplotlib"],
  ["leyendas-personalizadas","Leyendas personalizadas","`handles` selecciona los objetos de la leyenda; `labels` sus textos; `bbox_to_anchor` ajusta su anclaje.",50,"python-matplotlib"],
]);
group("analisis-de-datos/matplotlib/estilo-visual",[
  ["definicion","Estilo visual","Las propiedades visuales modifican la apariencia de un objeto sin cambiar los datos que representa.",10,"python-matplotlib"],
  ["color-alpha","color y alpha","`color` fija el color de un objeto y `alpha` su opacidad, de 0 a 1.",20,"python-matplotlib"],
  ["estilo-lineas","linestyle y linewidth","`linestyle` define el patrón de una línea; `linewidth` su grosor en puntos.",30,"python-matplotlib"],
  ["marcadores","marker y markersize","`marker` elige el símbolo de cada punto de una línea; `markersize` su tamaño en puntos.",40,"python-matplotlib"],
  ["tipografia-basica","fontsize y fontweight","`fontsize` controla el tamaño del texto; `fontweight` controla su grosor.",50,"python-matplotlib"],
  ["bordes-y-rellenos","edgecolor, facecolor y hatch","`facecolor` colorea el interior, `edgecolor` el contorno y `hatch` añade un patrón a formas compatibles.",60,"python-matplotlib"],
  ["zorder","zorder","`zorder` determina el orden de superposición de los elementos; los valores mayores se dibujan encima.",70,"python-matplotlib"],
]);
group("analisis-de-datos/matplotlib/ejes-escalas",[
  ["definicion","Ejes, límites y escalas","Los ejes traducen valores a posiciones. Sus límites, escalas y proporciones determinan cómo se interpreta la gráfica.",10,"python-matplotlib"],
  ["limites","set_xlim y set_ylim","`set_xlim()` y `set_ylim()` fijan el intervalo visible de cada eje.",20,"python-matplotlib"],
  ["grid","grid","`grid()` muestra líneas de referencia alineadas con las marcas de los ejes.",30,"python-matplotlib"],
  ["escalas","set_xscale y set_yscale","`set_xscale()` y `set_yscale()` cambian la escala. La logarítmica muestra relaciones multiplicativas.",40,"python-matplotlib"],
  ["symlog-logit","symlog y logit","`symlog` permite valores negativos, cero y positivos con una región lineal central; `logit` representa probabilidades estrictamente entre 0 y 1.",50,"python-matplotlib"],
  ["invertir-ejes","Invertir ejes","`invert_xaxis()` e `invert_yaxis()` invierten el sentido del eje sin reordenar las observaciones.",60,"python-matplotlib"],
  ["margenes-autoescala","margins y autoscale","`margins()` ajusta el espacio adicional alrededor de los datos; `autoscale()` permite recuperar límites automáticos.",70,"python-matplotlib"],
  ["aspecto","set_aspect y set_box_aspect","`set_aspect()` controla la relación entre unidades x e y; `set_box_aspect()` controla la altura/anchura física del panel.",80,"python-matplotlib"],
  ["spines","spines","Los `spines` son los bordes del área de dibujo; se pueden ocultar o modificar.",90,"python-matplotlib"],
]);
group("analisis-de-datos/matplotlib/marcas-formato",[
  ["definicion","Marcas, etiquetas y formato numérico","Las marcas (ticks) señalan posiciones de un eje y sus etiquetas muestran cómo leerlas. Los locators eligen posiciones; los formatters el texto.",10,"python-matplotlib"],
  ["ticks","set_xticks y set_yticks","Fijan posiciones de marcas y, opcionalmente, sus etiquetas.",20,"python-matplotlib"],
  ["ticklabels","set_xticklabels y set_yticklabels","Modifican los textos de marcas existentes. Es preferible fijar posiciones y textos juntos con `set_xticks` o `set_yticks`.",30,"python-matplotlib"],
  ["rotacion-tick-params","rotation y tick_params","`tick_params()` configura apariencia de marcas y etiquetas, incluida su rotación.",40,"python-matplotlib"],
  ["locators","MultipleLocator y MaxNLocator","`MultipleLocator` fija una separación regular; `MaxNLocator` limita aproximadamente la cantidad de intervalos con valores adecuados.",50,"python-matplotlib"],
  ["auto-minor-locator","AutoMinorLocator","`AutoMinorLocator` crea subdivisiones de las marcas principales en ejes lineales con separación uniforme.",60,"python-matplotlib"],
  ["formato-numerico","FuncFormatter y StrMethodFormatter","`FuncFormatter` llama una función para cada marca; `StrMethodFormatter` usa una plantilla con `x` y `pos`.",70,"python-matplotlib"],
  ["percent-formatter","PercentFormatter","`PercentFormatter` convierte valores numéricos a etiquetas porcentuales usando `xmax` como equivalente al 100 %.",80,"python-matplotlib"],
  ["formatters-adicionales","ScalarFormatter y FormatStrFormatter","`ScalarFormatter` ajusta automáticamente la representación numérica; `FormatStrFormatter` usa formato de estilo `%`.",90,"python-matplotlib"],
]);
group("analisis-de-datos/matplotlib/colores-normalizacion",[
  ["definicion","Colores y normalización","Un `cmap` transforma valores normalizados en colores. Una normalización define cómo los datos se convierten a la escala del mapa.",10,"python-matplotlib"],
  ["normalizacion","Normalize y LogNorm","`Normalize` transforma linealmente un rango de datos; `LogNorm` lo hace logarítmicamente y requiere valores positivos.",20,"python-matplotlib"],
  ["mapas-personalizados","ListedColormap y LinearSegmentedColormap","`ListedColormap` crea una lista de colores; `LinearSegmentedColormap.from_list()` interpola una secuencia de colores.",30,"python-matplotlib"],
  ["boundary-norm","BoundaryNorm","`BoundaryNorm` asigna valores a intervalos discretos delimitados por bordes.",40,"python-matplotlib"],
]);
group("analisis-de-datos/matplotlib/composicion-figuras",[
  ["definicion","Composición de figuras","Una figura puede contener varios paneles para mostrar indicadores relacionados de forma coordinada.",10,"python-matplotlib"],
  ["subplot-subplots","subplot y subplots","`subplot()` crea o selecciona un panel individual por posición; `subplots()` devuelve varios paneles a la vez.",20,"python-matplotlib"],
  ["ejes-compartidos","sharex y sharey","`sharex` y `sharey` sincronizan límites y escalas entre paneles.",30,"python-matplotlib"],
  ["gridspec","GridSpec","`GridSpec` define una cuadrícula en la que los paneles pueden ocupar varias celdas.",40,"python-matplotlib"],
  ["subplot-mosaic","subplot_mosaic","`subplot_mosaic()` define una composición por nombres y devuelve un diccionario de `Axes`.",50,"python-matplotlib"],
  ["crear-ejes-manualmente","add_subplot y add_axes","`add_subplot()` ubica ejes en una rejilla; `add_axes()` permite colocar ejes por coordenadas relativas a la figura.",60,"python-matplotlib"],
  ["subfigures","subfigures","`subfigures()` divide una figura en subfiguras que pueden tener paneles y títulos propios.",70,"python-matplotlib"],
  ["espaciado","layout, tight_layout y subplots_adjust","Los motores de layout ajustan posiciones para reducir solapamientos; `subplots_adjust()` ajusta márgenes manualmente.",80,"python-matplotlib"],
]);
group("analisis-de-datos/matplotlib/ejes-secundarios",[
  ["definicion","Ejes secundarios","Un panel puede incluir un eje adicional para otra variable o para una conversión de unidades.",10,"python-matplotlib"],
  ["twinx-twiny","twinx y twiny","`twinx()` comparte x con un y independiente; `twiny()` comparte y con un x independiente.",20,"python-matplotlib"],
  ["secondary-axis","secondary_xaxis y secondary_yaxis","Un eje secundario representa una transformación invertible de los valores del eje principal.",30,"python-matplotlib"],
]);
group("analisis-de-datos/matplotlib/anotaciones",[
  ["definicion","Anotaciones y referencias","Las anotaciones, textos y líneas de referencia añaden contexto a puntos, umbrales o periodos.",10,"python-matplotlib"],
  ["text","text","`text()` coloca texto en una posición de datos por defecto.",20,"python-matplotlib"],
  ["annotate","annotate","`annotate()` conecta un texto con una coordenada concreta, opcionalmente mediante una flecha.",30,"python-matplotlib"],
  ["bar-label","bar_label","`bar_label()` añade etiquetas numéricas a las barras de un `BarContainer`.",40,"python-matplotlib"],
  ["lineas-referencia","axhline y axvline","`axhline()` marca un valor y horizontal; `axvline()` marca un valor x vertical.",50,"python-matplotlib"],
  ["segmentos-referencia","hlines y vlines","`hlines()` y `vlines()` dibujan segmentos con extremos en coordenadas de datos.",60,"python-matplotlib"],
  ["regiones-destacadas","axhspan y axvspan","`axhspan()` sombrea una franja y; `axvspan()` sombrea un intervalo x.",70,"python-matplotlib"],
]);
group("analisis-de-datos/matplotlib/fechas-series-temporales",[
  ["definicion","Fechas y series temporales","Matplotlib admite fechas reales y las convierte internamente a coordenadas temporales. Esto permite representar intervalos de tiempo con sus distancias correctas.",10,"python-matplotlib"],
  ["date-formatter","DateFormatter","`DateFormatter` aplica un formato de fecha a las etiquetas de las marcas.",20,"python-matplotlib"],
  ["date-locators","DateLocator y AutoDateLocator","Los localizadores de fechas eligen marcas según intervalos de calendario. `AutoDateLocator` adapta las marcas a la escala visible.",30,"python-matplotlib"],
]);
group("analisis-de-datos/matplotlib/numpy-pandas",[
  ["definicion","Integración con NumPy y pandas","Matplotlib recibe arrays de NumPy y datos de pandas. Los métodos de pandas pueden crear gráficas de Matplotlib directamente.",10,"python-matplotlib"],
  ["arrays-numpy","Arrays NumPy","Los arrays permiten calcular nuevas series mediante operaciones vectorizadas y pasarlas a Matplotlib.",20,"python-matplotlib"],
  ["dataframe-plot","DataFrame.plot","`DataFrame.plot()` permite elegir columnas y el tipo de visualización con el backend Matplotlib.",30,"python-matplotlib"],
  ["series-plot","Series.plot","`Series.plot()` usa el índice como coordenada o etiqueta y los valores como magnitud.",40,"python-matplotlib"],
  ["preparacion-datos","Preparación y agregación","Antes de graficar, agrupa, suma y ordena los registros si necesitas comparar categorías resumidas.",50,"python-matplotlib"],
  ["datos-faltantes","NaN y datos enmascarados","`NaN` y los valores enmascarados interrumpen líneas o excluyen marcadores en funciones compatibles.",60,"python-matplotlib"],
  ["correlacion","Correlación","Una matriz de correlación resume asociaciones lineales entre columnas numéricas y puede mostrarse como mapa de calor.",70,"python-matplotlib"],
]);
group("analisis-de-datos/matplotlib/exportacion",[
  ["definicion","Exportación","`savefig()` exporta una figura a un archivo. El formato suele inferirse de la extensión.",10,"python-matplotlib"],
  ["dpi","dpi","`dpi` indica puntos por pulgada para la salida rasterizada y afecta su resolución.",20,"python-matplotlib"],
  ["recorte-transparencia","bbox_inches y transparent","`bbox_inches='tight'` ajusta el área exportada a las decoraciones; `transparent=True` hace transparentes los fondos de figura y ejes durante la exportación.",30,"python-matplotlib"],
  ["formatos","PNG, JPG, SVG y PDF","PNG y JPG son rasterizados; SVG y PDF pueden conservar líneas y texto como elementos vectoriales.",40,"python-matplotlib"],
]);
group("analisis-de-datos/matplotlib/gestion-figuras",[
  ["definicion","Gestión y modificación de figuras","Matplotlib permite acceder a figuras activas, limpiar contenido y modificar objetos después de crearlos.",10,"python-matplotlib"],
  ["figura-ejes-activos","gca y gcf","`gca()` obtiene los ejes actuales; `gcf()` obtiene la figura actual. Pueden crearlos si no existen.",20,"python-matplotlib"],
  ["limpiar-cerrar","cla, clf y close","`cla()` limpia los ejes activos; `clf()` limpia la figura activa; `close()` deja de gestionarla desde pyplot.",30,"python-matplotlib"],
  ["artists","Artist, Line2D, Patch y Collection","`Artist` es la clase base de muchos elementos dibujables. Las líneas son `Line2D`, las formas incluyen `Patch` y los grupos de objetos usan `Collection`.",40,"python-matplotlib"],
  ["modificar-artists","set, get y remove","Los métodos `set_*` o `set()` cambian propiedades, los `get_*` las consultan y `remove()` retira un objeto.",50,"python-matplotlib"],
]);
group("analisis-de-datos/matplotlib/configuracion",[
  ["definicion","Estilos y configuración reutilizable","Los estilos y parámetros globales permiten aplicar una apariencia coherente a varias figuras sin repetir argumentos.",10,"python-matplotlib"],
  ["style-rcparams","plt.style.use y rcParams","`plt.style.use()` carga un conjunto de propiedades; `rcParams` es el diccionario de configuración actual.",20,"python-matplotlib"],
  ["estilos-reutilizables","rc_context y archivos mplstyle","`rc_context()` limita cambios a un bloque; los archivos `.mplstyle` guardan parámetros de estilo reutilizables.",30,"python-matplotlib"],
  ["ciclo-de-propiedades","cycler y set_prop_cycle","`cycler` define secuencias de propiedades que Matplotlib aplica a series sucesivas.",40,"python-matplotlib"],
  ["fuentes-mathtext","font_manager y MathText","`font_manager` localiza fuentes instaladas; MathText interpreta expresiones matemáticas delimitadas por signos `$`.",50,"python-matplotlib"],
]);
group("analisis-de-datos/matplotlib/transformaciones-formas",[
  ["definicion","Transformaciones y formas","Una transformación indica en qué sistema de coordenadas se interpreta una posición. Las formas se añaden al panel como objetos.",10,"python-matplotlib"],
  ["coordenadas","transData, transAxes y transFigure","`transData` interpreta valores de datos; `transAxes` usa fracciones del panel; `transFigure` usa fracciones de la figura.",20,"python-matplotlib"],
  ["formas","Rectangle, Circle, Polygon y add_patch","Los objetos de `matplotlib.patches` representan formas; `add_patch()` los añade a un `Axes`.",30,"python-matplotlib"],
]);
group("analisis-de-datos/matplotlib/imagenes-campos",[
  ["definicion","Imágenes y campos","Matplotlib puede cargar, visualizar y guardar imágenes; también dibuja campos vectoriales y distribuciones temporales especializadas.",10,"python-matplotlib"],
  ["leer-guardar-imagen","imread e imsave","`imread()` carga píxeles desde un archivo; `imsave()` guarda un array como imagen.",20,"python-matplotlib"],
  ["quiver","quiver","`quiver()` dibuja flechas a partir de posiciones y componentes de vectores.",30,"python-matplotlib"],
  ["streamplot","streamplot","`streamplot()` dibuja líneas que siguen un campo vectorial definido sobre una rejilla regular.",40,"python-matplotlib"],
  ["broken-barh","broken_barh","`broken_barh()` dibuja segmentos horizontales con posiciones de inicio y duración.",50,"python-matplotlib"],
]);
group("analisis-de-datos/matplotlib/proyecciones",[
  ["definicion","Proyecciones 3D y polares","Las proyecciones definen cómo se representan las coordenadas. Matplotlib incluye ejes cartesianos, polares y tridimensionales.",10,"python-matplotlib"],
  ["plot-surface","plot_surface","`plot_surface()` dibuja una superficie a partir de matrices X, Y y Z compatibles en un Axes 3D.",20,"python-matplotlib"],
  ["polar","Coordenadas polares","Un eje polar representa un ángulo theta en radianes y una distancia radial r.",30,"python-matplotlib"],
]);
group("analisis-de-datos/matplotlib/interactividad",[
  ["definicion","Interactividad, animación y backends","Los backends determinan cómo se renderizan y presentan figuras. Con un backend interactivo se pueden usar eventos, widgets y animaciones.",10,"python-matplotlib"],
  ["backends","Backends e interacción","`Agg` renderiza imágenes sin ventana; backends GUI o de notebook permiten interacción según el entorno.",20,"python-matplotlib"],
  ["eventos-callbacks","Eventos y callbacks","`mpl_connect()` vincula un evento a una función que se ejecuta cuando ocurre.",30,"python-matplotlib"],
  ["widgets","Widgets: Slider y Button","Los widgets crean controles dentro de la figura. Sus callbacks actualizan los objetos gráficos.",40,"python-matplotlib"],
  ["func-animation","FuncAnimation","`FuncAnimation` actualiza una figura a partir de una función llamada para cada frame.",50,"python-matplotlib"],
]);
group("analisis-de-datos/matplotlib/criterios-visualizacion",[
  ["definicion","Criterios de visualización analítica","La elección de gráfica depende de la pregunta de negocio y del tipo de variable, no solo de la estética.",10,"python-matplotlib"],
  ["cuartiles-percentiles","Distribuciones, cuartiles y percentiles","Los percentiles describen posiciones de una distribución y el rango intercuartílico mide la amplitud entre Q1 y Q3.",20,"python-matplotlib"],
  ["accesibilidad","Accesibilidad y contraste","Las series deben distinguirse por más de un atributo visual; usa contraste, patrones, marcadores y etiquetas.",30,"python-matplotlib"],
  ["escalas-comparacion","Escalas y comparaciones honestas","Los límites, unidades, proporciones y escalas influyen en la percepción de diferencias.",40,"python-matplotlib"],
  ["jerarquia-visual","Jerarquía visual y contexto","Un gráfico de negocio comunica una idea principal, identifica unidades y destaca referencias pertinentes.",50,"python-matplotlib"],
]);
group("analisis-de-datos/mysql-connector-python/instalacion-y-db-api",[
  ["definicion","Instalación y DB-API","El controlador comunica Python con MySQL mediante la API de bases de datos DB-API 2.0. SQL se ejecuta en el servidor, no en Python.",10,false],
  ["instalacion","Instalación","Instala el controlador en el mismo entorno que ejecutará el script.",20,false],
  ["db-api-2-0","DB-API 2.0","Las constantes describen la interfaz y sus límites.",30,false],
  ["python-puro-y-extension-c","Python puro y extensión C","use_pure elige la implementación Python o C cuando está disponible.",40,false],
]);
group("analisis-de-datos/mysql-connector-python/conexion",[
  ["definicion","Conexión","connect() abre una sesión autenticada con el servidor y devuelve una conexión.",10,false],
  ["argumentos-de-conexion","Argumentos de conexión","host y port localizan el servidor; user y password autentican; database selecciona el esquema.",20,false],
  ["diccionario-y-kwargs","Diccionario y kwargs","** desempaqueta un diccionario en argumentos nombrados.",30,false],
  ["variables-de-entorno","Variables de entorno","Lee credenciales de fuera del código para no incrustarlas en repositorios.",40,false],
  ["database-y-connection-id","database y connection_id","database identifica el esquema activo y connection_id identifica la sesión en el servidor.",50,false],
  ["cerrar-y-liberar","Cerrar y liberar","close() o disconnect() terminan una conexión normal. Cierra el cursor antes.",60,false],
  ["context-managers","Context managers","with ejecuta el cierre al salir del bloque, incluso ante excepciones.",70,false],
]);
group("analisis-de-datos/mysql-connector-python/cursores",[
  ["definicion","Cursores","cursor() crea un objeto para enviar SQL y leer el resultado de una sesión.",10,false],
  ["cursor-normal","Cursor normal","Un cursor normal devuelve filas como tuplas con el orden de columnas del SELECT.",20,false],
  ["dictionary-true","dictionary=True","Devuelve diccionarios cuyas claves son los nombres o alias de columnas.",30,false],
  ["buffered-true","buffered=True","Recibe el conjunto de resultados completo al ejecutar la consulta.",40,false],
  ["cursor-sin-bufer","Cursor sin búfer","Lee las filas a medida que se solicitan; es el comportamiento por defecto.",50,false],
  ["raw-true","raw=True","Evita la conversión normal de valores del servidor a tipos Python.",60,false],
  ["prepared-true","prepared=True","Usa sentencias preparadas por el servidor mediante el protocolo binario.",70,false],
]);
group("analisis-de-datos/mysql-connector-python/execute-y-consultas-sql",[
  ["definicion","execute y consultas SQL","execute() envía una instrucción SQL; las filas se recuperan después con fetch.",10,false],
  ["filtros-y-orden","Filtros y orden","La instrucción SQL usa WHERE, ORDER BY y LIMIT igual que en el cliente MySQL.",20,false],
  ["join-y-agregaciones","JOIN y agregaciones","Puedes combinar tablas y calcular métricas antes de transferir las filas a Python.",30,false],
  ["cte-y-ventanas","CTE y ventanas","Las consultas analíticas se envían completas al servidor si su versión admite la sintaxis.",40,false],
]);
group("analisis-de-datos/mysql-connector-python/parametros-y-sql-dinamico",[
  ["definicion","Parámetros y SQL dinámico","Los parámetros transmiten valores separados de la plantilla SQL; el controlador se ocupa de adaptarlos.",10,false],
  ["parametros-posicionales","Parámetros posicionales","%s marca un valor, sin importar si es número o texto.",20,false],
  ["parametros-nombrados","Parámetros nombrados","%(nombre)s permite asociar valores mediante un diccionario en cursores normales.",30,false],
  ["none-y-null","None y NULL","None se transmite como SQL NULL; para buscar nulos se usa IS NULL o comparación null-safe.",40,false],
  ["in-dinamico","IN dinámico","Genera un marcador por valor; los valores siguen separados del SQL.",50,false],
  ["like-parametrizado","LIKE parametrizado","El patrón se envía como valor; % y _ conservan su semántica SQL.",60,false],
  ["identificadores-dinamicos","Identificadores dinámicos","Los parámetros representan datos, no nombres de tablas, columnas ni palabras SQL.",70,false],
  ["filtros-opcionales","Filtros opcionales","Construye condiciones a partir de reglas conocidas y acumula sus parámetros.",80,false],
  ["sql-injection","SQL injection","Un texto de usuario puede alterar una consulta concatenada; parametrizar evita que se interprete como código.",90,false],
]);
group("analisis-de-datos/mysql-connector-python/lectura-de-resultados",[
  ["definicion","Lectura de resultados","fetchone, fetchmany y fetchall recuperan las filas que quedan pendientes en el cursor.",10,false],
  ["fetchone","fetchone()","Devuelve la siguiente fila o None si no quedan filas.",20,false],
  ["fetchmany","fetchmany()","Devuelve hasta size filas pendientes; una lista vacía indica fin.",30,false],
  ["fetchall","fetchall()","Recupera todas las filas restantes, no las ya consumidas.",40,false],
  ["iteracion","Iteración","El cursor puede recorrerse con for para procesar cada fila.",50,false],
  ["resultados-pendientes","Resultados pendientes","Un cursor sin búfer puede impedir nuevas operaciones mientras quedan filas sin consumir.",60,false],
  ["consumo-automatico","Consumo automático","consume_results=True permite que el controlador descarte resultados pendientes cuando lo necesita.",70,false],
]);
group("analisis-de-datos/mysql-connector-python/metadatos-del-cursor",[
  ["definicion","Metadatos del cursor","El cursor expone información sobre la instrucción y el resultado sin consultar cada fila.",10,false],
  ["description","description","Describe las columnas; el primer elemento de cada descriptor es su nombre y el segundo su código de tipo.",20,false],
  ["rowcount","rowcount","Indica filas afectadas por DML o filas recuperadas por SELECT, según cursor y momento.",30,false],
  ["lastrowid","lastrowid","Expone el identificador AUTO_INCREMENT generado por una inserción.",40,false],
  ["with-rows-y-statement","with_rows y statement","with_rows indica si la operación puede devolver filas; statement muestra la instrucción ejecutada.",50,false],
]);
group("analisis-de-datos/mysql-connector-python/escritura-de-datos",[
  ["definicion","Escritura de datos","INSERT, UPDATE y DELETE modifican filas. En InnoDB, con autocommit desactivado, requieren confirmar la transacción para persistir.",10,false],
  ["insert","INSERT","Introduce una fila con valores parametrizados.",20,false],
  ["update","UPDATE","Modifica las filas que cumplen WHERE.",30,false],
  ["delete","DELETE","Elimina filas que cumplen WHERE.",40,false],
  ["executemany","executemany()","Ejecuta una operación para una secuencia de parámetros. Puede optimizar INSERT agrupando valores.",50,false],
  ["upsert","UPSERT","ON DUPLICATE KEY UPDATE inserta o actualiza según una clave única.",60,false],
  ["ddl","DDL","CREATE, ALTER y DROP cambian la estructura; muchas operaciones DDL realizan commits implícitos.",70,false],
]);
group("analisis-de-datos/mysql-connector-python/transacciones",[
  ["definicion","Transacciones","Una transacción reúne operaciones que se confirman o revierten como unidad.",10,false],
  ["commit","commit()","Confirma los cambios pendientes de la sesión.",20,false],
  ["rollback","rollback()","Revierte los cambios no confirmados de la transacción.",30,false],
  ["autocommit","autocommit","Con autocommit=True cada instrucción independiente se confirma automáticamente, salvo una transacción explícita.",40,false],
  ["start-transaction","start_transaction()","Inicia explícitamente una transacción, con opciones de aislamiento y acceso.",50,false],
  ["aislamiento-y-solo-lectura","Aislamiento y solo lectura","El aislamiento regula la visibilidad de cambios concurrentes; readonly limita escrituras en tablas permanentes.",60,false],
  ["savepoint","SAVEPOINT","Permite deshacer parte de una transacción conservando operaciones anteriores.",70,false],
  ["commit-implicito","Commit implícito","DDL ordinario como ALTER TABLE puede confirmar una transacción implícitamente.",80,false],
]);
group("analisis-de-datos/mysql-connector-python/tipos-de-datos-y-conversiones",[
  ["definicion","Tipos de datos y conversiones","El controlador convierte tipos MySQL a objetos Python y adapta parámetros Python a SQL.",10,false],
  ["decimal-y-numeros","Decimal y números","DECIMAL conserva precisión decimal; FLOAT y DOUBLE normalmente se convierten a float.",20,false],
  ["fechas-y-horas","Fechas y horas","DATE suele convertirse a date, DATETIME/TIMESTAMP a datetime y TIME a timedelta.",30,false],
  ["null-y-none","NULL y None","SQL NULL se recibe como None y viceversa.",40,false],
  ["blob-y-bytes","BLOB y bytes","Los tipos binarios se recuperan como datos binarios, no necesariamente texto.",50,false],
  ["json","JSON","Serializa estructuras Python antes de enviarlas y deserializa texto JSON al recibirlo.",60,false],
  ["mysqlconverter","MySQLConverter","converter_class permite personalizar la adaptación de valores mediante una subclase del conversor.",70,false],
]);
group("analisis-de-datos/mysql-connector-python/errores-y-excepciones",[
  ["definicion","Errores y excepciones","mysql.connector.Error es la base de las excepciones del controlador. Captura los errores que sepas gestionar.",10,false],
  ["integrityerror","IntegrityError","Se produce ante ciertas violaciones de integridad, como una clave duplicada.",20,false],
  ["programmingerror","ProgrammingError","Agrupa errores de programación SQL, como sintaxis inválida o referencias inexistentes.",30,false],
  ["familias-de-excepciones","Familias de excepciones","DatabaseError agrupa varias excepciones de base de datos; OperationalError, InterfaceError, DataError, InternalError, NotSupportedError y PoolError representan categorías distintas.",40,false],
  ["errno-msg-y-sqlstate","errno, msg y sqlstate","Una excepción puede incluir código numérico, mensaje y estado SQL.",50,false],
  ["try-except-else-y-finally","try, except, else y finally","except maneja el fallo; else se ejecuta si no hubo excepción; finally libera recursos.",60,false],
  ["advertencias","Advertencias","Las advertencias de MySQL pueden recuperarse configurando get_warnings; raise_on_warnings permite tratarlas como excepciones.",70,false],
]);
group("analisis-de-datos/mysql-connector-python/estado-y-recuperacion-de-conexion",[
  ["definicion","Estado y recuperación de conexión","Una sesión puede cerrarse por red, servidor o timeout. Comprueba el estado antes de reutilizarla si es necesario.",10,false],
  ["is-connected-y-connected","is_connected() y connected","connected comprueba el estado; is_connected() es la forma histórica.",20,false],
  ["ping","ping()","Comprueba la comunicación y, opcionalmente, permite intentar reconectar.",30,false],
  ["reconnect","reconnect()","Intenta restablecer la sesión con los parámetros de conexión.",40,false],
  ["timeouts","Timeouts","connection_timeout limita la conexión inicial; read_timeout y write_timeout limitan esperas de lectura y escritura.",50,false],
  ["reintentos-y-backoff","Reintentos y backoff","Reintenta operaciones recuperables con pausas crecientes y límite de intentos.",60,false],
  ["failover","Failover","connect admite una lista de destinos alternativos para establecer la conexión.",70,false],
]);
group("analisis-de-datos/mysql-connector-python/sesion-y-configuracion",[
  ["definicion","Sesión y configuración","Los parámetros de sesión afectan solo a la conexión que los establece.",10,false],
  ["config","config()","config() configura argumentos de una conexión; úsalo antes de conectarla o reconectarla.",20,false],
  ["sql-mode","sql_mode","Controla reglas de validación y sintaxis de MySQL para la sesión.",30,false],
  ["time-zone","time_zone","Configura la zona horaria de sesión para funciones y tipos temporales que dependen de ella.",40,false],
  ["charset-collation-y-unicode","charset, collation y Unicode","charset controla la codificación; collation las comparaciones y el orden del texto.",50,false],
  ["variables-de-sesion-e-init-command","Variables de sesión e init_command","init_command ejecuta SQL al conectar; las variables @nombre pertenecen a esa sesión.",60,false],
  ["reset-session","reset_session()","Restablece el estado de una sesión sin que la aplicación tenga que abrir otra conexión.",70,false],
  ["archivos-de-opciones","Archivos de opciones","option_files y option_groups leen configuración desde archivos de opciones MySQL.",80,false],
]);
group("analisis-de-datos/mysql-connector-python/seguridad-y-transporte",[
  ["definicion","Seguridad y transporte","La autenticación verifica la cuenta; TLS protege el tráfico y la validación del certificado verifica el servidor.",10,false],
  ["tls-y-certificados","TLS y certificados","ssl_ca, ssl_verify_cert y ssl_verify_identity validan la cadena y el nombre del servidor.",20,false],
  ["auth-plugin-y-autenticacion","auth_plugin y autenticación","El servidor negocia un plugin compatible con la cuenta; auth_plugin permite especificarlo cuando es necesario.",30,false],
  ["privilegios-minimos","Privilegios mínimos","La cuenta del proceso debe tener solo los permisos requeridos por su tarea.",40,false],
  ["tcp-socket-y-compresion","TCP, socket y compresión","El transporte puede ser TCP o socket Unix; compress=True solicita compresión del protocolo.",50,false],
  ["atributos-y-flags","Atributos y flags","conn_attrs agrega metadatos de conexión; client_flags configura capacidades del protocolo.",60,false],
]);
group("analisis-de-datos/mysql-connector-python/multiples-instrucciones-y-resultados",[
  ["definicion","Múltiples instrucciones y resultados","Desde Connector/Python 9.2 execute admite scripts SQL con varias instrucciones y el cursor permite recorrer sus resultados.",10,false],
  ["nextset","nextset()","Avanza al siguiente conjunto de resultados; devuelve None cuando no queda otro.",20,false],
  ["fetchsets-y-map-results","fetchsets() y map_results","fetchsets entrega pares de instrucción y filas; map_results=True vincula cada resultado a su instrucción.",30,false],
  ["archivos-sql","Archivos SQL","Lee un archivo de confianza y ejecútalo como script, en lugar de separar manualmente por punto y coma.",40,false],
  ["cambios-desde-9-2","Cambios desde 9.2","El argumento multi=True se eliminó en 9.2; nextset y fetchsets son la API moderna.",50,false],
]);
group("analisis-de-datos/mysql-connector-python/procedimientos-almacenados",[
  ["definicion","Procedimientos almacenados","Un procedimiento se define en MySQL y se ejecuta con CALL o callproc.",10,false],
  ["callproc-e-in-out-inout","callproc() e IN OUT INOUT","callproc devuelve los argumentos con los valores OUT e INOUT actualizados.",20,false],
  ["call-y-conjuntos-de-resultados","CALL y conjuntos de resultados","CALL puede devolver conjuntos de filas y un resultado final sin filas.",30,false],
]);
group("analisis-de-datos/mysql-connector-python/connection-pooling",[
  ["definicion","Connection pooling","Un pool mantiene conexiones reutilizables y las presta a tareas que las necesitan.",10,false],
  ["pool-name-y-pool-size","pool_name y pool_size","connect puede crear o reutilizar un pool nombrado; su capacidad se fija al crearlo.",20,false],
  ["poolerror","PoolError","Si todas las conexiones están prestadas, get_connection puede lanzar PoolError.",30,false],
  ["pool-reset-session","pool_reset_session","Con True se restablece el estado de sesión al devolver conexiones al pool.",40,false],
]);
group("analisis-de-datos/mysql-connector-python/concurrencia-y-asyncio",[
  ["definicion","Concurrencia y asyncio","Cada tarea concurrente debe usar su propia conexión o un préstamo exclusivo de un pool.",10,false],
  ["mysql-connector-aio","mysql.connector.aio","La API asíncrona permite esperar operaciones de red sin bloquear el bucle de eventos.",20,false],
  ["tareas-asincronas-independientes","Tareas asíncronas independientes","asyncio.gather permite esperar varias operaciones concurrentes; cada una usa su propia sesión.",30,false],
]);
group("analisis-de-datos/mysql-connector-python/rendimiento-y-procesamiento-por-lotes",[
  ["definicion","Rendimiento y procesamiento por lotes","El rendimiento depende del SQL, el volumen transferido y el número de viajes al servidor.",10,false],
  ["streaming-y-fetchmany","Streaming y fetchmany","Un cursor sin búfer con fetchmany limita las filas retenidas por cada lote.",20,false],
  ["inserciones-por-lotes","Inserciones por lotes","Divide cargas grandes en grupos de parámetros para reducir viajes sin crear sentencias gigantes.",30,false],
  ["explain-e-indices","EXPLAIN e índices","EXPLAIN describe el plan del servidor; los índices pueden reducir lecturas según filtros y joins.",40,false],
  ["medicion","Medición","perf_counter permite medir el tiempo de una operación en Python.",50,false],
]);
group("analisis-de-datos/mysql-connector-python/pandas-numpy-y-archivos",[
  ["definicion","Pandas, NumPy y archivos","Los resultados de un cursor se pueden convertir a estructuras analíticas o exportar a archivos.",10,false],
  ["pandas-y-sqlalchemy","Pandas y SQLAlchemy","Para pd.read_sql con MySQL usa un engine SQLAlchemy; el soporte DB-API directo de pandas se limita a sqlite3.",20,false],
  ["numpy","NumPy","NumPy puede procesar arreglos numéricos construidos a partir de filas SQL.",30,false],
  ["exportar-csv","Exportar CSV","csv.writer escribe encabezados y filas en un archivo de texto.",40,false],
  ["excel","Excel","pandas u openpyxl pueden guardar resultados en un libro XLSX.",50,false],
  ["exportar-json","Exportar JSON","json.dumps serializa filas en una representación intercambiable; Decimal y date requieren una política explícita.",60,false],
]);
group("analisis-de-datos/mysql-connector-python/etl-y-calidad-de-datos",[
  ["definicion","ETL y calidad de datos","ETL extrae, transforma y carga datos. El conector interviene en la lectura y escritura de MySQL.",10,false],
  ["importar-csv","Importar CSV","Convierte los campos de texto a sus tipos de destino antes de una inserción parametrizada.",20,false],
  ["importar-excel-y-json","Importar Excel y JSON","Extrae filas de formatos externos y adapta los valores antes de pasarlos a executemany.",30,false],
  ["datos-de-apis","Datos de APIs","Una API externa proporciona datos que debes validar y transformar antes de cargarlos.",40,false],
  ["full-load-e-incremental","Full load e incremental","Una carga completa procesa todo el origen; una incremental recupera solo registros nuevos o modificados.",50,false],
  ["idempotencia","Idempotencia","Una carga idempotente puede repetirse sin cambiar el resultado final ni duplicar filas.",60,false],
  ["staging-y-validacion","Staging y validación","Una tabla intermedia permite revisar datos antes de transferirlos a las tablas definitivas.",70,false],
  ["reconciliacion","Reconciliación","Compara conteos, sumas u otras métricas entre origen y destino para detectar pérdidas o duplicaciones.",80,false],
  ["load-data-local-infile","LOAD DATA LOCAL INFILE","Carga un archivo local mediante el protocolo MySQL; requiere habilitación del cliente y del servidor.",90,false],
]);
group("analisis-de-datos/mysql-connector-python/organizacion-y-pruebas",[
  ["definicion","Organización y pruebas","Separa configuración, acceso a datos y lógica de negocio para reutilizar funciones y facilitar pruebas.",10,false],
  ["inyeccion-de-dependencias","Inyección de dependencias","Recibe una conexión o una fábrica como argumento en lugar de acoplar la función a una configuración global.",20,false],
  ["pruebas-de-integracion","Pruebas de integración","Verifican el comportamiento del conector y el SQL contra un MySQL de laboratorio.",30,false],
  ["mocking-y-pruebas-unitarias","Mocking y pruebas unitarias","Un mock permite probar la lógica que consume una conexión sin contactar MySQL.",40,false],
  ["logging-y-automatizacion","Logging y automatización","Registra estados, métricas y errores sin exponer credenciales ni datos sensibles.",50,false],
]);
group("analisis-de-datos/mysql-connector-python/api-especializada-e-interoperabilidad",[
  ["definicion","API especializada e interoperabilidad","La API pública incluye constantes, conversores, metadatos y comandos de nivel inferior para necesidades específicas.",10,false],
  ["constantes","Constantes","FieldType, ClientFlag, SQLMode y CharacterSet permiten identificar tipos y opciones sin números mágicos.",20,false],
  ["metadatos-del-servidor","Metadatos del servidor","INFORMATION_SCHEMA y SHOW permiten descubrir estructuras y configuraciones mediante SQL.",30,false],
  ["query-attributes","Query attributes","Los atributos de consulta transmiten metadatos asociados a una instrucción en servidores compatibles.",40,false],
  ["comandos-de-bajo-nivel","Comandos de bajo nivel","cmd_query y otros cmd_* trabajan más cerca del protocolo que la API de cursores.",50,false],
  ["extension-c-y-modulos-internos","Extensión C y módulos internos","connection_cext y _mysql_connector implementan la variante C; abstracts, authentication y plugins contienen infraestructura del controlador.",60,false],
  ["opentelemetry","OpenTelemetry","La instrumentación permite registrar trazas de operaciones de base de datos con OpenTelemetry.",70,false],
  ["django","Django","El conector incluye un backend para Django, distinto del uso directo de cursores en scripts.",80,false],
  ["api-clasica-y-x-devapi","API clásica y X DevAPI","mysql.connector usa el protocolo clásico; X DevAPI es una interfaz diferente distribuida en mysqlx-connector-python desde 8.3.",90,false],
]);
group("analisis-de-datos/numpy/ndarray-y-fundamentos",[
  ["definicion","ndarray y fundamentos","Un ndarray contiene elementos de un mismo dtype organizados en cero o más ejes. Se usa para operar sobre colecciones numéricas sin recorrerlas manualmente.",10,"python-numpy"],
  ["ndarray-y-listas","ndarray y listas","np.array convierte una colección en un ndarray. Los operadores aritméticos de NumPy actúan elemento a elemento, a diferencia de los de una lista de Python.",20,"python-numpy"],
  ["np-array-y-np-asarray","np.array y np.asarray","array crea un array y normalmente copia; asarray evita copiar si la entrada ya es compatible.",30,"python-numpy"],
  ["shape-ndim-y-size","shape, ndim y size","shape da el tamaño de cada eje, ndim cuenta ejes y size cuenta elementos totales.",40,"python-numpy"],
  ["dtype-itemsize-y-nbytes","dtype, itemsize y nbytes","dtype identifica el tipo, itemsize los bytes por elemento y nbytes los bytes del buffer de elementos.",50,"python-numpy"],
  ["escalares-y-arrays-0d","Escalares y arrays 0D","Un escalar de NumPy tiene un tipo numérico propio; un array 0D tiene shape (). item extrae el valor Python.",60,"python-numpy"],
]);
group("analisis-de-datos/numpy/creacion-de-arrays",[
  ["definicion","Creación de arrays","Las funciones de creación construyen datos a partir de listas, dimensiones, constantes o intervalos.",10,"python-numpy"],
  ["arange","arange","Genera una secuencia con paso fijo, excluyendo el límite final.",20,"python-numpy"],
  ["linspace","linspace","Genera una cantidad fija de puntos equidistantes entre dos extremos.",30,"python-numpy"],
  ["zeros-ones-y-full","zeros, ones y full","Crean arrays llenos de cero, uno o un valor elegido.",40,"python-numpy"],
  ["empty","empty","Reserva memoria sin inicializar sus valores.",50,"python-numpy"],
  ["eye-e-identity","eye e identity","Crean matrices con unos en una diagonal y ceros fuera de ella.",60,"python-numpy"],
  ["funciones-like","Funciones like","zeros_like, ones_like y full_like reutilizan la forma y normalmente el dtype de otro array.",70,"python-numpy"],
]);
group("analisis-de-datos/numpy/tipos-de-datos",[
  ["definicion","Tipos de datos","dtype determina representación, rango y operaciones de los elementos. Un ndarray ordinario no almacena un tipo independiente por celda.",10,"python-numpy"],
  ["enteros-flotantes-y-booleanos","Enteros, flotantes y booleanos","Los enteros representan cantidades discretas, los float aproximan números reales y bool representa condiciones.",20,"python-numpy"],
  ["texto-object-y-numeros-complejos","Texto, object y números complejos","Los arrays pueden almacenar cadenas, objetos Python o complejos. object pierde muchas ventajas de la representación numérica homogénea.",30,"python-numpy"],
  ["astype","astype","Convierte los elementos a otro dtype y por defecto crea una copia.",40,"python-numpy"],
  ["promocion-de-tipos","Promoción de tipos","Al combinar dtypes NumPy elige un tipo común según sus reglas de promoción. result_type permite consultarlo.",50,"python-numpy"],
  ["rango-de-tipos","Rango de tipos","iinfo describe los límites de enteros y finfo la precisión y rango de flotantes.",60,"python-numpy"],
]);
group("analisis-de-datos/numpy/indexacion-y-slicing",[
  ["definicion","Indexación y slicing","La indexación selecciona elementos por posición; slicing selecciona intervalos. Los índices empiezan en cero.",10,"python-numpy"],
  ["indices-positivos-y-negativos","Índices positivos y negativos","Los índices positivos cuentan desde cero y los negativos desde el final.",20,"python-numpy"],
  ["slicing-start-stop-step","Slicing start:stop:step","Un slice selecciona desde start hasta antes de stop, con el paso indicado.",30,"python-numpy"],
  ["filas-y-columnas","Filas y columnas","En dos dimensiones, el primer índice selecciona filas y el segundo columnas.",40,"python-numpy"],
  ["slicing-multidimensional","Slicing multidimensional","Combina slices por eje para extraer una región rectangular.",50,"python-numpy"],
  ["ellipsis","Ellipsis","Los tres puntos sustituyen los ejes intermedios no indicados.",60,"python-numpy"],
  ["fancy-indexing","Fancy indexing","Un array o lista de índices enteros selecciona posiciones concretas y puede repetirlas.",70,"python-numpy"],
  ["indices-emparejados-e-ix","Índices emparejados e ix_","Dos arrays de índices seleccionan pares de posiciones; ix_ construye el producto cartesiano de índices.",80,"python-numpy"],
]);
group("analisis-de-datos/numpy/comparaciones-y-mascaras",[
  ["definicion","Comparaciones y máscaras","Las comparaciones elemento a elemento producen arrays booleanos. Una máscara selecciona los elementos donde la condición es True.",10,"python-numpy"],
  ["comparaciones-y-ufuncs-logicas","Comparaciones y ufuncs lógicas","Los operadores ==, !=, >, >=, <, <= y funciones equal, greater o less comparan valores.",20,"python-numpy"],
  ["boolean-indexing","Boolean indexing","a[mascara] devuelve los elementos que cumplen una condición.",30,"python-numpy"],
  ["and-or-y-not","AND, OR y NOT","&, | y ~ combinan máscaras elemento a elemento; logical_and, logical_or y logical_not son sus equivalentes booleanos.",40,"python-numpy"],
  ["mascaras-de-filas","Máscaras de filas","Una máscara unidimensional aplicada a una matriz selecciona filas enteras.",50,"python-numpy"],
  ["any-y-all","any y all","any comprueba si al menos un elemento es verdadero; all si todos son verdaderos.",60,"python-numpy"],
  ["isclose-y-allclose","isclose y allclose","Comparan números flotantes con tolerancia; allclose resume si todos los pares son cercanos.",70,"python-numpy"],
  ["array-equal","array_equal","Comprueba igualdad de forma y elementos entre arrays, con opción equal_nan.",80,"python-numpy"],
]);
group("analisis-de-datos/numpy/operaciones-vectorizadas",[
  ["definicion","Operaciones vectorizadas","NumPy aplica operaciones a arrays completos mediante funciones universales y operadores. Evita ciclos Python cuando la operación se puede expresar sobre los elementos.",10,"python-numpy"],
  ["aritmetica-basica","Aritmética básica","+, -, *, /, //, %, ** calculan sobre cada elemento; add, subtract, multiply y divide ofrecen las mismas operaciones básicas.",20,"python-numpy"],
  ["funciones-matematicas","Funciones matemáticas","sqrt, exp, log y log10 calculan raíces, exponenciales y logaritmos elemento a elemento.",30,"python-numpy"],
  ["redondeo-y-valor-absoluto","Redondeo y valor absoluto","round, floor, ceil, trunc y abs transforman valores numéricos.",40,"python-numpy"],
  ["trigonometria-y-complejos","Trigonometría y complejos","sin, cos y tan reciben radianes; deg2rad convierte grados. real, imag y conj operan sobre complejos.",50,"python-numpy"],
  ["vectorizacion-frente-a-ciclos","Vectorización frente a ciclos","Una expresión de array aplica la operación en código de NumPy. np.vectorize es una comodidad para funciones Python, no una garantía de rapidez.",60,"python-numpy"],
]);
group("analisis-de-datos/numpy/broadcasting",[
  ["definicion","Broadcasting","Broadcasting permite operar con formas diferentes alineando sus ejes desde la derecha. Cada par debe ser igual o tener tamaño 1, o faltar un eje.",10,"python-numpy"],
  ["escalar-con-array","Escalar con array","Un escalar se aplica a todos los elementos de un array sin replicarlo manualmente.",20,"python-numpy"],
  ["vector-con-matriz","Vector con matriz","Un vector de longitud igual a las columnas se combina con cada fila de la matriz.",30,"python-numpy"],
  ["vector-columna","Vector columna","Una forma (n, 1) permite aplicar un valor por fila a una matriz (n, m).",40,"python-numpy"],
  ["compatibilidad-y-errores","Compatibilidad y errores","Formas incompatibles no pueden difundirse entre sí. broadcast_shapes comprueba las formas sin calcular los datos.",50,"python-numpy"],
  ["broadcast-to","broadcast_to","Expande lógicamente un array hasta una forma compatible sin copiar sus datos.",60,"python-numpy"],
]);
group("analisis-de-datos/numpy/dimensiones-y-ejes",[
  ["definicion","Dimensiones y ejes","Cada dimensión tiene un eje numerado desde cero. Las operaciones pueden recorrer todo el array o reducir un eje concreto.",10,"python-numpy"],
  ["axis-none-axis-0-y-axis-1","axis=None, axis=0 y axis=1","Sin axis se reducen todos los elementos. En una matriz axis=0 reduce filas y axis=1 reduce columnas.",20,"python-numpy"],
  ["keepdims","keepdims","Conserva los ejes reducidos con longitud uno, lo que ayuda a operaciones posteriores con broadcasting.",30,"python-numpy"],
  ["reshape","reshape","Cambia la forma sin cambiar el número de elementos. -1 infiere el tamaño de un eje.",40,"python-numpy"],
  ["flatten-y-ravel","flatten y ravel","Ambas producen un array 1D. flatten siempre copia; ravel intenta usar una vista.",50,"python-numpy"],
  ["expand-dims-newaxis-y-squeeze","expand_dims, newaxis y squeeze","expand_dims o newaxis añaden un eje unitario; squeeze quita ejes de tamaño uno.",60,"python-numpy"],
  ["transposicion-y-swapaxes","Transposición y swapaxes","T y transpose permutan ejes; swapaxes intercambia dos ejes concretos.",70,"python-numpy"],
  ["resize","resize","np.resize crea una forma nueva repitiendo datos si es necesario; el método ndarray.resize cambia el propio array y rellena con ceros al ampliar.",80,"python-numpy"],
  ["moveaxis","moveaxis","Mueve ejes a nuevas posiciones manteniendo el orden relativo de los demás.",90,"python-numpy"],
]);
group("analisis-de-datos/numpy/copias-vistas-y-memoria",[
  ["definicion","Copias, vistas y memoria","Una vista comparte datos con otro array; una copia posee datos independientes. Esta diferencia afecta modificaciones y rendimiento.",10,"python-numpy"],
  ["slicing-y-vista","Slicing y vista","El slicing básico de un ndarray suele crear una vista; los cambios sobre la vista afectan los datos originales.",20,"python-numpy"],
  ["copy-y-view","copy y view","copy copia los datos; view crea otra representación del mismo buffer de datos.",30,"python-numpy"],
  ["shares-memory-e-indexacion-avanzada","shares_memory e indexación avanzada","shares_memory comprueba si dos arrays comparten memoria; la indexación avanzada normalmente copia.",40,"python-numpy"],
  ["strides-y-orden-c-f","strides y orden C/F","strides indica los bytes que se avanzan al cambiar un índice en cada eje. C ordena contiguamente por filas y F por columnas.",50,"python-numpy"],
  ["operaciones-in-place-y-out","Operaciones in-place y out","Operadores como += modifican el array existente; algunas ufuncs aceptan out para escribir en un buffer elegido.",60,"python-numpy"],
]);
group("analisis-de-datos/numpy/agregaciones",[
  ["definicion","Agregaciones","Las agregaciones resumen varios elementos en un valor o en valores por eje.",10,"python-numpy"],
  ["sum-y-prod","sum y prod","sum suma elementos y prod multiplica elementos.",20,"python-numpy"],
  ["mean-y-average","mean y average","mean obtiene la media aritmética; average permite pesos explícitos.",30,"python-numpy"],
  ["min-max-y-ptp","min, max y ptp","min y max devuelven extremos; ptp calcula máximo menos mínimo.",40,"python-numpy"],
  ["count-nonzero","count_nonzero","Cuenta elementos distintos de cero, o True cuando recibe una máscara.",50,"python-numpy"],
  ["argmin-y-argmax","argmin y argmax","Devuelven el índice de la primera aparición de un mínimo o máximo, no el valor.",60,"python-numpy"],
]);
group("analisis-de-datos/numpy/estadistica-descriptiva",[
  ["definicion","Estadística descriptiva","Las funciones estadísticas resumen centro, dispersión y distribución de observaciones.",10,"python-numpy"],
  ["median","median","La mediana es el valor central ordenado; con un número par de datos promedia los dos centrales.",20,"python-numpy"],
  ["std-var-y-ddof","std, var y ddof","var calcula varianza y std su raíz. ddof=0 divide entre N; ddof=1 divide entre N-1.",30,"python-numpy"],
  ["percentile-y-quantile","percentile y quantile","percentile expresa el punto de corte de 0 a 100 y quantile de 0 a 1. method controla la interpolación.",40,"python-numpy"],
  ["covarianza-y-corrcoef","Covarianza y corrcoef","cov calcula covarianza; corrcoef normaliza esa relación como correlación de Pearson.",50,"python-numpy"],
  ["histogram","histogram","Cuenta observaciones dentro de intervalos y devuelve conteos y bordes.",60,"python-numpy"],
  ["digitize","digitize","Devuelve el índice del intervalo al que pertenece cada valor.",70,"python-numpy"],
]);
group("analisis-de-datos/numpy/nulos-infinitos-y-datos-invalidos",[
  ["definicion","Nulos, infinitos y datos inválidos","NaN representa un valor flotante indefinido o faltante; inf representa infinito. NumPy dispone de máscaras y reducciones específicas para tratarlos.",10,"python-numpy"],
  ["isnan-isinf-e-isfinite","isnan, isinf e isfinite","isnan detecta NaN, isinf detecta infinitos e isfinite detecta números finitos.",20,"python-numpy"],
  ["nan-to-num","nan_to_num","Sustituye NaN e infinitos por valores elegidos. Por defecto los infinitos se reemplazan por extremos finitos del dtype.",30,"python-numpy"],
  ["nansum-nanmean-y-nanmedian","nansum, nanmean y nanmedian","Estas reducciones ignoran NaN; no ignoran infinitos automáticamente.",40,"python-numpy"],
  ["nanmin-nanmax-nanstd-y-nanvar","nanmin, nanmax, nanstd y nanvar","Calculan extremos y dispersión ignorando NaN.",50,"python-numpy"],
  ["nanpercentile-y-nanquantile","nanpercentile y nanquantile","Calculan puntos de corte ignorando NaN.",60,"python-numpy"],
  ["imputacion","Imputación","Imputar consiste en reemplazar datos ausentes por una estimación razonada.",70,"python-numpy"],
]);
group("analisis-de-datos/numpy/condiciones-y-modificacion-de-elementos",[
  ["definicion","Condiciones y modificación de elementos","Las condiciones vectorizadas construyen valores distintos según reglas de negocio. La asignación indexada cambia elementos existentes.",10,"python-numpy"],
  ["where","where","where(condición, verdadero, falso) elige un valor por elemento.",20,"python-numpy"],
  ["select","select","np.select aplica varias condiciones en orden y devuelve la opción de la primera verdadera.",30,"python-numpy"],
  ["clip","clip","Limita valores a un mínimo y máximo.",40,"python-numpy"],
  ["asignacion-por-indices-y-mascaras","Asignación por índices y máscaras","La asignación a a[índices] o a[máscara] modifica los elementos seleccionados.",50,"python-numpy"],
  ["put-putmask-y-copyto","put, putmask y copyto","put escribe por índices aplanados; putmask modifica posiciones verdaderas; copyto copia con una máscara opcional.",60,"python-numpy"],
]);
group("analisis-de-datos/numpy/valores-unicos-y-conjuntos",[
  ["definicion","Valores únicos y conjuntos","NumPy puede obtener valores únicos, contar apariciones y comparar pertenencia entre colecciones.",10,"python-numpy"],
  ["unique-y-return-counts","unique y return_counts","unique devuelve valores distintos, por defecto ordenados; return_counts devuelve además sus frecuencias.",20,"python-numpy"],
  ["return-inverse-y-return-index","return_inverse y return_index","return_inverse permite reconstruir el array original a partir de los únicos; return_index indica la primera posición de cada valor.",30,"python-numpy"],
  ["bincount","bincount","Cuenta apariciones de enteros no negativos y puede sumar pesos por código.",40,"python-numpy"],
  ["isin","isin","Comprueba si cada elemento aparece en una colección de referencia.",50,"python-numpy"],
  ["union1d-e-intersect1d","union1d e intersect1d","union1d reúne valores únicos; intersect1d conserva los valores compartidos.",60,"python-numpy"],
  ["setdiff1d-y-setxor1d","setdiff1d y setxor1d","setdiff1d devuelve lo que está solo en el primer conjunto; setxor1d lo que está en uno u otro, pero no ambos.",70,"python-numpy"],
]);
group("analisis-de-datos/numpy/ordenamiento-busqueda-y-seleccion",[
  ["definicion","Ordenamiento, búsqueda y selección","Las operaciones de ordenamiento devuelven valores o índices que permiten reorganizar otros arrays relacionados.",10,"python-numpy"],
  ["sort-y-argsort","sort y argsort","np.sort devuelve una copia ordenada y argsort los índices que producirían ese orden.",20,"python-numpy"],
  ["orden-descendente-y-estabilidad","Orden descendente y estabilidad","Puedes invertir el orden ascendente o usar argsort de negativos en datos numéricos apropiados. stable conserva orden de empates.",30,"python-numpy"],
  ["lexsort","lexsort","Ordena por varias claves; la última clave de la tupla tiene prioridad.",40,"python-numpy"],
  ["partition-y-argpartition","partition y argpartition","Colocan un elemento en su posición ordenada y separan menores y mayores sin ordenar completamente cada parte.",50,"python-numpy"],
  ["nonzero-y-argwhere","nonzero y argwhere","nonzero devuelve una tupla de arrays de índices por eje; argwhere devuelve una fila de coordenadas por coincidencia.",60,"python-numpy"],
  ["searchsorted","searchsorted","Devuelve posiciones donde insertar valores manteniendo el orden de un array ya ordenado.",70,"python-numpy"],
  ["take-y-take-along-axis","take y take_along_axis","take selecciona los mismos índices por un eje; take_along_axis permite índices diferentes en cada fila o sección.",80,"python-numpy"],
  ["extract-y-choose","extract y choose","extract selecciona valores con una condición aplanada; choose elige entre arrays según índices enteros.",90,"python-numpy"],
]);
group("analisis-de-datos/numpy/combinar-y-dividir-arrays",[
  ["definicion","Combinar y dividir arrays","Concatenate une arrays por un eje existente; stack crea un eje nuevo. Split separa un array en partes.",10,"python-numpy"],
  ["concatenate","concatenate","Une arrays por un eje existente; axis=None aplana antes de unir.",20,"python-numpy"],
  ["stack","stack","Apila arrays de la misma forma introduciendo un eje nuevo.",30,"python-numpy"],
  ["vstack-hstack-y-column-stack","vstack, hstack y column_stack","vstack apila por filas, hstack une horizontalmente según dimensiones y column_stack convierte vectores en columnas.",40,"python-numpy"],
  ["split-y-array-split","split y array_split","split divide en secciones iguales o por índices; array_split permite tamaños desiguales.",50,"python-numpy"],
  ["hsplit-y-vsplit","hsplit y vsplit","hsplit divide una matriz horizontalmente por columnas; vsplit verticalmente por filas.",60,"python-numpy"],
  ["append-insert-y-delete","append, insert y delete","Devuelven un nuevo array con elementos añadidos, insertados o eliminados.",70,"python-numpy"],
  ["repeat-y-tile","repeat y tile","repeat repite cada elemento; tile repite un bloque completo.",80,"python-numpy"],
]);
group("analisis-de-datos/numpy/ufuncs-y-operaciones-avanzadas",[
  ["definicion","Ufuncs y operaciones avanzadas","Una ufunc es una función universal con cálculo elemento a elemento, soporte de broadcasting y métodos de reducción cuando corresponde.",10,"python-numpy"],
  ["reduce-y-accumulate","reduce y accumulate","reduce combina valores de un eje hasta un resultado; accumulate conserva los resultados parciales.",20,"python-numpy"],
  ["outer","outer","El método outer de una ufunc combina cada elemento de un array con cada elemento del otro.",30,"python-numpy"],
  ["at","at","at actualiza posiciones in-place sin perder repeticiones de índices.",40,"python-numpy"],
  ["where-y-out-en-ufuncs","where y out en ufuncs","where indica posiciones donde calcular y out indica el destino del resultado.",50,"python-numpy"],
  ["apply-along-axis","apply_along_axis","Aplica una función 1D a cada sección de un eje de un array.",60,"python-numpy"],
]);
group("analisis-de-datos/numpy/series-acumulados-y-ventanas",[
  ["definicion","Series, acumulados y ventanas","Los acumulados y las diferencias describen cambios en observaciones ordenadas. Las ventanas móviles calculan métricas sobre intervalos consecutivos.",10,"python-numpy"],
  ["cumsum-y-cumprod","cumsum y cumprod","cumsum suma progresivamente; cumprod multiplica progresivamente.",20,"python-numpy"],
  ["diff","diff","Calcula diferencias entre elementos consecutivos; n repite la operación.",30,"python-numpy"],
  ["crecimiento-y-cambio-porcentual","Crecimiento y cambio porcentual","El cambio relativo se obtiene dividiendo la diferencia por el valor anterior.",40,"python-numpy"],
  ["maximum-accumulate-y-minimum-accumulate","maximum.accumulate y minimum.accumulate","Conservan el máximo o mínimo observado hasta cada posición.",50,"python-numpy"],
  ["convolve-y-media-movil","convolve y media móvil","convolve aplica un núcleo de pesos a una serie. Con pesos iguales y mode='valid' calcula promedios de ventanas completas.",60,"python-numpy"],
  ["sliding-window-view","sliding_window_view","Crea vistas de todas las ventanas consecutivas de tamaño fijo.",70,"python-numpy"],
]);
group("analisis-de-datos/numpy/limpieza-escalado-y-metricas",[
  ["definicion","Limpieza, escalado y métricas","Las operaciones vectorizadas permiten transformar datos, detectar valores atípicos y calcular indicadores sin recorrer cada fila.",10,"python-numpy"],
  ["porcentajes-y-participacion","Porcentajes y participación","Divide cada valor por el total y multiplica por 100 para expresar su participación.",20,"python-numpy"],
  ["normalizacion-min-max","Normalización min-max","Reescala datos con (x-min)/(max-min), normalmente al rango de cero a uno.",30,"python-numpy"],
  ["estandarizacion-y-z-score","Estandarización y z-score","Un z-score expresa cuántas desviaciones estándar separan un valor de la media.",40,"python-numpy"],
  ["outliers-con-iqr","Outliers con IQR","El rango intercuartílico es Q3-Q1; una regla habitual marca valores fuera de Q1-1.5 IQR y Q3+1.5 IQR.",50,"python-numpy"],
  ["outliers-con-z-score","Outliers con z-score","Una regla basada en desviaciones estándar marca valores alejados de la media; el umbral es una decisión analítica.",60,"python-numpy"],
  ["agrupar-mediante-codigos","Agrupar mediante códigos","Combina unique con return_inverse y bincount para resumir categorías sin un ciclo explícito.",70,"python-numpy"],
]);
group("analisis-de-datos/numpy/fechas-y-duraciones",[
  ["definicion","Fechas y duraciones","datetime64 representa fechas y horas con una unidad de resolución; timedelta64 representa duraciones.",10,"python-numpy"],
  ["datetime64-y-unidades","datetime64 y unidades","Un dtype datetime64 puede almacenar días, segundos u otras unidades; convertir a una unidad más gruesa descarta precisión.",20,"python-numpy"],
  ["timedelta64-y-diferencias","timedelta64 y diferencias","Restar fechas compatibles produce duraciones; sumar una duración desplaza una fecha.",30,"python-numpy"],
  ["nat-e-isnat","NaT e isnat","NaT representa una fecha o duración faltante. isnat crea una máscara de estos valores.",40,"python-numpy"],
  ["agrupacion-por-periodo","Agrupación por periodo","Convertir a datetime64[M] o datetime64[Y] permite identificar meses o años de observación.",50,"python-numpy"],
  ["is-busday-y-busday-count","is_busday y busday_count","is_busday identifica días laborales y busday_count cuenta días hábiles entre dos fechas, excluyendo la final.",60,"python-numpy"],
  ["busday-offset-y-calendarios","busday_offset y calendarios","Desplaza una fecha en días hábiles, con reglas para fechas inicialmente no laborables. busdaycalendar permite personalizar calendario.",70,"python-numpy"],
]);
group("analisis-de-datos/numpy/texto-vectorizado",[
  ["definicion","Texto vectorizado","np.strings ofrece operaciones de cadenas elemento a elemento sobre arrays compatibles. No es un sustituto de todos los métodos de texto de pandas.",10,"python-numpy"],
  ["upper-lower-y-strip","upper, lower y strip","upper y lower cambian mayúsculas y minúsculas; strip elimina caracteres de los extremos, espacios por defecto.",20,"python-numpy"],
  ["replace-add-y-str-len","replace, add y str_len","replace sustituye fragmentos, add concatena elementos y str_len cuenta caracteres.",30,"python-numpy"],
  ["busqueda-de-cadenas","Búsqueda de cadenas","find busca la posición de una subcadena; startswith y endswith comprueban prefijos o sufijos.",40,"python-numpy"],
  ["stringdtype-y-texto-de-longitud-fija","StringDType y texto de longitud fija","Los dtypes U tienen longitud fija en caracteres; StringDType almacena cadenas de longitud variable.",50,"python-numpy"],
]);
group("analisis-de-datos/numpy/aleatoriedad-y-muestreo",[
  ["definicion","Aleatoriedad y muestreo","Generator genera números pseudoaleatorios y muestras. default_rng crea un generador moderno con una semilla opcional.",10,"python-numpy"],
  ["default-rng-y-semillas","default_rng y semillas","default_rng inicializa el generador; dos generadores con la misma semilla producen la misma secuencia bajo las mismas condiciones.",20,"python-numpy"],
  ["random-integers-y-uniform","random, integers y uniform","random genera valores en [0,1), integers enteros con límite alto excluido por defecto, uniform valores de una distribución uniforme.",30,"python-numpy"],
  ["normal","normal","Genera muestras de una distribución normal con media loc y desviación scale.",40,"python-numpy"],
  ["choice","choice","Selecciona valores aleatoriamente, con o sin reemplazo y pesos p opcionales.",50,"python-numpy"],
  ["shuffle-y-permutation","shuffle y permutation","shuffle modifica la colección in-place; permutation devuelve una versión permutada.",60,"python-numpy"],
  ["binomial-poisson-y-exponential","binomial, poisson y exponential","Binomial modela éxitos en ensayos, Poisson conteos de eventos y exponencial tiempos de espera bajo sus hipótesis.",70,"python-numpy"],
  ["monte-carlo","Monte Carlo","Monte Carlo estima una magnitud repitiendo simulaciones de un modelo aleatorio.",80,"python-numpy"],
  ["bootstrap","Bootstrap","Bootstrap estima variabilidad de una estadística mediante remuestreo con reemplazo de observaciones.",90,"python-numpy"],
]);
group("analisis-de-datos/numpy/precision-y-errores-numericos",[
  ["definicion","Precisión y errores numéricos","Los tipos numéricos tienen límites y los cálculos flotantes son aproximados. NumPy puede gestionar avisos por operaciones inválidas.",10,"python-numpy"],
  ["overflow-y-underflow","Overflow y underflow","Overflow ocurre al superar el rango del tipo; underflow flotante ocurre cuando un resultado es demasiado pequeño para conservar precisión o se redondea a cero.",20,"python-numpy"],
  ["precision-flotante","Precisión flotante","Los números binarios de punto flotante no representan exactamente todos los decimales. finfo.eps mide separación relativa cerca de uno.",30,"python-numpy"],
  ["errstate-y-seterr","errstate y seterr","errstate cambia temporalmente el tratamiento de errores flotantes; seterr cambia la configuración vigente y devuelve la anterior.",40,"python-numpy"],
]);
group("analisis-de-datos/numpy/algebra-lineal",[
  ["definicion","Álgebra lineal","Las operaciones matriciales combinan filas y columnas mediante productos y transformaciones lineales. np.linalg agrupa operaciones para resolver sistemas y descomponer matrices.",10,"python-numpy"],
  ["dot-matmul-y","dot, matmul y @","Para matrices 2D, dot y matmul calculan el producto matricial; @ usa matmul. Para vectores 1D dot da el producto interno.",20,"python-numpy"],
  ["inner-outer-y-tensordot","inner, outer y tensordot","inner combina últimos ejes, outer combina pares de elementos aplanados y tensordot contrae los ejes indicados.",30,"python-numpy"],
  ["einsum","einsum","Describe contracciones mediante etiquetas de ejes. Las etiquetas omitidas de la salida se suman.",40,"python-numpy"],
  ["normas","Normas","linalg.norm mide longitud de vectores o magnitudes matriciales según ord y axis.",50,"python-numpy"],
  ["diag-trace-tril-y-triu","diag, trace, tril y triu","diag extrae o construye diagonales, trace suma la diagonal y tril/triu conservan partes triangulares.",60,"python-numpy"],
  ["solve-e-inv","solve e inv","solve obtiene x de Ax=b para una matriz cuadrada no singular; inv calcula la inversa.",70,"python-numpy"],
  ["determinante-y-rango","Determinante y rango","det calcula el determinante de una matriz cuadrada; matrix_rank estima su rango numérico.",80,"python-numpy"],
  ["valores-y-vectores-propios","Valores y vectores propios","eig devuelve valores y vectores propios; eigh se especializa en matrices simétricas reales o hermíticas.",90,"python-numpy"],
  ["svd-y-qr","SVD y QR","svd descompone A en U, valores singulares y Vh; qr en Q ortogonal y R triangular.",100,"python-numpy"],
  ["minimos-cuadrados","Mínimos cuadrados","linalg.lstsq encuentra coeficientes que minimizan la norma del residuo Ax-b.",110,"python-numpy"],
]);
group("analisis-de-datos/numpy/interpolacion-y-calculo-numerico",[
  ["definicion","Interpolación y cálculo numérico","NumPy aproxima valores entre observaciones y operaciones matemáticas discretas sobre muestras.",10,"python-numpy"],
  ["interp","interp","interp hace interpolación lineal 1D entre puntos de referencia ordenados.",20,"python-numpy"],
  ["gradient","gradient","gradient aproxima derivadas mediante diferencias finitas, con reglas especiales en bordes.",30,"python-numpy"],
  ["trapezoid","trapezoid","Integra aproximadamente valores mediante trapecios. Es útil para sumar áreas entre observaciones.",40,"python-numpy"],
]);
group("analisis-de-datos/numpy/fourier-y-analisis-de-frecuencias",[
  ["definicion","Fourier y análisis de frecuencias","np.fft transforma una secuencia de muestras en componentes de frecuencia. Se usa para identificar periodicidad en señales regularmente espaciadas.",10,"python-numpy"],
  ["fft-e-ifft","fft e ifft","fft calcula la transformada discreta de Fourier; ifft reconstruye las muestras desde sus coeficientes.",20,"python-numpy"],
  ["rfft-y-rfftfreq","rfft y rfftfreq","rfft calcula solo las frecuencias no negativas necesarias para una señal real; rfftfreq indica sus frecuencias físicas.",30,"python-numpy"],
]);
group("analisis-de-datos/numpy/polinomios",[
  ["definicion","Polinomios","numpy.polynomial representa polinomios y permite evaluarlos o ajustarlos a observaciones.",10,"python-numpy"],
  ["polynomial-y-evaluacion","Polynomial y evaluación","Polynomial crea un polinomio con coeficientes constantes, lineales y de grados superiores.",20,"python-numpy"],
  ["polynomial-fit","Polynomial.fit","Ajusta un polinomio de grado indicado por mínimos cuadrados; convert recupera coeficientes en la base estándar.",30,"python-numpy"],
  ["operaciones-y-derivadas","Operaciones y derivadas","Los objetos Polynomial admiten suma, producto, deriv y integ.",40,"python-numpy"],
]);
group("analisis-de-datos/numpy/arrays-estructurados-y-enmascarados",[
  ["definicion","Arrays estructurados y enmascarados","Los arrays estructurados almacenan registros con campos de distintos tipos; los enmascarados mantienen datos y una máscara de invalidez.",10,"python-numpy"],
  ["structured-arrays","Structured arrays","Un dtype estructurado asigna un tipo y nombre a cada campo. Los campos se acceden por su nombre.",20,"python-numpy"],
  ["record-arrays","Record arrays","Un recarray permite acceder a campos mediante atributos además de índices por nombre.",30,"python-numpy"],
  ["masked-arrays-y-np-ma","Masked arrays y np.ma","np.ma.array guarda valores junto con una máscara; True indica un elemento oculto o inválido.",40,"python-numpy"],
  ["masked-invalid-y-compresion","masked_invalid y compresión","masked_invalid enmascara NaN e infinitos. compressed devuelve un array 1D de los elementos no enmascarados.",50,"python-numpy"],
]);
group("analisis-de-datos/numpy/archivos-e-intercambio-de-datos",[
  ["definicion","Archivos e intercambio de datos","NumPy puede leer y escribir texto numérico, archivos binarios propios y arrays mapeados en memoria.",10,"python-numpy"],
  ["loadtxt-y-savetxt","loadtxt y savetxt","loadtxt lee texto numérico regular; savetxt escribe valores con formato y delimitador configurables.",20,"python-numpy"],
  ["genfromtxt","genfromtxt","Lee texto y permite reconocer valores ausentes, encabezados y tipos. Para float, los datos vacíos suelen convertirse en NaN.",30,"python-numpy"],
  ["save-y-load","save y load","save almacena un array en formato NPY y load lo recupera con su forma y dtype.",40,"python-numpy"],
  ["savez-y-savez-compressed","savez y savez_compressed","Guardan varios arrays nombrados en un archivo NPZ; la segunda función comprime el contenido.",50,"python-numpy"],
  ["memmap","memmap","Mapea un archivo binario para acceder a regiones del array sin cargarlo completo de una vez.",60,"python-numpy"],
]);
group("analisis-de-datos/numpy/integracion-con-pandas",[
  ["definicion","Integración con pandas","Pandas representa datos tabulares con etiquetas y tipos por columna; NumPy aporta arrays y operaciones numéricas. to_numpy permite pasar de pandas a NumPy.",10,"python-numpy"],
  ["series-to-numpy","Series.to_numpy","Convierte una Series a un ndarray. Puede cambiar el dtype o requerir una copia según el tipo original.",20,"python-numpy"],
  ["dataframe-to-numpy","DataFrame.to_numpy","Convierte columnas seleccionadas a una matriz con un dtype común. Si hay texto y números, puede resultar object.",30,"python-numpy"],
  ["convertir-ndarray-a-series-o-dataframe","Convertir ndarray a Series o DataFrame","Los constructores de pandas aceptan arrays y permiten recuperar etiquetas explícitas.",40,"python-numpy"],
]);
group("analisis-de-datos/numpy/rendimiento-y-validacion",[
  ["definicion","Rendimiento y validación","La eficiencia de NumPy depende de vectorización, formas, tipos y copias. Antes de optimizar, verifica que las operaciones produzcan resultados equivalentes.",10,"python-numpy"],
  ["medir-tiempos-con-timeit","Medir tiempos con timeit","timeit repite una operación y permite comparar tiempos bajo el mismo entorno. Los tiempos dependen del equipo y la carga.",20,"python-numpy"],
  ["consumo-de-memoria-y-dtype","Consumo de memoria y dtype","Reducir el ancho del tipo puede ahorrar memoria si mantiene el rango y precisión requeridos.",30,"python-numpy"],
  ["validacion-con-numpy-testing","Validación con numpy.testing","assert_array_equal comprueba valores y forma; assert_allclose comprueba aproximación numérica con tolerancias.",40,"python-numpy"],
]);
group("analisis-de-datos/openpyxl/workbook",[
  ["definicion","Workbook y archivos","Un Workbook representa un libro de Excel en memoria. Se crea con Workbook() o se carga desde un archivo existente.",10,"python-openpyxl"],
  ["crear-y-guardar","Crear y guardar","save() escribe el estado del libro en un archivo .xlsx.",20,"python-openpyxl"],
  ["load-workbook","load_workbook()","Abre un libro existente para leerlo o editarlo.",30,"python-openpyxl"],
  ["guardar-y-cerrar","Guardar cambios y cerrar","save() persiste cambios y close() cierra los recursos del libro cuando corresponda.",40,"python-openpyxl"],
  ["formatos-admitidos","Archivos admitidos","openpyxl trabaja con formatos OOXML de Excel: xlsx, xlsm, xltx y xltm.",50,"python-openpyxl"],
]);
group("analisis-de-datos/openpyxl/worksheet",[
  ["definicion","Hojas de cálculo","Una Worksheet representa una hoja dentro de un libro y permite acceder a sus celdas.",10,"python-openpyxl"],
  ["hoja-activa","active y sheetnames","active devuelve la hoja activa; sheetnames devuelve los títulos en orden.",20,"python-openpyxl"],
  ["acceso-por-nombre","Acceso por nombre","wb[nombre] selecciona una hoja concreta por su título.",30,"python-openpyxl"],
  ["crear-y-renombrar","create_sheet() y title","create_sheet() agrega una hoja; title permite cambiar su nombre.",40,"python-openpyxl"],
  ["eliminar-hoja","remove()","remove() elimina un objeto Worksheet del libro.",50,"python-openpyxl"],
  ["copiar-hoja","copy_worksheet()","Copia celdas y algunas propiedades de una hoja dentro del mismo libro.",60,"python-openpyxl"],
  ["reordenar-hojas","move_sheet()","Mueve una hoja un número de posiciones respecto de su ubicación.",70,"python-openpyxl"],
  ["visibilidad-hoja","sheet_state","Controla si la hoja es visible, hidden o veryHidden.",80,"python-openpyxl"],
]);
group("analisis-de-datos/openpyxl/celdas",[
  ["definicion","Celdas y valores","Cell representa una celda y su contenido, coordenadas, tipo y formato.",10,"python-openpyxl"],
  ["acceso-a-celdas","Notación A1 y cell()","Puedes seleccionar una celda por su dirección o por índices de fila y columna.",20,"python-openpyxl"],
  ["escribir-valores","Escribir y limpiar","Asigna un valor a una dirección o a .value; None limpia el contenido.",30,"python-openpyxl"],
  ["tipos-de-celdas","Tipos y data_type","openpyxl reconoce números, cadenas, booleanos, fechas, fórmulas, errores y celdas vacías.",40,"python-openpyxl"],
  ["coordenadas-y-offset","Coordenadas y offset()","row, column y coordinate identifican la posición; offset() accede a una celda relativa.",50,"python-openpyxl"],
  ["propiedades-de-celda","is_date y has_style","is_date reconoce valores o formatos de fecha; has_style indica si hay estilo no predeterminado.",60,"python-openpyxl"],
  ["texto-literal","Texto literal que comienza con =","Puedes especificar tipo texto si una cadena no debe convertirse en fórmula.",70,"python-openpyxl"],
]);
group("analisis-de-datos/openpyxl/rangos",[
  ["definicion","Rangos e iteración","Un rango reúne varias celdas; iterar permite leer filas o columnas sin escribir una dirección por cada dato.",10,"python-openpyxl"],
  ["rows-y-columns","Filas y columnas completas","rows y columns generan grupos de objetos Cell por fila o columna.",20,"python-openpyxl"],
  ["iter-rows","iter_rows()","Permite recorrer un rectángulo por filas con límites explícitos.",30,"python-openpyxl"],
  ["iter-cols","iter_cols()","Recorre un rectángulo por columnas en modo normal.",40,"python-openpyxl"],
  ["solo-valores","values_only y values","values_only=True devuelve valores en lugar de objetos; ws.values recorre los valores de toda la hoja.",50,"python-openpyxl"],
  ["dimensiones","Dimensiones","max_row, max_column, min_row, min_column y calculate_dimension() describen el rectángulo de celdas registrado.",60,"python-openpyxl"],
]);
group("analisis-de-datos/openpyxl/edicion",[
  ["definicion","Escritura y edición de estructura","La hoja permite añadir registros, insertar o borrar filas y columnas y mover rangos.",10,"python-openpyxl"],
  ["append","append()","Agrega una fila a continuación de las filas registradas.",20,"python-openpyxl"],
  ["insertar-eliminar-filas","insert_rows() y delete_rows()","Inserta filas antes de un índice o elimina una cantidad desde ese índice.",30,"python-openpyxl"],
  ["insertar-eliminar-columnas","insert_cols() y delete_cols()","Inserta o borra columnas por su índice numérico.",40,"python-openpyxl"],
  ["mover-rangos","move_range()","Desplaza celdas y puede traducir referencias relativas de fórmulas movidas con translate=True.",50,"python-openpyxl"],
  ["combinar-celdas","merge_cells() y unmerge_cells()","Combina un rectángulo en una celda visual; solo conserva el valor de la superior izquierda.",60,"python-openpyxl"],
]);
group("analisis-de-datos/openpyxl/coordenadas",[
  ["definicion","Utilidades de coordenadas","openpyxl.utils ofrece conversiones entre índices numéricos y referencias de Excel.",10,"python-openpyxl"],
  ["indices-y-letras","get_column_letter() y column_index_from_string()","Convierten entre números de columna y letras.",20,"python-openpyxl"],
  ["referencias","coordinate_from_string() y absolute_coordinate()","Descomponen una dirección de celda o convierten una referencia a absoluta.",30,"python-openpyxl"],
  ["limites-de-rango","range_boundaries()","Devuelve los límites numéricos de un rango.",40,"python-openpyxl"],
  ["direcciones-de-rango","rows_from_range() y cols_from_range()","Generan direcciones agrupadas por filas o columnas sin acceder a los valores.",50,"python-openpyxl"],
  ["objetos-rango","CellRange y MultiCellRange","Representan rectángulos y conjuntos de rectángulos; permiten operaciones sobre referencias.",60,"python-openpyxl"],
]);
group("analisis-de-datos/openpyxl/estilos",[
  ["definicion","Formato de celdas","Los estilos cambian la presentación de celdas sin cambiar su valor.",10,"python-openpyxl"],
  ["fuente","Font()","Controla negrita, cursiva, tamaño, nombre y color de texto.",20,"python-openpyxl"],
  ["rellenos","PatternFill() y GradientFill()","PatternFill aplica un relleno sólido o patrón; GradientFill aplica una transición de colores.",30,"python-openpyxl"],
  ["bordes","Border() y Side()","Border define los lados de una celda; Side define su línea y color.",40,"python-openpyxl"],
  ["alineacion","Alignment()","Controla alineación horizontal y vertical, sangría, rotación y ajuste de texto.",50,"python-openpyxl"],
  ["formato-numerico","number_format","Controla cómo se presenta un número, porcentaje, moneda o fecha.",60,"python-openpyxl"],
  ["estilo-reutilizable","NamedStyle()","Registra un estilo con nombre y aplícalo a múltiples celdas.",70,"python-openpyxl"],
  ["copiar-estilos","Copiar estilos","copy() duplica un objeto de estilo para asignarlo o cambiarlo sin mutar el estilo de origen.",80,"python-openpyxl"],
  ["colores","Colores ARGB, tema e índice","Color admite rgb, indexed y theme; tint aclara u oscurece un color de tema.",90,"python-openpyxl"],
]);
group("analisis-de-datos/openpyxl/vista",[
  ["definicion","Dimensiones y vista","Las dimensiones y opciones de vista controlan cómo se presenta una hoja al abrirla.",10,"python-openpyxl"],
  ["ancho-y-alto","Ancho y alto","column_dimensions y row_dimensions permiten ajustar anchos y alturas.",20,"python-openpyxl"],
  ["freeze-panes","Inmovilizar paneles","freeze_panes deja fijas las filas superiores y columnas anteriores a una celda.",30,"python-openpyxl"],
  ["ocultar-filas-columnas","Ocultar filas y columnas","hidden controla la visibilidad sin borrar los datos.",40,"python-openpyxl"],
  ["agrupar-dimensiones","Agrupar filas y columnas","group() crea niveles de esquema que se pueden expandir y contraer.",50,"python-openpyxl"],
  ["opciones-de-vista","Cuadrícula, zoom y pestaña","sheet_view y sheet_properties ajustan cuadrícula, zoom y color de pestaña.",60,"python-openpyxl"],
  ["seleccion-inicial","Selección inicial","La selección de la vista controla qué celda aparece activa al abrir la hoja.",70,"python-openpyxl"],
]);
group("analisis-de-datos/openpyxl/formulas",[
  ["definicion","Fórmulas de Excel","openpyxl almacena y recupera fórmulas de Excel; no implementa su motor de cálculo.",10,"python-openpyxl"],
  ["agregaciones-y-condiciones","Fórmulas de agregación y condición","SUM, AVERAGE, IF y otras funciones se escriben como cadenas de fórmula.",20,"python-openpyxl"],
  ["referencias-de-formulas","Referencias relativas, absolutas y mixtas","Las referencias relativas cambian al copiar fórmulas; el signo $ fija fila, columna o ambas.",30,"python-openpyxl"],
  ["referencias-entre-hojas","Referencias entre hojas","Una fórmula puede referirse a una celda de otra hoja usando Hoja!Celda.",40,"python-openpyxl"],
  ["data-only","data_only","load_workbook(data_only=True) devuelve el resultado almacenado por una aplicación de cálculo, si existe.",50,"python-openpyxl"],
  ["traducir-formulas","Translator()","Desplaza referencias relativas desde una celda de origen a otra de destino.",60,"python-openpyxl"],
  ["tokenizar-formulas","Tokenizer","Divide una expresión en tokens para inspeccionar sus componentes.",70,"python-openpyxl"],
  ["recalculo","CalcProperties","Las propiedades de cálculo solicitan cómo debe recalcular el libro una aplicación compatible.",80,"python-openpyxl"],
  ["formulas-especiales","ArrayFormula y DataTableFormula","Representan fórmulas matriciales y tablas de hipótesis de Excel.",90,"python-openpyxl"],
]);
group("analisis-de-datos/openpyxl/nombres-definidos",[
  ["definicion","Rangos con nombre","Los nombres definidos asignan un identificador a una referencia, fórmula o constante del libro.",10,"python-openpyxl"],
  ["crear-nombres","Crear y usar nombres","Un nombre global puede utilizarse desde las fórmulas de distintas hojas.",20,"python-openpyxl"],
  ["nombres-locales","Nombres locales y destinos","Un nombre local pertenece a una hoja; destinations permite obtener sus referencias estáticas.",30,"python-openpyxl"],
  ["eliminar-nombres","Eliminar un nombre","Los contenedores de nombres permiten eliminar un identificador por su clave.",40,"python-openpyxl"],
]);
group("analisis-de-datos/openpyxl/limpieza-y-analisis",[
  ["definicion","Limpieza y análisis con Python","openpyxl entrega valores de Excel; las transformaciones y cálculos se realizan con Python o una biblioteca de análisis.",10,"python-openpyxl"],
  ["valores-faltantes","Detectar y reemplazar vacíos","Comprueba None para localizar celdas vacías y aplica un valor alternativo si corresponde.",20,"python-openpyxl"],
  ["detectar-duplicados","Detectar duplicados","Cuenta repeticiones de una clave con Counter o registra claves vistas con un set.",30,"python-openpyxl"],
  ["eliminar-duplicados","Eliminar duplicados","Reconstruye una hoja con una sola fila por clave, conservando la primera o la última según una regla explícita.",40,"python-openpyxl"],
  ["limpiar-texto","Limpiar texto y reemplazar","Usa métodos de str para quitar espacios, normalizar mayúsculas o reemplazar fragmentos.",50,"python-openpyxl"],
  ["convertir-tipos","Convertir tipos","int, float y str convierten valores si su contenido es compatible.",60,"python-openpyxl"],
  ["filtrar-y-ordenar","Filtrar y ordenar datos reales","Usa condiciones y sorted() para seleccionar y ordenar registros en Python.",70,"python-openpyxl"],
  ["agregaciones","Agregaciones","Calcula métricas con sum, len, min, max y operaciones aritméticas.",80,"python-openpyxl"],
  ["agrupaciones","Agrupar registros","Un diccionario o defaultdict acumula métricas por categoría.",90,"python-openpyxl"],
]);
group("analisis-de-datos/openpyxl/fechas",[
  ["definicion","Fechas y horas","Excel representa fechas y horas con valores seriales o formatos ISO; openpyxl los convierte a objetos de datetime cuando corresponde.",10,"python-openpyxl"],
  ["leer-escribir-fechas","Leer y escribir fechas","Asigna date o datetime y utiliza number_format para controlar su presentación.",20,"python-openpyxl"],
  ["calculos-de-fechas","Parsear y calcular diferencias","Convierte texto a fecha y usa timedelta para calcular intervalos.",30,"python-openpyxl"],
  ["calendarios","Calendarios 1900 y 1904","wb.epoch indica el sistema de fechas; las utilidades to_excel y from_excel convierten seriales.",40,"python-openpyxl"],
  ["fechas-iso","ISO 8601","iso_dates=True solicita guardar las fechas compatibles como texto ISO en el XML.",50,"python-openpyxl"],
]);
group("analisis-de-datos/openpyxl/tablas",[
  ["definicion","Tablas de Excel","Una Table convierte un rango rectangular con cabeceras de texto en una tabla estructurada de Excel.",10,"python-openpyxl"],
  ["crear-tabla-con-estilo","Table y TableStyleInfo","TableStyleInfo permite elegir un estilo de tabla y activar bandas de filas o columnas.",20,"python-openpyxl"],
  ["consultar-eliminar-tablas","Consultar y eliminar tablas","ws.tables permite buscar tablas por nombre y eliminarlas sin borrar sus celdas.",30,"python-openpyxl"],
  ["redimensionar-tabla","Redimensionar una tabla","ref define el área de una tabla; al añadir registros, actualízala y sincroniza su autofiltro si existe.",40,"python-openpyxl"],
]);
group("analisis-de-datos/openpyxl/autofiltros",[
  ["definicion","Autofiltros y criterios de ordenación","auto_filter configura filtros y ordenaciones que puede aplicar Excel al abrir o interactuar con la hoja.",10,"python-openpyxl"],
  ["filtrar-por-valores","add_filter_column()","Define los valores aceptados en una columna relativa al rango filtrado.",20,"python-openpyxl"],
  ["criterio-de-orden","add_sort_condition()","Configura un criterio de ordenación sobre un rango.",30,"python-openpyxl"],
  ["filtros-numericos","Filtros numéricos personalizados","CustomFilter y NumberFilter expresan comparaciones como mayor que o menor que.",40,"python-openpyxl"],
  ["filtros-texto-fecha","Filtros de texto y fechas","StringFilter permite patrones de texto y DateGroupItem permite agrupar fechas por componentes.",50,"python-openpyxl"],
]);
group("analisis-de-datos/openpyxl/formato-condicional",[
  ["definicion","Formato condicional","El formato condicional aplica estilos visuales en Excel si se cumple una regla.",10,"python-openpyxl"],
  ["comparar-celdas","CellIsRule()","Aplica una regla basada en una comparación con el valor de cada celda.",20,"python-openpyxl"],
  ["regla-con-formula","FormulaRule()","Evalúa una fórmula relativa a la primera celda del rango para decidir el formato.",30,"python-openpyxl"],
  ["resaltar-duplicados","Duplicados","Una regla duplicateValues marca celdas con valores repetidos.",40,"python-openpyxl"],
  ["escalas-de-color","ColorScaleRule()","Asigna colores según la posición de cada valor en una escala.",50,"python-openpyxl"],
  ["barras-de-datos","DataBarRule()","Representa magnitudes mediante barras dentro de las celdas.",60,"python-openpyxl"],
  ["conjuntos-de-iconos","IconSetRule()","Asigna iconos según umbrales de valor o porcentaje.",70,"python-openpyxl"],
]);
group("analisis-de-datos/openpyxl/validacion",[
  ["definicion","Validación de datos","DataValidation define restricciones para valores introducidos por usuarios en Excel.",10,"python-openpyxl"],
  ["lista-desplegable","Lista desplegable","type='list' limita la entrada a una lista literal o a un rango.",20,"python-openpyxl"],
  ["validar-numeros","Enteros y decimales","whole y decimal restringen números a rangos o comparaciones.",30,"python-openpyxl"],
  ["validar-fechas-texto","Fechas y longitud de texto","date y textLength permiten limitar fechas o la cantidad de caracteres.",40,"python-openpyxl"],
  ["validacion-personalizada","Validación personalizada","type='custom' utiliza una fórmula que debe evaluarse como verdadera.",50,"python-openpyxl"],
  ["mensajes-validacion","Mensajes de entrada y error","prompt, error, promptTitle y errorTitle personalizan el mensaje mostrado al usuario.",60,"python-openpyxl"],
]);
group("analisis-de-datos/openpyxl/graficos",[
  ["definicion","Gráficos: datos y series","Un gráfico nativo de Excel se construye con un objeto Chart y referencias a los datos de una hoja.",10,"python-openpyxl"],
  ["referencia-de-datos","Reference()","Reference define una región de datos usada en series o categorías.",20,"python-openpyxl"],
  ["series-y-categorias","Series y categorías","add_data incorpora series y set_categories asigna etiquetas a los puntos.",30,"python-openpyxl"],
  ["titulos-y-ejes","Títulos, ejes y leyenda","Personaliza el título del gráfico, los títulos de ejes y la ubicación de la leyenda.",40,"python-openpyxl"],
  ["anclaje-y-tamano","Anclaje, tamaño y estilos","add_chart coloca el gráfico en una celda; width y height especifican su tamaño en centímetros.",50,"python-openpyxl"],
  ["etiquetas-de-datos","Etiquetas de datos","DataLabelList permite mostrar valores o etiquetas de puntos.",60,"python-openpyxl"],
]);
group("analisis-de-datos/openpyxl/tipos-de-graficos",[
  ["definicion","Tipos de gráficos","Selecciona la clase de gráfico según la pregunta: comparar categorías, mostrar evolución, proporciones o relaciones.",10,"python-openpyxl"],
  ["barras","BarChart()","Compara magnitudes por categorías mediante columnas o barras horizontales.",20,"python-openpyxl"],
  ["lineas-y-areas","LineChart() y AreaChart()","LineChart muestra evolución; AreaChart rellena el área bajo una serie.",30,"python-openpyxl"],
  ["pastel-y-dona","PieChart() y DoughnutChart()","Muestran partes de un total, preferentemente con pocas categorías y datos positivos.",40,"python-openpyxl"],
  ["dispersion","ScatterChart()","Representa pares numéricos X e Y mediante una serie explícita.",50,"python-openpyxl"],
  ["burbujas","BubbleChart()","Agrega una tercera magnitud que determina el tamaño de cada punto.",60,"python-openpyxl"],
  ["radar","RadarChart()","Compara perfiles de varias métricas sobre ejes radiales.",70,"python-openpyxl"],
  ["financiero-y-superficie","StockChart() y SurfaceChart()","StockChart muestra series financieras compatibles; SurfaceChart representa una matriz de valores.",80,"python-openpyxl"],
  ["histograma","Histograma por frecuencias","Calcula frecuencias por intervalos en Python y represéntalas con un BarChart.",90,"python-openpyxl"],
]);
group("analisis-de-datos/openpyxl/graficos-avanzados",[
  ["definicion","Gráficos avanzados","Los gráficos pueden combinar series, modificar sus propiedades y usar ejes adicionales.",10,"python-openpyxl"],
  ["graficos-apilados","Gráficos apilados","grouping='stacked' apila series por categoría; percentStacked muestra proporciones.",20,"python-openpyxl"],
  ["grafico-combinado","Gráfico combinado y eje secundario","Se pueden combinar gráficos y asignar un eje Y secundario mediante un identificador distinto.",30,"python-openpyxl"],
  ["escalas-y-tendencia","Escalas y tendencias","scaling ajusta el dominio de los ejes y Trendline añade una tendencia configurada.",40,"python-openpyxl"],
  ["hoja-de-grafico","Chartsheet","create_chartsheet() crea una hoja dedicada a un gráfico.",50,"python-openpyxl"],
]);
group("analisis-de-datos/openpyxl/objetos-adicionales",[
  ["definicion","Imágenes, comentarios e hipervínculos","Una hoja puede incluir imágenes, anotaciones e hipervínculos además de valores.",10,"python-openpyxl"],
  ["insertar-imagen","Image() y add_image()","Inserta una imagen rasterizada mediante Image y un anclaje de hoja.",20,"python-openpyxl"],
  ["comentarios","Comment()","Comment añade una anotación de texto y autor a una celda.",30,"python-openpyxl"],
  ["hipervinculos","Hipervínculos","hyperlink asocia un destino a una celda; su valor puede ser un texto distinto del destino.",40,"python-openpyxl"],
  ["texto-enriquecido","Texto enriquecido","CellRichText permite combinar fragmentos con estilos distintos dentro de una misma celda.",50,"python-openpyxl"],
]);
group("analisis-de-datos/openpyxl/proteccion",[
  ["definicion","Protección y seguridad","La protección de Excel limita ciertas modificaciones accidentales en hojas y libros.",10,"python-openpyxl"],
  ["proteccion-celdas","Protection()","locked y hidden indican si una celda se bloquea o si su fórmula se oculta al proteger la hoja.",20,"python-openpyxl"],
  ["proteger-hoja","Proteger una hoja","sheet protection permite establecer contraseña y restricciones de edición.",30,"python-openpyxl"],
  ["proteger-libro","Proteger estructura del libro","wb.security.lockStructure limita cambios en la estructura de hojas.",40,"python-openpyxl"],
]);
group("analisis-de-datos/openpyxl/impresion",[
  ["definicion","Impresión y configuración de página","Las propiedades de impresión controlan qué se imprime y cómo se distribuye en páginas.",10,"python-openpyxl"],
  ["configurar-pagina","Orientación, papel y escala","page_setup define orientación y papel; PageSetupProperties habilita ajustar a páginas.",20,"python-openpyxl"],
  ["area-y-titulos","Área y títulos repetidos","print_area limita la impresión; print_title_rows y print_title_cols repiten encabezados.",30,"python-openpyxl"],
  ["margenes","Márgenes","page_margins configura márgenes en pulgadas.",40,"python-openpyxl"],
  ["encabezados-y-pies","Encabezados y pies","oddHeader y oddFooter permiten añadir textos y códigos de página en páginas impares o todas si no hay diseño diferente.",50,"python-openpyxl"],
  ["saltos-de-pagina","Saltos de página","Break agrega saltos manuales de fila o columna.",60,"python-openpyxl"],
]);
group("analisis-de-datos/openpyxl/rendimiento",[
  ["definicion","Archivos grandes y memoria","Los modos optimizados permiten leer o generar libros grandes de forma incremental.",10,"python-openpyxl"],
  ["solo-lectura","read_only=True","Carga las filas de manera diferida con ReadOnlyWorksheet.",20,"python-openpyxl"],
  ["reset-dimensions","Dimensiones incorrectas","En read_only las dimensiones dependen de metadatos del archivo; reset_dimensions() permite ignorarlos si son erróneos.",30,"python-openpyxl"],
  ["solo-escritura","write_only=True","Genera filas secuencialmente con bajo consumo de memoria.",40,"python-openpyxl"],
  ["celdas-optimizadas","WriteOnlyCell()","Permite preparar estilos o comentarios para una celda en una hoja write_only.",50,"python-openpyxl"],
  ["procesamiento-incremental","Procesamiento incremental","Consume las filas una por una en vez de convertirlas todas en una lista.",60,"python-openpyxl"],
  ["archivo-en-memoria","BytesIO","BytesIO permite guardar y cargar un libro en un búfer binario sin archivo intermedio.",70,"python-openpyxl"],
]);
group("analisis-de-datos/openpyxl/errores-y-pruebas",[
  ["definicion","Rutas, errores y verificación","Una automatización fiable valida rutas, trata errores previsibles y comprueba que el libro final cumple lo solicitado.",10,"python-openpyxl"],
  ["rutas","pathlib y os","Path facilita construir rutas, localizar archivos y crear carpetas de salida; os ofrece utilidades equivalentes.",20,"python-openpyxl"],
  ["archivos-invalidos","Archivo inexistente o inválido","FileNotFoundError, InvalidFileException y BadZipFile distinguen problemas de ruta, formato o contenido ZIP.",30,"python-openpyxl"],
  ["errores-de-celdas","IllegalCharacterError y coordenadas inválidas","Ciertos caracteres de control no pueden almacenarse; las coordenadas deben cumplir la sintaxis de Excel.",40,"python-openpyxl"],
  ["verificar-reporte","Verificar valores, estilos y fórmulas","Reabre el archivo con data_only=False y usa assert para comprobar estructura y propiedades.",50,"python-openpyxl"],
]);
group("analisis-de-datos/openpyxl/formatos-avanzados",[
  ["definicion","Formatos avanzados y metadatos","openpyxl permite trabajar con metadatos y ciertos componentes avanzados del formato OOXML, con límites de conservación.",10,"python-openpyxl"],
  ["propiedades-documento","Propiedades del documento","wb.properties contiene metadatos estándar como título, autor y descripción.",20,"python-openpyxl"],
  ["propiedades-personalizadas","Propiedades personalizadas","custom_doc_props permite registrar propiedades tipadas adicionales en el libro.",30,"python-openpyxl"],
  ["plantillas","Plantillas xltx y xltm","wb.template=True marca un libro como plantilla; la extensión debe corresponder al tipo de archivo.",40,"python-openpyxl"],
  ["macros","Macros existentes","keep_vba=True conserva componentes VBA de un libro existente compatible, pero no los ejecuta ni los edita.",50,"python-openpyxl"],
  ["tablas-dinamicas","Tablas dinámicas existentes","openpyxl puede preservar y modificar algunos atributos de pivots existentes, pero no proporciona una API pública completa para crearlos desde cero.",60,"python-openpyxl"],
  ["referencias-externas","Referencias externas","keep_links controla si se conservan datos almacenados de vínculos externos al cargar.",70,"python-openpyxl"],
  ["ooxml","Inspeccionar OOXML","Un xlsx contiene partes XML empaquetadas en ZIP que describen hojas, estilos y otros objetos.",80,"python-openpyxl"],
]);
group("analisis-de-datos/openpyxl/integraciones",[
  ["definicion","Integración con otras herramientas","openpyxl se complementa con otras bibliotecas para importar datos, analizarlos y escribir reportes Excel.",10,"python-openpyxl"],
  ["csv-a-excel","CSV a Excel","csv.reader o DictReader carga registros de texto que pueden escribirse con append().",20,"python-openpyxl"],
  ["sql-a-excel","SQL a Excel","Una consulta devuelve registros que puedes escribir como filas; sqlite3 sirve para demostrar la integración sin servidor externo.",30,"python-openpyxl"],
  ["dataframe-to-rows","DataFrame a hoja","dataframe_to_rows transforma un DataFrame en filas utilizables por append().",40,"python-openpyxl"],
  ["excel-writer","ExcelWriter y pandas","pandas puede escribir DataFrames con motor openpyxl y luego personalizar la hoja mediante el objeto Workbook.",50,"python-openpyxl"],
  ["leer-con-pandas","Leer Excel con pandas","read_excel importa una hoja como DataFrame para análisis tabular.",60,"python-openpyxl"],
  ["numpy","NumPy y tipos de datos","NumPy realiza cálculos vectorizados; convierte resultados o arrays a valores compatibles con Excel antes de escribir.",70,"python-openpyxl"],
  ["matplotlib","Matplotlib como imagen","Matplotlib produce una imagen que openpyxl puede insertar en una hoja.",80,"python-openpyxl"],
]);
group("analisis-de-datos/openpyxl/automatizacion",[
  ["definicion","Automatización de reportes","Un reporte automatizado combina extracción, reglas de negocio, escritura y formato, con controles antes de entregar.",10,"python-openpyxl"],
  ["actualizar-plantilla","Actualizar una plantilla","Carga una plantilla existente, cambia solo las celdas de entrada y guarda en una ruta nueva.",20,"python-openpyxl"],
  ["consolidar-archivos","Consolidar varios archivos","Recorre libros con una estructura común y añade sus registros a un nuevo libro.",30,"python-openpyxl"],
  ["reportes-por-grupo","Reportes por región","Separa registros por una categoría para generar entregables por sucursal o cliente.",40,"python-openpyxl"],
  ["conciliar-datos","Conciliar información","Compara registros por identificador y detecta diferencias entre fuentes.",50,"python-openpyxl"],
  ["dashboard","Dashboard sencillo","Combina indicadores, tabla de resumen y gráfico nativo en una hoja de presentación.",60,"python-openpyxl"],
]);
group("analisis-de-datos/pandas/series-y-dataframe",[
  ["definicion","Series y DataFrame","Una Series contiene valores en una dimensión con etiquetas; un DataFrame organiza columnas y filas con índices.",10,"python-pandas-comercio"],
  ["series","Series","Construye una columna de valores con un índice opcional.",20,"python-pandas-comercio"],
  ["dataframe","DataFrame","Construye una tabla desde un diccionario de columnas o una lista de registros.",30,"python-pandas-comercio"],
  ["index","Index","El Index contiene las etiquetas de un eje, no los valores de las filas.",40,"python-pandas-comercio"],
  ["series-frente-a-dataframe","Series frente a DataFrame","Seleccionar una columna con un nombre devuelve Series; con una lista devuelve DataFrame.",50,"python-pandas-comercio"],
]);
group("analisis-de-datos/pandas/inspeccion",[
  ["definicion","Inspección","Antes de transformar datos conviene conocer sus dimensiones, columnas, tipos y distribución.",10,"python-pandas-comercio"],
  ["head-y-tail","head y tail","Devuelven las primeras o últimas n filas sin modificar la tabla.",20,"python-pandas-comercio"],
  ["sample","sample","Selecciona una muestra de filas; random_state permite repetirla.",30,"python-pandas-comercio"],
  ["shape-size-y-len","shape, size y len","shape devuelve filas y columnas; size cuenta celdas; len cuenta filas.",40,"python-pandas-comercio"],
  ["columns-y-dtypes","columns y dtypes","columns enumera nombres y dtypes muestra el tipo de cada columna.",50,"python-pandas-comercio"],
  ["info","info","Imprime el esquema, conteos no nulos y memoria aproximada.",60,"python-pandas-comercio"],
  ["describe","describe","Resume estadísticas de columnas numéricas; include permite incluir otros tipos.",70,"python-pandas-comercio"],
  ["ultimas-filas","Últimas filas","tail(n) devuelve las últimas n filas en el orden actual.",80,"python-pandas-comercio"],
]);
group("analisis-de-datos/pandas/importar-datos",[
  ["definicion","Importar datos","Las funciones read_* crean DataFrames desde archivos, texto o consultas.",10,"python-pandas-comercio"],
  ["read-csv","read_csv","Lee datos delimitados; sep define el separador y encoding la codificación.",20,"python-pandas-comercio"],
  ["opciones-de-read-csv","Opciones de read_csv","usecols, dtype, na_values, parse_dates y sep controlan la importación.",30,"python-pandas-comercio"],
  ["read-excel","read_excel","Lee una hoja por nombre o posición; sheet_name=None devuelve un diccionario de hojas.",40,"python-pandas-comercio"],
  ["read-json","read_json","Lee JSON; orient='records' interpreta una lista de objetos como filas.",50,"python-pandas-comercio"],
  ["read-sql","read_sql","Ejecuta una consulta SQL y devuelve sus filas como DataFrame.",60,"python-pandas-comercio"],
  ["read-parquet","read_parquet","Lee un archivo columnar Parquet que conserva tipos con un motor compatible.",70,"python-pandas-comercio"],
]);
group("analisis-de-datos/pandas/seleccion-de-datos",[
  ["definicion","Selección de datos","Selecciona columnas y filas por etiqueta con loc o por posición con iloc.",10,"python-pandas-comercio"],
  ["columnas","Columnas","Una lista de nombres selecciona varias columnas en el orden indicado.",20,"python-pandas-comercio"],
  ["loc","loc","Selecciona filas y columnas por etiquetas; los extremos de un corte por etiquetas se incluyen.",30,"python-pandas-comercio"],
  ["iloc","iloc","Selecciona por posiciones enteras desde cero; el extremo final del corte se excluye.",40,"python-pandas-comercio"],
  ["at-e-iat","at e iat","at accede a una celda por etiqueta e iat por posición.",50,"python-pandas-comercio"],
]);
group("analisis-de-datos/pandas/filtros",[
  ["definicion","Filtros","Una máscara booleana selecciona filas que cumplen una condición.",10,"python-pandas-comercio"],
  ["comparaciones","Comparaciones","==, !=, >, >=, < y <= comparan valores de una columna.",20,"python-pandas-comercio"],
  ["and-or-y-not","AND, OR y NOT","Combina máscaras con &, | y `~`; cada comparación necesita paréntesis.",30,"python-pandas-comercio"],
  ["negar-una-condicion","Negar una condición","`~` invierte los booleanos de una máscara.",40,"python-pandas-comercio"],
  ["isin","isin","Comprueba si cada valor pertenece a una colección.",50,"python-pandas-comercio"],
  ["between","between","Comprueba si un valor está entre dos límites, incluidos por defecto.",60,"python-pandas-comercio"],
  ["query","query","Filtra con una expresión de texto; @ permite usar una variable de Python.",70,"python-pandas-comercio"],
]);
group("analisis-de-datos/pandas/ordenamiento-y-limites",[
  ["definicion","Ordenamiento y límites","sort_values ordena valores; sort_index ordena etiquetas. head y tail limitan filas.",10,"python-pandas-comercio"],
  ["sort-values","sort_values","Ordena una o más columnas y permite una dirección por columna.",20,"python-pandas-comercio"],
  ["sort-index","sort_index","Ordena según las etiquetas del índice.",30,"python-pandas-comercio"],
  ["nlargest-y-nsmallest","nlargest y nsmallest","Seleccionan los n valores extremos de una columna numérica sin ordenar explícitamente toda la tabla.",40,"python-pandas-comercio"],
  ["head-tail-y-paginacion","head, tail y paginación","Tras ordenar, head(n) selecciona los primeros n; iloc permite saltar filas.",50,"python-pandas-comercio"],
  ["nsmallest","nsmallest","Devuelve las n filas con valores más bajos de una columna.",60,"python-pandas-comercio"],
]);
group("analisis-de-datos/pandas/indices-y-alineacion",[
  ["definicion","Índices y alineación","Pandas identifica filas por etiquetas y alinea operaciones según esas etiquetas.",10,"python-pandas-comercio"],
  ["set-index-y-reset-index","set_index y reset_index","set_index convierte columnas en etiquetas; reset_index recupera un índice normal.",20,"python-pandas-comercio"],
  ["reindex","reindex","Ajusta las etiquetas al conjunto solicitado, insertando faltantes donde no hay datos.",30,"python-pandas-comercio"],
  ["alineacion-automatica","Alineación automática","Las operaciones entre Series emparejan etiquetas, no posiciones.",40,"python-pandas-comercio"],
  ["align","align","Alinea dos objetos explícitamente antes de operar.",50,"python-pandas-comercio"],
  ["multiindex","MultiIndex","Un índice jerárquico contiene varios niveles de etiquetas.",60,"python-pandas-comercio"],
]);
group("analisis-de-datos/pandas/valores-nulos",[
  ["definicion","Valores nulos","Los datos faltantes pueden representarse mediante None, np.nan, pd.NA o NaT según el tipo.",10,"python-pandas-comercio"],
  ["isna-y-notna","isna y notna","Identifican valores ausentes o presentes respectivamente.",20,"python-pandas-comercio"],
  ["conteo-de-faltantes","Conteo de faltantes","isna().sum() cuenta los nulos porque True se suma como uno.",30,"python-pandas-comercio"],
  ["dropna","dropna","Elimina filas o columnas que contienen nulos; subset restringe las columnas examinadas.",40,"python-pandas-comercio"],
  ["fillna","fillna","Reemplaza nulos por un valor, una serie o un diccionario de columnas.",50,"python-pandas-comercio"],
  ["ffill-y-bfill","ffill y bfill","Propagan la observación válida anterior o posterior en el orden actual.",60,"python-pandas-comercio"],
  ["interpolate","interpolate","Estima valores intermedios según un método, lineal por defecto.",70,"python-pandas-comercio"],
  ["none-nan-na-y-nat","None, NaN, NA y NaT","Son marcadores de ausencia para distintos tipos; pd.NA puede propagar incertidumbre.",80,"python-pandas-comercio"],
  ["combine-first","combine_first","Conserva valores existentes y rellena ausencias con otro objeto alineado por etiquetas.",90,"python-pandas-comercio"],
  ["notna","notna","Construye una máscara verdadera para valores presentes.",100,"python-pandas-comercio"],
]);
group("analisis-de-datos/pandas/conversion-de-tipos",[
  ["definicion","Conversión de tipos","Los tipos determinan cómo se comparan, calculan y almacenan los datos.",10,"python-pandas-comercio"],
  ["astype","astype","Convierte a un tipo explícito; puede fallar ante valores incompatibles.",20,"python-pandas-comercio"],
  ["to-numeric","to_numeric","Convierte texto numérico; errors='coerce' convierte valores inválidos en nulos.",30,"python-pandas-comercio"],
  ["to-datetime","to_datetime","Interpreta valores como fechas; format fija el patrón y errors='coerce' marca errores como NaT.",40,"python-pandas-comercio"],
  ["tipos-nullable","Tipos nullable","Int64, boolean y string permiten representar ausencias sin perder su tipo lógico.",50,"python-pandas-comercio"],
  ["convert-dtypes","convert_dtypes","Propone tipos compatibles con ausencias según los valores de cada columna.",60,"python-pandas-comercio"],
]);
group("analisis-de-datos/pandas/texto",[
  ["definicion","Texto","El accesor str aplica operaciones de cadenas elemento por elemento.",10,"python-pandas-comercio"],
  ["strip-lstrip-y-rstrip","strip, lstrip y rstrip","Eliminan caracteres en ambos extremos, izquierda o derecha.",20,"python-pandas-comercio"],
  ["lower-upper-y-casefold","lower, upper y casefold","Normalizan mayúsculas y minúsculas; casefold es útil en comparaciones sin distinción de caja.",30,"python-pandas-comercio"],
  ["len-y-slicing","len y slicing","str.len cuenta caracteres; str[...] extrae posiciones de cada texto.",40,"python-pandas-comercio"],
  ["contains-startswith-y-endswith","contains, startswith y endswith","Prueban patrones o prefijos y sufijos; contains usa regex por defecto.",50,"python-pandas-comercio"],
  ["replace","replace","Sustituye fragmentos de texto; regex decide si el patrón es literal o regular.",60,"python-pandas-comercio"],
  ["split-y-extract","split y extract","split separa por delimitador; extract recupera grupos capturados por una expresión regular.",70,"python-pandas-comercio"],
  ["expresiones-regulares","Expresiones regulares","Los patrones regex permiten capturar partes variables de cadenas.",80,"python-pandas-comercio"],
  ["str-cat","str.cat","Concatena cadenas por fila o reduce una Series a un texto con separador.",90,"python-pandas-comercio"],
  ["str-upper","str.upper","Convierte cada texto a mayúsculas.",100,"python-pandas-comercio"],
  ["str-len","str.len","Cuenta caracteres de cada texto, incluidos espacios.",110,"python-pandas-comercio"],
  ["str-startswith-y-str-endswith","str.startswith y str.endswith","Prueban el prefijo o sufijo literal de cada texto.",120,"python-pandas-comercio"],
]);
group("analisis-de-datos/pandas/duplicados-y-valores-unicos",[
  ["definicion","Duplicados y valores únicos","Identifica valores repetidos según una o varias columnas y decide qué registro conservar.",10,"python-pandas-comercio"],
  ["unique-y-nunique","unique y nunique","unique devuelve valores distintos; nunique cuenta distintos y excluye nulos por defecto.",20,"python-pandas-comercio"],
  ["value-counts","value_counts","Cuenta ocurrencias de cada valor; normalize devuelve proporciones.",30,"python-pandas-comercio"],
  ["duplicated","duplicated","Marca repeticiones por columnas seleccionadas; keep=False marca todos los miembros de cada grupo repetido.",40,"python-pandas-comercio"],
  ["drop-duplicates","drop_duplicates","Elimina filas repetidas según subset y keep.",50,"python-pandas-comercio"],
  ["duplicados-de-clave-compuesta","Duplicados de clave compuesta","Una combinación de campos puede definir la identidad aunque cada campo se repita por separado.",60,"python-pandas-comercio"],
]);
group("analisis-de-datos/pandas/modificar-y-transformar-columnas",[
  ["definicion","Modificar y transformar columnas","Crea, elimina, renombra o actualiza columnas mediante operaciones que conservan la estructura tabular.",10,"python-pandas-comercio"],
  ["crear-columna-y-assign","Crear columna y assign","Una asignación o assign añade una columna calculada; assign devuelve un nuevo DataFrame.",20,"python-pandas-comercio"],
  ["rename-y-set-axis","rename y set_axis","rename cambia etiquetas específicas; set_axis reemplaza todas las de un eje.",30,"python-pandas-comercio"],
  ["drop","drop","Elimina filas por etiquetas o columnas mediante columns.",40,"python-pandas-comercio"],
  ["insert","insert","Inserta una columna en una posición concreta y modifica el objeto.",50,"python-pandas-comercio"],
  ["asignar-con-loc","Asignar con loc","loc permite actualizar filas que cumplen una máscara.",60,"python-pandas-comercio"],
  ["replace","replace","Sustituye valores completos en celdas, a diferencia de str.replace.",70,"python-pandas-comercio"],
  ["map","map","Transforma cada valor de una Series mediante diccionario o función.",80,"python-pandas-comercio"],
  ["apply","apply","Aplica una función a valores de una Series o a filas/columnas de un DataFrame.",90,"python-pandas-comercio"],
  ["pipe","pipe","Encadena una función que recibe un DataFrame o Series.",100,"python-pandas-comercio"],
  ["update","update","Actualiza en el sitio valores existentes con datos no nulos alineados por etiquetas.",110,"python-pandas-comercio"],
]);
group("analisis-de-datos/pandas/condicionales",[
  ["definicion","Condicionales","Las máscaras y funciones condicionales crean valores según reglas de negocio.",10,"python-pandas-comercio"],
  ["np-where","np.where","Selecciona un valor si la condición es verdadera y otro si es falsa.",20,"python-pandas-comercio"],
  ["np-select","np.select","Evalúa varias condiciones en orden y utiliza la primera verdadera.",30,"python-pandas-comercio"],
  ["where-y-mask","where y mask","where conserva valores donde la condición es verdadera; mask los reemplaza donde es verdadera.",40,"python-pandas-comercio"],
  ["mask","mask","Reemplaza valores donde la condición es verdadera.",50,"python-pandas-comercio"],
]);
group("analisis-de-datos/pandas/funciones-numericas",[
  ["definicion","Funciones numéricas","Las operaciones aritméticas y funciones numéricas calculan nuevos valores de forma vectorizada.",10,"python-pandas-comercio"],
  ["aritmetica-y-broadcasting","Aritmética y broadcasting","Opera entre columnas o aplica un escalar a todos los valores.",20,"python-pandas-comercio"],
  ["round-y-abs","round y abs","round ajusta decimales; abs devuelve magnitudes sin signo.",30,"python-pandas-comercio"],
  ["division-segura","División segura","Reemplaza denominadores cero por nulos antes de dividir.",40,"python-pandas-comercio"],
  ["clip","clip","Limita valores a un mínimo o máximo elegido.",50,"python-pandas-comercio"],
]);
group("analisis-de-datos/pandas/agregaciones",[
  ["definicion","Agregaciones","Las agregaciones resumen varios valores en uno o varios resultados estadísticos.",10,"python-pandas-comercio"],
  ["count-y-size","count y size","count cuenta valores no nulos; size cuenta elementos incluidos los nulos.",20,"python-pandas-comercio"],
  ["sum-y-mean","sum y mean","sum suma; mean calcula la media aritmética de los valores presentes.",30,"python-pandas-comercio"],
  ["min-max-y-median","min, max y median","min y max devuelven extremos; median el valor central ordenado.",40,"python-pandas-comercio"],
  ["std-y-var","std y var","Miden dispersión mediante desviación estándar y varianza; ddof=1 es el valor muestral por defecto.",50,"python-pandas-comercio"],
  ["agg","agg","Aplica una o más agregaciones; puede usar un diccionario por columna.",60,"python-pandas-comercio"],
  ["axis-y-skipna","axis y skipna","axis=0 calcula por columna; axis=1 por fila; skipna controla omisión de faltantes.",70,"python-pandas-comercio"],
  ["min-count","min_count","Controla cuántos valores válidos necesita sum para devolver un resultado.",80,"python-pandas-comercio"],
]);
group("analisis-de-datos/pandas/agrupaciones",[
  ["definicion","Agrupaciones","groupby divide filas por claves y permite calcular métricas para cada grupo.",10,"python-pandas-comercio"],
  ["agrupar-por-una-o-varias-columnas","Agrupar por una o varias columnas","Una clave o lista de claves define los grupos de filas.",20,"python-pandas-comercio"],
  ["agg-con-nombres","agg con nombres","Permite asignar nombres claros a métricas de distintas columnas.",30,"python-pandas-comercio"],
  ["size-count-y-nunique-por-grupo","size, count y nunique por grupo","size cuenta filas, count no nulos y nunique valores distintos.",40,"python-pandas-comercio"],
  ["grupos-con-nulos","Grupos con nulos","groupby omite claves nulas por defecto; dropna=False las incluye.",50,"python-pandas-comercio"],
  ["filter-y-having","filter y HAVING","filter conserva las filas de grupos que cumplen una condición; también puedes filtrar una tabla ya agregada.",60,"python-pandas-comercio"],
  ["transform","transform","Calcula un valor por grupo y lo devuelve alineado con cada fila original.",70,"python-pandas-comercio"],
  ["first-last-y-nth","first, last y nth","first y last toman los primeros o últimos valores no nulos por columna; nth selecciona una fila por posición dentro del grupo.",80,"python-pandas-comercio"],
  ["idxmin-e-idxmax","idxmin e idxmax","Devuelven las etiquetas del índice donde ocurre el mínimo o máximo de cada grupo.",90,"python-pandas-comercio"],
  ["groupby-apply","groupby.apply","Ejecuta una función sobre cada grupo cuando agg o transform no expresan fácilmente el cálculo.",100,"python-pandas-comercio"],
  ["filtrar-una-tabla-agregada","Filtrar una tabla agregada","Tras agg puedes seleccionar los grupos que cumplen una condición, como HAVING en SQL.",110,"python-pandas-comercio"],
  ["first-y-last","first y last","Obtienen el primer o último valor no nulo de cada columna dentro del grupo.",120,"python-pandas-comercio"],
]);
group("analisis-de-datos/pandas/merge-y-relaciones",[
  ["definicion","merge y relaciones","merge combina tablas mediante claves compartidas, como un JOIN de SQL.",10,"python-pandas-comercio"],
  ["inner-y-on","inner y on","inner conserva coincidencias; on indica la clave común.",20,"python-pandas-comercio"],
  ["left-y-right","left y right","left conserva filas de la izquierda; right las de la derecha, incluso sin pareja.",30,"python-pandas-comercio"],
  ["outer-y-cross","outer y cross","outer conserva claves de ambos lados; cross genera todas las combinaciones sin clave.",40,"python-pandas-comercio"],
  ["left-on-right-on-y-suffixes","left_on, right_on y suffixes","Permiten unir columnas con nombres diferentes y distinguir columnas de nombre repetido.",50,"python-pandas-comercio"],
  ["validate-y-cardinalidad","validate y cardinalidad","validate comprueba si la relación es 1:1, 1:m o m:1.",60,"python-pandas-comercio"],
  ["indicator-y-anti-join","indicator y anti join","indicator crea una columna con el origen de cada fila; permite localizar claves sin pareja.",70,"python-pandas-comercio"],
  ["claves-nulas-en-merge","Claves nulas en merge","Pandas puede hacer coincidir claves nulas entre sí, a diferencia del JOIN SQL habitual.",80,"python-pandas-comercio"],
  ["union-de-varias-tablas","Unión de varias tablas","Encadena merge conservando las claves necesarias para la siguiente relación.",90,"python-pandas-comercio"],
  ["right-join","RIGHT JOIN","how='right' conserva las filas del DataFrame derecho, tengan pareja o no.",100,"python-pandas-comercio"],
  ["full-outer-join","FULL OUTER JOIN","how='outer' conserva claves de ambos lados y rellena faltantes.",110,"python-pandas-comercio"],
  ["sufijos-y-columnas-homonimas","Sufijos y columnas homónimas","suffixes distingue columnas no clave que tienen el mismo nombre.",120,"python-pandas-comercio"],
]);
group("analisis-de-datos/pandas/join-y-concat",[
  ["definicion","join y concat","join combina principalmente por índice; concat apila objetos por filas o columnas.",10,"python-pandas-comercio"],
  ["join","join","Combina una tabla con otra usando índices por defecto.",20,"python-pandas-comercio"],
  ["concat-por-filas","concat por filas","concat con axis=0 apila tablas y alinea columnas por nombre.",30,"python-pandas-comercio"],
  ["concat-por-columnas","concat por columnas","concat con axis=1 alinea filas por índice y añade columnas.",40,"python-pandas-comercio"],
  ["merge-ordered","merge_ordered","Combina datos ordenados, especialmente series con claves temporales.",50,"python-pandas-comercio"],
  ["merge-asof","merge_asof","Une cada fila con la clave temporal más cercana según una dirección y tolerancia.",60,"python-pandas-comercio"],
]);
group("analisis-de-datos/pandas/reestructuracion-de-tablas",[
  ["definicion","Reestructuración de tablas","Cambiar la forma permite pasar de registros largos a matrices anchas y viceversa.",10,"python-pandas-comercio"],
  ["pivot","pivot","Convierte valores de una columna en encabezados; exige una combinación única de índice y columna.",20,"python-pandas-comercio"],
  ["pivot-table","pivot_table","Construye una tabla dinámica agregando valores repetidos con aggfunc.",30,"python-pandas-comercio"],
  ["crosstab","crosstab","Construye una tabla de frecuencias entre variables.",40,"python-pandas-comercio"],
  ["melt","melt","Convierte columnas de medidas en filas, conservando identificadores.",50,"python-pandas-comercio"],
  ["stack-y-unstack","stack y unstack","Mueven un nivel entre columnas e índice.",60,"python-pandas-comercio"],
  ["explode","explode","Expande cada elemento de una lista en una celda a una fila.",70,"python-pandas-comercio"],
  ["transponer","Transponer","T intercambia filas y columnas.",80,"python-pandas-comercio"],
  ["stack","stack","Mueve un nivel de columnas al índice de filas.",90,"python-pandas-comercio"],
]);
group("analisis-de-datos/pandas/fechas",[
  ["definicion","Fechas","Los valores datetime permiten filtrar, comparar y extraer componentes temporales con dt.",10,"python-pandas-comercio"],
  ["componentes-dt","Componentes dt","year, month, day y dayofweek extraen componentes de cada fecha.",20,"python-pandas-comercio"],
  ["rangos-de-fechas","Rangos de fechas","Filtra mediante límites temporales; un intervalo semiabierto evita errores con horas del último día.",30,"python-pandas-comercio"],
  ["strftime","strftime","Formatea fechas a texto según un patrón.",40,"python-pandas-comercio"],
  ["timedelta-y-diferencias","Timedelta y diferencias","Restar fechas produce duraciones; dt.days extrae días enteros.",50,"python-pandas-comercio"],
  ["dateoffset","DateOffset","Desplaza fechas por unidades de calendario como meses; Timedelta representa duraciones fijas.",60,"python-pandas-comercio"],
  ["diferencia-en-horas","Diferencia en horas","dt.total_seconds convierte una duración a segundos; divide por 3600 para horas.",70,"python-pandas-comercio"],
]);
group("analisis-de-datos/pandas/series-temporales",[
  ["definicion","Series temporales","Un índice temporal permite seleccionar y agregar observaciones por periodos y frecuencias.",10,"python-pandas-comercio"],
  ["datetimeindex-y-date-range","DatetimeIndex y date_range","date_range genera fechas con frecuencia definida; DatetimeIndex etiqueta observaciones temporales.",20,"python-pandas-comercio"],
  ["period-y-periodindex","Period y PeriodIndex","Un periodo representa un intervalo de calendario y no un instante concreto.",30,"python-pandas-comercio"],
  ["resample","resample","Reagrupa un índice temporal según una frecuencia y luego agrega.",40,"python-pandas-comercio"],
  ["asfreq","asfreq","Ajusta una serie a una frecuencia sin agregar; crea faltantes para etiquetas ausentes.",50,"python-pandas-comercio"],
  ["zonas-horarias","Zonas horarias","tz_localize asigna una zona a fechas sin zona; tz_convert cambia una fecha que ya tiene zona.",60,"python-pandas-comercio"],
]);
group("analisis-de-datos/pandas/rankings",[
  ["definicion","Rankings","rank asigna posiciones numéricas a valores con distintas reglas para empates.",10,"python-pandas-comercio"],
  ["rank-min-y-dense","rank min y dense","method='min' conserva puestos con saltos; dense numera niveles sin saltos.",20,"python-pandas-comercio"],
  ["rank-first-y-average","rank first y average","first resuelve empates por orden de aparición; average promedia los puestos empatados.",30,"python-pandas-comercio"],
  ["rank-por-grupo","Rank por grupo","groupby().rank() asigna posiciones independientes dentro de cada grupo.",40,"python-pandas-comercio"],
]);
group("analisis-de-datos/pandas/acumulados-y-secuencias",[
  ["definicion","Acumulados y secuencias","Los acumulados mantienen las filas y calculan resultados hasta cada observación.",10,"python-pandas-comercio"],
  ["cumsum","cumsum","Suma los valores de forma acumulada.",20,"python-pandas-comercio"],
  ["cumcount","cumcount","Numera filas dentro de cada grupo desde cero.",30,"python-pandas-comercio"],
  ["cummin-y-cummax","cummin y cummax","Calculan el menor o mayor valor observado hasta cada posición.",40,"python-pandas-comercio"],
  ["cumprod","cumprod","Multiplica valores acumulativamente.",50,"python-pandas-comercio"],
  ["acumulado-por-grupo","Acumulado por grupo","groupby().cumsum() reinicia el acumulado por clave sin reducir filas.",60,"python-pandas-comercio"],
]);
group("analisis-de-datos/pandas/comparar-observaciones",[
  ["definicion","Comparar observaciones","shift, diff y pct_change permiten comparar una observación con otra según el orden actual.",10,"python-pandas-comercio"],
  ["shift","shift","Desplaza valores; periods=1 recupera el anterior y periods=-1 el siguiente.",20,"python-pandas-comercio"],
  ["diff","diff","Resta el valor anterior al actual por defecto.",30,"python-pandas-comercio"],
  ["pct-change","pct_change","Calcula cambio relativo, no porcentaje ya multiplicado por cien.",40,"python-pandas-comercio"],
  ["comparaciones-por-grupo","Comparaciones por grupo","groupby().shift() recupera la observación anterior de cada entidad.",50,"python-pandas-comercio"],
]);
group("analisis-de-datos/pandas/ventanas-moviles",[
  ["definicion","Ventanas móviles","Las ventanas calculan métricas sobre observaciones cercanas sin colapsar la serie.",10,"python-pandas-comercio"],
  ["rolling","rolling","Calcula estadísticas en una ventana de observaciones o de tiempo.",20,"python-pandas-comercio"],
  ["ventana-por-duracion","Ventana por duración","rolling con duración utiliza el índice temporal para elegir observaciones.",30,"python-pandas-comercio"],
  ["expanding","expanding","Incluye todas las observaciones desde el inicio hasta la fila actual.",40,"python-pandas-comercio"],
  ["ewm","ewm","Aplica pesos decrecientes a observaciones antiguas; alpha define la velocidad de ajuste.",50,"python-pandas-comercio"],
]);
group("analisis-de-datos/pandas/estadistica-descriptiva",[
  ["definicion","Estadística descriptiva","Describe distribución, asociación y dispersión para interpretar métricas.",10,"python-pandas-comercio"],
  ["quantile-y-percentiles","quantile y percentiles","Devuelve el valor situado en una fracción de la distribución ordenada.",20,"python-pandas-comercio"],
  ["corr-y-cov","corr y cov","corr mide asociación normalizada; cov mide variación conjunta en las unidades originales.",30,"python-pandas-comercio"],
  ["iqr-y-outliers","IQR y outliers","El rango intercuartílico es Q3 menos Q1; una regla marca extremos fuera de 1.5 IQR.",40,"python-pandas-comercio"],
]);
group("analisis-de-datos/pandas/categorias-y-discretizacion",[
  ["definicion","Categorías y discretización","Los tipos categóricos representan etiquetas; discretizar convierte números en intervalos.",10,"python-pandas-comercio"],
  ["categorical","Categorical","Representa categorías finitas que pueden tener un orden explícito.",20,"python-pandas-comercio"],
  ["cut","cut","Divide valores según intervalos o límites definidos.",30,"python-pandas-comercio"],
  ["qcut","qcut","Crea intervalos según cuantiles de la distribución.",40,"python-pandas-comercio"],
  ["get-dummies","get_dummies","Crea una columna indicadora para cada categoría.",50,"python-pandas-comercio"],
  ["factorize","factorize","Asigna códigos enteros a valores distintos y devuelve etiquetas.",60,"python-pandas-comercio"],
]);
group("analisis-de-datos/pandas/metricas-de-negocio",[
  ["definicion","Métricas de negocio","Combina filtros, agregaciones y relaciones para convertir preguntas de negocio en resultados verificables.",10,"python-pandas-comercio"],
  ["tasa-y-porcentaje","Tasa y porcentaje","Divide casos que cumplen una condición entre la población correspondiente.",20,"python-pandas-comercio"],
  ["ticket-promedio-y-cliente-unico","Ticket promedio y cliente único","El ticket medio divide ingresos entre pedidos, no entre líneas de producto.",30,"python-pandas-comercio"],
  ["cuotas-por-grupo","Cuotas por grupo","Divide la métrica de cada entidad por el total del grupo correspondiente.",40,"python-pandas-comercio"],
  ["variacion-entre-meses","Variación entre meses","Agrupa primero por periodo y calcula el cambio respecto al periodo anterior.",50,"python-pandas-comercio"],
]);
group("analisis-de-datos/pandas/visualizacion",[
  ["definicion","Visualización","plot usa un backend gráfico para convertir Series y DataFrames en visualizaciones.",10,"python-pandas-comercio"],
  ["barras","Barras","Un gráfico de barras compara magnitudes de categorías discretas.",20,"python-pandas-comercio"],
  ["lineas","Líneas","Un gráfico de líneas muestra evolución sobre un eje ordenado.",30,"python-pandas-comercio"],
  ["histogramas","Histogramas","Un histograma representa frecuencias por intervalos numéricos.",40,"python-pandas-comercio"],
  ["dispersion","Dispersión","La dispersión compara dos variables numéricas mediante puntos.",50,"python-pandas-comercio"],
  ["caja","Caja","El diagrama de caja resume mediana, cuartiles y posibles valores atípicos.",60,"python-pandas-comercio"],
]);
group("analisis-de-datos/pandas/exportar-datos",[
  ["definicion","Exportar datos","Los métodos to_* guardan resultados en formatos externos o los devuelven como texto.",10,"python-pandas-comercio"],
  ["to-csv","to_csv","Exporta texto delimitado; index=False evita una columna adicional de índice.",20,"python-pandas-comercio"],
  ["to-excel","to_excel","Exporta una hoja; ExcelWriter permite escribir varias hojas en un libro.",30,"python-pandas-comercio"],
  ["to-json","to_json","Serializa datos a JSON con orientaciones distintas; records genera una lista de filas.",40,"python-pandas-comercio"],
  ["to-sql","to_sql","Escribe una tabla mediante una conexión SQL; if_exists controla conflictos.",50,"python-pandas-comercio"],
  ["to-parquet","to_parquet","Guarda datos en formato columnar, habitualmente comprimido.",60,"python-pandas-comercio"],
]);
group("analisis-de-datos/pandas/validacion-de-datos",[
  ["definicion","Validación de datos","Comprueba esquema, unicidad, relaciones y totales antes y después de transformar.",10,"python-pandas-comercio"],
  ["validar-esquema-y-claves","Validar esquema y claves","Comprueba tipos, columnas obligatorias, nulos y unicidad del identificador.",20,"python-pandas-comercio"],
  ["integridad-referencial","Integridad referencial","Comprueba que cada clave foránea pertenece al conjunto de claves de su entidad.",30,"python-pandas-comercio"],
  ["conciliar-totales","Conciliar totales","Agrega datos al nivel correcto antes de comparar dos fuentes.",40,"python-pandas-comercio"],
  ["equals-y-compare","equals y compare","equals comprueba igualdad de objetos; compare muestra diferencias entre objetos con las mismas etiquetas.",50,"python-pandas-comercio"],
  ["assert-frame-equal","assert_frame_equal","Comprueba que dos DataFrames coinciden y lanza AssertionError si difieren.",60,"python-pandas-comercio"],
  ["equals","equals","Comprueba si dos objetos tienen los mismos elementos y forma; los nulos coincidentes cuentan como iguales.",70,"python-pandas-comercio"],
]);
group("analisis-de-datos/pandas/copias-y-asignacion",[
  ["definicion","Copias y asignación","Pandas distingue el objeto original de otros objetos derivados; Copy-on-Write evita cambios indirectos.",10,"python-pandas-comercio"],
  ["copy","copy","Crea una copia explícita del objeto; modificarla no cambia los datos tabulares simples del original.",20,"python-pandas-comercio"],
  ["asignacion-encadenada","Asignación encadenada","Seleccionar una columna o subconjunto y asignar otra vez puede modificar un objeto intermedio en lugar del original.",30,"python-pandas-comercio"],
  ["copy-on-write","Copy-on-Write","Con CoW, un objeto derivado no modifica otro por efectos secundarios cuando se escribe en él.",40,"python-pandas-comercio"],
]);
group("analisis-de-datos/pandas/rendimiento",[
  ["definicion","Rendimiento","Reduce trabajo y memoria mediante operaciones vectorizadas, tipos apropiados y lecturas selectivas.",10,"python-pandas-comercio"],
  ["vectorizacion","Vectorización","Opera sobre columnas completas en lugar de iterar cada fila en Python.",20,"python-pandas-comercio"],
  ["iteracion-e-itertuples","Iteración e itertuples","itertuples permite recorrer filas cuando una operación no puede vectorizarse fácilmente.",30,"python-pandas-comercio"],
  ["memoria-y-tipos-eficientes","Memoria y tipos eficientes","memory_usage(deep=True) estima memoria de columnas; tipos pequeños y category pueden reducirla.",40,"python-pandas-comercio"],
  ["chunksize","chunksize","read_csv puede devolver un iterador de bloques en lugar de cargar todo a la vez.",50,"python-pandas-comercio"],
  ["lectura-selectiva","Lectura selectiva","Lee solo columnas necesarias y define tipos cuando el esquema se conoce.",60,"python-pandas-comercio"],
  ["evitar-concatenacion-repetida","Evitar concatenación repetida","Acumula lotes en una lista y concatena una sola vez.",70,"python-pandas-comercio"],
]);
group("analisis-de-datos/power-query/power-query-y-etl",[
  ["definicion","Power Query y ETL","Power Query obtiene y transforma datos antes de cargarlos. ETL significa extraer, transformar y cargar.",10,false],
  ["power-query-m-y-dax","Power Query, M y DAX","M prepara datos; DAX calcula sobre el modelo de Power BI o Power Pivot.",20,false],
  ["editor-y-vista-previa","Editor y vista previa","El editor muestra las consultas, la vista previa y los pasos aplicados.",30,false],
]);
group("analisis-de-datos/power-query/obtener-datos-y-conectores",[
  ["definicion","Obtener datos y conectores","Un conector obtiene datos de un archivo, servicio o base de datos y devuelve los objetos disponibles.",10,false],
  ["excel","Excel","El conector Excel lee hojas, tablas y rangos con nombre de un libro.",20,false],
  ["csv-y-txt","CSV y TXT","Los archivos delimitados separan campos mediante caracteres como coma, punto y coma o tabulador.",30,false],
  ["sql","SQL","Un conector de base de datos permite navegar tablas y vistas con credenciales autorizadas.",40,false],
  ["json-y-xml","JSON y XML","Los conectores de documentos estructurados conservan listas, registros o tablas que se pueden expandir.",50,false],
  ["web-y-sharepoint","Web y SharePoint","Web consulta recursos HTTP; SharePoint dispone de conectores para listas y archivos.",60,false],
]);
group("analisis-de-datos/power-query/encabezados-y-esquema-inicial",[
  ["definicion","Encabezados y esquema inicial","El esquema indica nombres y tipos de columnas. Antes de transformar, identifica encabezados, filas útiles y formatos.",10,false],
  ["quitar-encabezados-incorrectos","Quitar encabezados incorrectos","La degradación vuelve a colocar los nombres de columnas como primera fila de datos.",20,false],
  ["quitar-filas-de-metadatos","Quitar filas de metadatos","Algunos archivos empiezan con títulos o comentarios antes de los datos reales.",30,false],
]);
group("analisis-de-datos/power-query/lenguaje-m",[
  ["definicion","Lenguaje M","M es un lenguaje de expresiones que devuelve valores; los pasos del editor son expresiones con nombre.",10,false],
  ["let-e-in","let e in","`let` define valores con nombre; `in` selecciona el valor que devuelve la expresión.",20,false],
  ["identificadores-y-comentarios","Identificadores y comentarios","Los nombres con espacios pueden escribirse como `#\"Nombre con espacios\"`; `//` comenta una línea y `/* */` un bloque.",30,false],
  ["operadores","Operadores","M usa `=`, `<>`, `<`, `>`, `<=`, `>=`, `and`, `or`, `not`, operaciones aritméticas y `&` para concatenar.",40,false],
  ["funciones-y-each","Funciones y each","Una función recibe argumentos y devuelve un valor; `each` abrevia una función de un argumento.",50,false],
]);
group("analisis-de-datos/power-query/valores-estructurados-de-m",[
  ["definicion","Valores estructurados de M","M representa colecciones como listas, registros y tablas. Una lista tiene posiciones, un registro campos y una tabla filas y columnas.",10,false],
  ["list","List","Una lista contiene elementos en secuencia y usa llaves; sus posiciones empiezan en cero.",20,false],
  ["record","Record","Un registro agrupa campos por nombre entre corchetes.",30,false],
  ["table","Table","Una tabla contiene filas con columnas nombradas y puede tener tipos definidos.",40,false],
  ["acceso-a-columnas-y-filas","Acceso a columnas y filas","`Tabla[columna]` devuelve una lista y `Tabla{posición}` devuelve un registro de fila.",50,false],
  ["conversion-entre-estructuras","Conversión entre estructuras","`Table.FromRecords`, `Table.FromList` y `Table.ToRecords` permiten cambiar la forma del dato.",60,false],
]);
group("analisis-de-datos/power-query/tipos-de-datos",[
  ["definicion","Tipos de datos","Los tipos determinan qué operaciones y comparaciones se pueden aplicar. Power Query puede inferirlos, pero conviene revisarlos.",10,false],
  ["texto-y-numeros","Texto y números","`text`, `number`, `Int64.Type` y `Currency.Type` representan texto y distintos formatos numéricos.",20,false],
  ["fecha-hora-y-duracion","Fecha, hora y duración","`date`, `time`, `datetime`, `datetimezone` y `duration` representan valores temporales diferentes.",30,false],
  ["logical-y-nullable","Logical y nullable","`logical` representa true/false; un tipo `nullable` permite además null.",40,false],
  ["conversion-explicita","Conversión explícita","Las funciones `Number.From`, `Number.FromText`, `Text.From` y `Date.From` convierten valores individuales.",50,false],
  ["configuracion-regional","Configuración regional","La cultura indica cómo interpretar separadores decimales, fechas y otros formatos regionales.",60,false],
]);
group("analisis-de-datos/power-query/columnas",[
  ["definicion","Columnas","Las transformaciones de columnas cambian qué campos se conservan y cómo se llaman.",10,false],
  ["eliminar-columnas","Eliminar columnas","`Table.RemoveColumns` descarta los campos indicados.",20,false],
  ["renombrar-columnas","Renombrar columnas","`Table.RenameColumns` cambia nombres sin cambiar valores.",30,false],
  ["duplicar-columna","Duplicar columna","`Table.DuplicateColumn` crea una copia para conservar el original.",40,false],
  ["reordenar-columnas","Reordenar columnas","`Table.ReorderColumns` modifica la posición visible de las columnas.",50,false],
  ["columnas-ausentes","Columnas ausentes","Las opciones `MissingField.UseNull` e `Ignore` permiten manejar campos que no existen en una tabla.",60,false],
]);
group("analisis-de-datos/power-query/filtrar-filas",[
  ["definicion","Filtrar filas","`Table.SelectRows` conserva las filas que cumplen una condición.",10,false],
  ["comparaciones-y-rangos","Comparaciones y rangos","Los operadores numéricos y temporales permiten limitar filas a intervalos.",20,false],
  ["and-or-y-not","AND, OR y NOT","`and` exige ambas condiciones, `or` acepta cualquiera y `not` niega una condición.",30,false],
  ["lista-de-valores","Lista de valores","`List.Contains` comprueba si un valor pertenece a una lista.",40,false],
  ["filtros-de-texto","Filtros de texto","`Text.Contains`, `Text.StartsWith` y `Text.EndsWith` buscan patrones sin comodines SQL.",50,false],
]);
group("analisis-de-datos/power-query/conservar-y-quitar-filas",[
  ["definicion","Conservar y quitar filas","Las operaciones posicionales conservan o descartan filas por su posición, no por una condición de negocio.",10,false],
  ["primeras-y-ultimas-filas","Primeras y últimas filas","`Table.FirstN` y `Table.LastN` toman filas desde los extremos.",20,false],
  ["quitar-filas-por-posicion","Quitar filas por posición","`Table.Skip` omite filas iniciales y `Table.RemoveLastN` elimina filas finales.",30,false],
  ["filas-vacias","Filas vacías","Una fila completamente vacía no contiene datos útiles; un null aislado no convierte toda la fila en vacía.",40,false],
]);
group("analisis-de-datos/power-query/ordenamiento-e-indices-de-fila",[
  ["definicion","Ordenamiento e índices de fila","`Table.Sort` ordena una tabla por una o más columnas; un índice numera filas en un orden elegido.",10,false],
  ["varios-criterios","Varios criterios","Los criterios se aplican en el orden indicado; el siguiente resuelve empates del anterior.",20,false],
  ["columna-de-indice","Columna de índice","`Table.AddIndexColumn` añade una secuencia con inicio e incremento configurables.",30,false],
  ["invertir-filas","Invertir filas","`Table.ReverseRows` invierte la secuencia actual.",40,false],
]);
group("analisis-de-datos/power-query/texto",[
  ["definicion","Texto","Las funciones `Text.*` limpian y transforman cadenas, especialmente claves y campos descriptivos.",10,false],
  ["trim-y-clean","Trim y Clean","`Text.Trim` quita caracteres de los extremos y `Text.Clean` elimina caracteres de control.",20,false],
  ["mayusculas-minusculas-y-capitalizacion","Mayúsculas, minúsculas y capitalización","`Text.Upper`, `Text.Lower` y `Text.Proper` cambian la capitalización.",30,false],
  ["reemplazar-texto","Reemplazar texto","`Text.Replace` reemplaza todas las apariciones literales de un fragmento dentro del texto.",40,false],
  ["longitud-y-extraccion","Longitud y extracción","`Text.Length`, `Text.Start`, `Text.End` y `Text.Middle` miden o extraen caracteres.",50,false],
  ["delimitadores","Delimitadores","`Text.BeforeDelimiter`, `Text.AfterDelimiter` y `Text.BetweenDelimiters` extraen segmentos delimitados.",60,false],
  ["concatenacion","Concatenación","`&` une textos; `Text.Combine` une una lista con un separador.",70,false],
]);
group("analisis-de-datos/power-query/dividir-y-combinar-columnas",[
  ["definicion","Dividir y combinar columnas","Dividir separa un campo en varios; combinar reúne varios campos en uno.",10,false],
  ["dividir-por-posiciones","Dividir por posiciones","`Splitter.SplitTextByPositions` divide en posiciones fijas.",20,false],
  ["combinar-columnas","Combinar columnas","`Table.CombineColumns` sustituye las columnas elegidas por una nueva cadena.",30,false],
  ["dividir-en-filas","Dividir en filas","Separar una lista de elementos en filas aumenta la granularidad.",40,false],
]);
group("analisis-de-datos/power-query/null-vacios-y-relleno",[
  ["definicion","NULL, vacíos y relleno","`null` indica ausencia de valor. A diferencia de SQL, M permite comprobarlo mediante `= null` y `<> null`.",10,false],
  ["texto-vacio-y-espacios","Texto vacío y espacios","`\"\"` es una cadena de longitud cero; un texto con espacios no es vacío hasta limpiarlo.",20,false],
  ["reemplazar-null","Reemplazar null","`Table.ReplaceValue` con `Replacer.ReplaceValue` sustituye valores completos.",30,false],
  ["operador-de-coalescencia","Operador de coalescencia","`??` devuelve el valor izquierdo si no es null; si es null, devuelve el derecho.",40,false],
  ["fill-down-y-fill-up","Fill Down y Fill Up","`Table.FillDown` y `Table.FillUp` rellenan null con el valor no nulo anterior o siguiente.",50,false],
]);
group("analisis-de-datos/power-query/errores",[
  ["definicion","Errores","Un error es un fallo al evaluar un valor o paso; no es lo mismo que null. Puede originarse en una conversión, un campo faltante o una conexión.",10,false],
  ["conservar-y-quitar-errores","Conservar y quitar errores","`Table.SelectRowsWithErrors` y `Table.RemoveRowsWithErrors` permiten aislar o descartar filas con error.",20,false],
  ["reemplazar-errores","Reemplazar errores","`Table.ReplaceErrorValues` sustituye los errores de columnas específicas por un valor.",30,false],
  ["try-otherwise","try otherwise","`try ... otherwise` usa un valor alternativo cuando falla una expresión.",40,false],
  ["registro-de-try","Registro de try","`try` sin otherwise devuelve un registro con `HasError` y `Value` o `Error` según el resultado.",50,false],
]);
group("analisis-de-datos/power-query/duplicados-y-unicidad",[
  ["definicion","Duplicados y unicidad","Un duplicado es una repetición según las columnas que definen la identidad de un dato.",10,false],
  ["quitar-duplicados","Quitar duplicados","`Table.Distinct` conserva una fila por combinación de valores de las columnas seleccionadas.",20,false],
  ["detectar-duplicados","Detectar duplicados","Agrupar por clave y contar permite localizar valores repetidos sin borrar información.",30,false],
  ["conservar-el-registro-mas-reciente","Conservar el registro más reciente","Para elegir un duplicado concreto, define un criterio explícito y selecciona una fila dentro de cada grupo.",40,false],
]);
group("analisis-de-datos/power-query/columnas-personalizadas-y-condicionales",[
  ["definicion","Columnas personalizadas y condicionales","`Table.AddColumn` calcula una columna nueva para cada fila sin quitar las existentes.",10,false],
  ["if-then-else","if then else","Una expresión condicional elige un resultado según una condición lógica.",20,false],
  ["condiciones-encadenadas","Condiciones encadenadas","Puedes colocar otro `if` en el `else` para evaluar varias categorías.",30,false],
  ["transformar-o-agregar","Transformar o agregar","`Table.TransformColumns` modifica valores de columnas existentes; `Table.AddColumn` crea otra columna.",40,false],
  ["columna-a-partir-de-ejemplos","Columna a partir de ejemplos","Column From Examples intenta deducir una transformación a partir de salidas que introduces.",50,false],
]);
group("analisis-de-datos/power-query/calculos-numericos",[
  ["definicion","Cálculos numéricos","M ofrece operaciones aritméticas y funciones `Number.*` para calcular, redondear y transformar importes.",10,false],
  ["round-y-modos-de-redondeo","ROUND y modos de redondeo","`Number.Round` redondea a la precisión indicada; permite elegir un modo para los empates.",20,false],
  ["valor-absoluto-techo-y-piso","Valor absoluto, techo y piso","`Number.Abs`, `Number.RoundUp` y `Number.RoundDown` calculan magnitud o redondean hacia arriba o abajo.",30,false],
  ["division-y-porcentajes","División y porcentajes","Un porcentaje se obtiene como parte dividida entre total, multiplicada por 100 si necesitas escala 0–100.",40,false],
]);
group("analisis-de-datos/power-query/fechas-y-tiempos",[
  ["definicion","Fechas y tiempos","Las funciones `Date.*`, `Time.*`, `DateTime.*` y `Duration.*` extraen componentes y calculan periodos.",10,false],
  ["ano-mes-trimestre-y-dia","Año, mes, trimestre y día","`Date.Year`, `Date.Month`, `Date.QuarterOfYear` y `Date.Day` extraen componentes del calendario.",20,false],
  ["inicio-y-fin-de-periodo","Inicio y fin de periodo","`Date.StartOfMonth` y `Date.EndOfMonth` devuelven los límites del mes; existen equivalentes para otras unidades.",30,false],
  ["sumar-dias-y-meses","Sumar días y meses","`Date.AddDays`, `Date.AddMonths` y `Date.AddYears` desplazan fechas por unidades de calendario.",40,false],
  ["diferencia-de-fechas","Diferencia de fechas","Restar fechas del mismo tipo devuelve una duración; `Duration.Days` o `Duration.TotalDays` extraen días.",50,false],
  ["formatear-fechas","Formatear fechas","`Date.ToText` devuelve texto; se puede indicar formato y cultura.",60,false],
  ["fecha-actual-y-zona-horaria","Fecha actual y zona horaria","`DateTime.LocalNow` depende del entorno; `DateTimeZone.FixedUtcNow` devuelve un instante UTC fijo durante la evaluación.",70,false],
  ["calendario","Calendario","Una tabla calendario contiene una fila por fecha, útil para periodos sin ventas y modelos de datos.",80,false],
]);
group("analisis-de-datos/power-query/agregaciones-y-listas",[
  ["definicion","Agregaciones y listas","Las funciones `List.*` resumen los valores de una lista; `Table.RowCount` cuenta filas de una tabla.",10,false],
  ["conteo-de-filas-y-no-nulos","Conteo de filas y no nulos","`Table.RowCount` cuenta filas; `List.Count` cuenta elementos, incluidos null, y `List.NonNullCount` cuenta los no nulos.",20,false],
  ["suma-promedio-minimo-y-maximo","Suma, promedio, mínimo y máximo","`List.Sum`, `List.Average`, `List.Min` y `List.Max` resumen números.",30,false],
  ["valores-distintos","Valores distintos","`List.Distinct` conserva valores diferentes; se puede combinar con conteo y quitar null.",40,false],
  ["concatenacion-agregada","Concatenación agregada","`Text.Combine` une una lista de textos y omite null.",50,false],
  ["estadistica-descriptiva","Estadística descriptiva","`List.Median`, `List.StandardDeviation` y `List.Percentile` resumen distribución además de promedio.",60,false],
]);
group("analisis-de-datos/power-query/agrupar-filas-group-by",[
  ["definicion","Agrupar filas (Group By)","`Table.Group` crea un grupo por combinación de claves y devuelve agregaciones o tablas de cada grupo.",10,false],
  ["varias-agregaciones","Varias agregaciones","Un grupo puede devolver varias métricas mediante una lista de definiciones.",20,false],
  ["varias-claves","Varias claves","Agrupar por varias columnas crea un grupo por cada combinación, no por cada columna de manera independiente.",30,false],
  ["filtros-antes-y-despues","Filtros antes y después","Filtrar antes de agrupar cambia las filas que entran; filtrar después cambia qué grupos aparecen.",40,false],
  ["all-rows","All Rows","La opción Todas las filas guarda la tabla de registros de cada grupo dentro de una columna.",50,false],
]);
group("analisis-de-datos/power-query/merge-queries",[
  ["definicion","Merge Queries","Merge combina tablas mediante claves y un tipo de unión. `Table.NestedJoin` devuelve una columna de tablas con las coincidencias.",10,false],
  ["expandir-coincidencias","Expandir coincidencias","`Table.ExpandTableColumn` extrae columnas de las tablas anidadas que devuelve Merge.",20,false],
  ["inner-join","Inner Join","`JoinKind.Inner` conserva solamente las coincidencias entre ambas tablas.",30,false],
  ["left-outer-y-right-outer","Left Outer y Right Outer","Left Outer conserva todas las filas izquierdas y Right Outer las derechas, con coincidencias cuando existan.",40,false],
  ["full-outer","Full Outer","Full Outer conserva las coincidencias y las filas sin pareja de ambos lados.",50,false],
  ["left-anti-y-right-anti","Left Anti y Right Anti","Una unión anti devuelve filas de un lado que no tienen coincidencia en el otro.",60,false],
  ["claves-multiples","Claves múltiples","Merge permite seleccionar varias columnas como clave compuesta; su orden debe corresponder entre las tablas.",70,false],
  ["cardinalidad-y-duplicacion","Cardinalidad y duplicación","La cardinalidad indica si una clave tiene una o varias coincidencias. Expandir una relación uno a varios repite valores del lado uno.",80,false],
  ["fuzzy-merge","Fuzzy Merge","La unión aproximada busca similitud textual cuando no existe una coincidencia exacta.",90,false],
]);
group("analisis-de-datos/power-query/append-queries",[
  ["definicion","Append Queries","Append combina filas de varias tablas alineando columnas por nombre. En M se usa `Table.Combine`.",10,false],
  ["esquemas-distintos","Esquemas distintos","Si una columna falta en una tabla anexada, el resultado la incluye con null en esas filas.",20,false],
  ["anexar-varias-tablas","Anexar varias tablas","`Table.Combine` acepta una lista de tablas, no solo dos.",30,false],
]);
group("analisis-de-datos/power-query/pivot-y-unpivot",[
  ["definicion","Pivot y Unpivot","Pivot convierte valores de una columna en encabezados; Unpivot convierte encabezados en valores de filas.",10,false],
  ["unpivot-de-otras-columnas","Unpivot de otras columnas","`Table.UnpivotOtherColumns` mantiene las claves indicadas y transforma las demás columnas en atributo y valor.",20,false],
  ["pivot-con-agregacion","Pivot con agregación","`Table.Pivot` crea columnas a partir de atributos; una función de agregación resuelve varias filas para la misma celda.",30,false],
  ["transpose","Transpose","`Table.Transpose` intercambia filas por columnas sin usar una clave de negocio.",40,false],
]);
group("analisis-de-datos/power-query/listas-registros-y-datos-anidados",[
  ["definicion","Listas, registros y datos anidados","Una columna puede contener listas, registros o tablas; la expansión convierte su contenido en filas o columnas.",10,false],
  ["expandir-record","Expandir Record","`Table.ExpandRecordColumn` extrae campos de registros en columnas.",20,false],
  ["expandir-list","Expandir List","`Table.ExpandListColumn` produce una fila por elemento de cada lista.",30,false],
  ["expandir-table","Expandir Table","`Table.ExpandTableColumn` añade campos de cada tabla anidada a la salida.",40,false],
  ["transformar-listas","Transformar listas","`List.Transform` aplica una función a cada elemento y `List.Select` conserva los que cumplen una condición.",50,false],
]);
group("analisis-de-datos/power-query/perfil-y-validacion-de-datos",[
  ["definicion","Perfil y validación de datos","El perfilado describe la calidad y distribución de los datos; la validación comprueba reglas de negocio explícitas.",10,false],
  ["calidad-de-columna","Calidad de columna","Column Quality muestra proporciones de valores válidos, errores y vacíos.",20,false],
  ["distribucion-de-columna","Distribución de columna","Column Distribution muestra frecuencias, valores distintos y valores que aparecen una sola vez.",30,false],
  ["perfil-de-columna-y-alcance","Perfil de columna y alcance","Column Profile muestra estadísticas más detalladas; normalmente el perfilado inicia sobre las primeras 1000 filas.",40,false],
  ["reglas-de-calidad","Reglas de calidad","Las reglas de calidad se pueden expresar como filtros, conteos o indicadores para comprobar claves, rangos y faltantes.",50,false],
  ["conciliacion-antes-y-despues","Conciliación antes y después","Compara conteos y totales antes y después de una transformación para detectar pérdida o multiplicación accidental.",60,false],
]);
group("analisis-de-datos/power-query/pasos-aplicados-y-editor-avanzado",[
  ["definicion","Pasos aplicados y Editor avanzado","Cada paso del editor representa una expresión M. Los pasos suelen formar una cadena de transformaciones sobre el resultado anterior.",10,false],
  ["editar-y-eliminar-pasos","Editar y eliminar pasos","Puedes editar pasos con engranaje, barra de fórmulas o Editor avanzado; eliminarlos puede romper dependencias.",20,false],
  ["reordenar-y-dependencia","Reordenar y dependencia","Mover transformaciones altera los datos disponibles y puede cambiar resultados o producir errores.",30,false],
  ["barra-de-formulas-y-editor-avanzado","Barra de fórmulas y Editor avanzado","La barra de fórmulas muestra la expresión del paso; el Editor avanzado muestra la consulta M completa.",40,false],
]);
group("analisis-de-datos/power-query/organizar-y-reutilizar-consultas",[
  ["definicion","Organizar y reutilizar consultas","Las consultas se pueden dividir por etapas, nombrar y reutilizar para separar extracción, limpieza y salida.",10,false],
  ["duplicate-y-reference","Duplicate y Reference","Duplicate copia los pasos de una consulta; Reference crea otra consulta que usa su salida.",20,false],
  ["grupos-y-dependencias","Grupos y dependencias","Los grupos de consultas ordenan el proyecto y la vista de dependencias muestra qué consultas usan otras.",30,false],
]);
group("analisis-de-datos/power-query/parametros",[
  ["definicion","Parámetros","Un parámetro es un valor configurable que otras consultas pueden usar para cambiar filtros, rutas u opciones sin editar toda la lógica.",10,false],
  ["administrar-parametros","Administrar parámetros","El editor permite crear parámetros con nombre, tipo, valor actual y valores sugeridos.",20,false],
  ["parametros-de-fecha-y-ruta","Parámetros de fecha y ruta","Un parámetro puede representar una fecha límite o una ruta de origen.",30,false],
]);
group("analisis-de-datos/power-query/funciones-personalizadas",[
  ["definicion","Funciones personalizadas","Una función personalizada encapsula lógica reutilizable. Puede recibir un valor o tabla y devolver otro valor o tabla.",10,false],
  ["invocar-una-funcion-por-fila","Invocar una función por fila","Una función guardada como consulta se puede invocar en una columna personalizada para procesar cada fila.",20,false],
  ["funciones-que-reciben-tablas","Funciones que reciben tablas","Una función puede aplicar un conjunto de transformaciones a tablas con un esquema común.",30,false],
  ["argumentos-opcionales","Argumentos opcionales","Un parámetro declarado `optional` puede omitirse; si falta, su valor es null.",40,false],
]);
group("analisis-de-datos/power-query/combinar-archivos-de-una-carpeta",[
  ["definicion","Combinar archivos de una carpeta","El conector de carpeta devuelve metadatos y contenido binario de archivos; Combine Files aplica una transformación común y anexa las salidas.",10,false],
  ["filtrar-archivos-antes-de-combinar","Filtrar archivos antes de combinar","Se pueden filtrar extensión, nombre, ruta y atributos antes de leer el contenido.",20,false],
  ["archivo-de-ejemplo-y-funcion","Archivo de ejemplo y función","El asistente genera consultas auxiliares y una función para transformar cada binario según el archivo de ejemplo.",30,false],
  ["trazabilidad-y-archivos-nuevos","Trazabilidad y archivos nuevos","Guardar el nombre o periodo del archivo permite rastrear errores y distinguir lotes. La actualización vuelve a leer la carpeta.",40,false],
]);
group("analisis-de-datos/power-query/apis-rest-y-web-contents",[
  ["definicion","APIs REST y Web.Contents","Una API expone datos a través de una interfaz, a menudo HTTP y JSON. `Web.Contents` obtiene el contenido binario de una petición.",10,false],
  ["ruta-relativa-y-parametros-http","Ruta relativa y parámetros HTTP","Las opciones `RelativePath` y `Query` de Web.Contents separan la URL base de la ruta y los parámetros.",20,false],
  ["autenticacion-y-credenciales","Autenticación y credenciales","Los conectores gestionan credenciales como anónimo, básico, cuenta organizativa o clave de API según el servicio.",30,false],
  ["paginacion","Paginación","Una API paginada devuelve los datos por lotes. Debes solicitar páginas hasta alcanzar una condición de fin.",40,false],
  ["errores-http-y-respuestas-inesperadas","Errores HTTP y respuestas inesperadas","Las APIs pueden devolver códigos de error, límites de tasa o un esquema diferente. Registra el problema sin convertirlo silenciosamente en cero filas.",50,false],
]);
group("analisis-de-datos/power-query/carga-actualizacion-y-credenciales",[
  ["definicion","Carga, actualización y credenciales","La carga entrega el resultado al destino; la actualización vuelve a evaluar la consulta con el origen disponible.",10,false],
  ["carga-de-consultas-auxiliares","Carga de consultas auxiliares","Una consulta intermedia puede participar en otras sin aparecer como tabla final del modelo.",20,false],
  ["actualizar-vista-previa-o-destino","Actualizar vista previa o destino","Actualizar vista previa consulta datos para el editor; actualizar el destino vuelve a procesar las consultas que lo alimentan.",30,false],
  ["configuracion-del-origen","Configuración del origen","La configuración de origen administra rutas, autenticación y permisos guardados.",40,false],
  ["gateway-y-actualizacion-programada","Gateway y actualización programada","En Power BI Service un gateway puede conectar un modelo con orígenes que el servicio no alcanza directamente; la actualización programada ejecuta refrescos periódicos.",50,false],
]);
group("analisis-de-datos/power-query/cambios-de-esquema-y-mantenimiento",[
  ["definicion","Cambios de esquema y mantenimiento","Un cambio de esquema ocurre cuando un origen añade, elimina, renombra o cambia el tipo de una columna. Puede romper pasos posteriores.",10,false],
  ["campos-obligatorios-y-opcionales","Campos obligatorios y opcionales","`Table.HasColumns` comprueba requisitos y `MissingField.UseNull` permite construir columnas opcionales ausentes.",20,false],
  ["cambios-de-tipos-y-archivos-inconsistentes","Cambios de tipos y archivos inconsistentes","Dos archivos con las mismas columnas pueden tener formatos incompatibles. Controla conversiones por lote y conserva evidencia de errores.",30,false],
]);
group("analisis-de-datos/power-query/modelo-de-datos-y-granularidad",[
  ["definicion","Modelo de datos y granularidad","La granularidad describe qué representa una fila. En un modelo analítico, una tabla de hechos registra eventos y una dimensión describe entidades.",10,false],
  ["claves-y-dimensiones","Claves y dimensiones","Una dimensión debe tener una clave apropiada para relacionarse con una tabla de hechos. Las claves pueden ser naturales o sustitutas.",20,false],
  ["relaciones-del-modelo-frente-a-merge","Relaciones del modelo frente a Merge","Merge materializa campos en una consulta; una relación del modelo conecta tablas cargadas para el análisis.",30,false],
]);
group("analisis-de-datos/power-query/query-folding-y-rendimiento",[
  ["definicion","Query Folding y rendimiento","Query Folding permite que el motor delegue transformaciones al origen cuando el conector y la operación lo admiten.",10,false],
  ["plegado-completo-parcial-y-sin-plegado","Plegado completo, parcial y sin plegado","Un flujo puede delegar todas, algunas o ninguna de las transformaciones posteriores al origen.",20,false],
  ["reducir-datos-temprano","Reducir datos temprano","Filtrar filas y seleccionar columnas pronto puede reducir memoria, transferencia y trabajo posterior.",30,false],
  ["table-buffer","Table.Buffer","`Table.Buffer` materializa superficialmente una tabla en memoria; puede impedir plegado posterior y no siempre mejora velocidad.",40,false],
  ["consulta-nativa","Consulta nativa","Algunos conectores permiten enviar SQL escrito manualmente mediante opciones de origen o Value.NativeQuery.",50,false],
]);
group("analisis-de-datos/power-query/privacidad-y-data-privacy-firewall",[
  ["definicion","Privacidad y Data Privacy Firewall","Los niveles de privacidad controlan cómo Power Query puede combinar datos de orígenes distintos y evitar transferencias no deseadas.",10,false],
  ["public-organizational-y-private","Public, Organizational y Private","Público admite datos de libre difusión; Organizacional corresponde al ámbito de confianza de la organización; Privado protege información sensible frente a transferencias a otros orígenes.",20,false],
  ["formula-firewall","Formula.Firewall","Un error de firewall puede aparecer cuando las particiones de evaluación combinan referencias y accesos a orígenes de manera incompatible con las reglas de privacidad.",30,false],
]);
group("analisis-de-datos/power-query/diagnostico-de-consultas",[
  ["definicion","Diagnóstico de consultas","Query Diagnostics registra operaciones de evaluación para ayudar a identificar consultas costosas o inesperadas en Power BI Desktop.",10,false],
  ["duracion-y-consultas-al-origen","Duración y consultas al origen","Los registros detallados permiten inspeccionar operaciones, duración y, cuando se informa, peticiones al origen.",20,false],
]);
group("analisis-de-datos/power-query/power-query-online-y-dataflows",[
  ["definicion","Power Query Online y Dataflows","Power Query Online ofrece preparación de datos en servicios web de Microsoft. Un dataflow guarda una definición de transformación reutilizable en el servicio.",10,false],
  ["destinos-y-reutilizacion","Destinos y reutilización","Un dataflow permite preparar tablas para consumo posterior, con destinos y conectores específicos de cada generación.",20,false],
]);
group("analisis-de-datos/power-query/m-avanzado",[
  ["definicion","M avanzado","M admite funciones como valores, evaluación por dependencias y construcción programática de listas y tablas.",10,false],
  ["funciones-de-orden-superior","Funciones de orden superior","Una función de orden superior recibe o devuelve otra función, como List.Transform.",20,false],
  ["list-accumulate","List.Accumulate","Acumula un estado inicial mientras recorre una lista. La función recibe el estado anterior y el elemento actual.",30,false],
  ["list-generate","List.Generate","Genera elementos mientras se cumpla una condición, a partir de un estado inicial y una regla de avance.",40,false],
  ["recursividad","Recursividad","Una función recursiva se llama a sí misma; `@` permite referenciarse desde su definición.",50,false],
]);
group("analisis-de-datos/powerbi/power-bi-y-flujo-de-trabajo",[
  ["definicion","Power BI y flujo de trabajo","Power BI transforma datos de distintos orígenes en informes interactivos. Desktop sirve para desarrollar modelos e informes; Service permite distribuirlos y gestionarlos.",10,false],
  ["vistas-de-desktop","Vistas de Desktop","Las vistas Informe, Tabla y Modelo permiten diseñar visuales, inspeccionar datos y configurar relaciones respectivamente.",20,false],
  ["pbix-y-modelo-semantico","PBIX y modelo semántico","PBIX es el archivo habitual de Desktop. El modelo semántico contiene tablas, relaciones, medidas y metadatos que pueden reutilizar los informes.",30,false],
  ["import-directquery-y-direct-lake","Import, DirectQuery y Direct Lake","Import copia datos al modelo; DirectQuery consulta un origen compatible al interactuar; Direct Lake usa tablas Delta de OneLake con los requisitos de Fabric.",40,false],
  ["conexion-a-modelo-compartido","Conexión a modelo compartido","Un informe puede reutilizar un modelo semántico publicado en lugar de importar de nuevo sus tablas.",50,false],
]);
group("analisis-de-datos/powerbi/conexiones-y-carga",[
  ["definicion","Conexiones y carga","Obtener datos abre conectores; Transformar datos permite preparar los datos antes de cargarlos.",10,false],
  ["excel-y-csv","Excel y CSV","Excel permite seleccionar hojas o tablas; CSV requiere interpretar delimitador, codificación y encabezados.",20,false],
  ["bases-de-datos","Bases de datos","Los conectores SQL Server, PostgreSQL y MySQL solicitan servidor, base y autenticación. El soporte de modos depende del conector.",30,false],
  ["carpetas-y-combinar-archivos","Carpetas y combinar archivos","El conector Folder reúne archivos con estructura compatible y aplica una transformación común.",40,false],
  ["web-json-y-api","Web, JSON y API","El conector Web obtiene recursos HTTP; Power Query puede convertir listas y registros JSON en tablas.",50,false],
  ["credenciales-y-privacidad","Credenciales y privacidad","La configuración del origen gestiona autenticación y niveles de privacidad que controlan combinación de datos.",60,false],
]);
group("analisis-de-datos/powerbi/editor-de-power-query",[
  ["definicion","Editor de Power Query","Power Query registra transformaciones como pasos de una consulta M que se repiten al actualizar.",10,false],
  ["tipos-y-configuracion-regional","Tipos y configuración regional","Los tipos controlan cómo se interpretan y calculan los datos; la configuración regional define separadores y formatos de entrada.",20,false],
  ["promover-encabezados","Promover encabezados","Convierte la primera fila en nombres de columnas cuando el origen no los reconoce.",30,false],
  ["seleccionar-y-eliminar-columnas","Seleccionar y eliminar columnas","Conserva solo campos necesarios para evitar ruido y reducir tamaño del modelo.",40,false],
  ["filtrar-ordenar-y-conservar-filas","Filtrar, ordenar y conservar filas","Los filtros excluyen registros; ordenar cambia la vista previa y operaciones dependientes de posición.",50,false],
  ["indice-de-filas","Índice de filas","Agrega una numeración a partir de 0 o 1; depende del orden previo de la consulta.",60,false],
]);
group("analisis-de-datos/powerbi/calidad-y-limpieza",[
  ["definicion","Calidad y limpieza","La limpieza corrige datos inconsistentes antes de usarlos en medidas o relaciones. El perfilado permite detectarlos.",10,false],
  ["nulos-y-reemplazo-de-valores","Nulos y reemplazo de valores","Un nulo representa ausencia; reemplazarlo es una decisión de negocio, no equivalente automático a cero.",20,false],
  ["duplicados","Duplicados","Quitar duplicados conserva una fila por combinación de columnas elegidas. La selección de qué fila conservar puede no estar garantizada.",30,false],
  ["errores-de-conversion","Errores de conversión","Una conversión incompatible genera Error; se puede conservar, quitar o reemplazar tras revisar su causa.",40,false],
  ["trim-clean-y-mayusculas","Trim, Clean y mayúsculas","Trim recorta espacios extremos; Clean elimina caracteres de control; cambiar mayúsculas normaliza texto.",50,false],
  ["fill-down-y-fill-up","Fill Down y Fill Up","Rellenar hacia abajo o arriba copia el valor no nulo más cercano en la dirección elegida.",60,false],
]);
group("analisis-de-datos/powerbi/transformar-columnas",[
  ["definicion","Transformar columnas","Power Query puede derivar columnas o cambiar las existentes antes de construir el modelo.",10,false],
  ["dividir-y-combinar-columnas","Dividir y combinar columnas","Dividir usa delimitadores o posiciones; combinar concatena valores con un separador.",20,false],
  ["extraer-texto-y-reemplazar","Extraer texto y reemplazar","Extraer una parte o sustituir fragmentos permite estandarizar campos sin cambiar filas.",30,false],
  ["columna-condicional","Columna condicional","Evalúa reglas en orden para asignar una categoría por fila.",40,false],
  ["columna-personalizada","Columna personalizada","Usa una expresión M para calcular un valor por fila.",50,false],
  ["columna-a-partir-de-ejemplos","Columna a partir de ejemplos","Power Query infiere una transformación a partir de resultados introducidos manualmente.",60,false],
  ["fechas-en-power-query","Fechas en Power Query","Las transformaciones de fecha extraen componentes o calculan duraciones antes de cargar.",70,false],
]);
group("analisis-de-datos/powerbi/agrupar-y-cambiar-forma",[
  ["definicion","Agrupar y cambiar forma","Power Query resume filas o reorganiza columnas. Estas operaciones cambian la granularidad de la consulta.",10,false],
  ["group-by","Group By","Agrupa por claves y calcula agregados como suma, recuento, promedio o todas las filas.",20,false],
  ["unpivot","Unpivot","Convierte encabezados de columnas en valores de una columna de atributos y sus celdas en otra columna.",30,false],
  ["pivot","Pivot","Convierte los valores de una columna en encabezados. Si hay varias filas por celda, requiere una agregación.",40,false],
  ["transpose","Transpose","Intercambia filas y columnas; no equivale a pivotar por una clave.",50,false],
]);
group("analisis-de-datos/powerbi/combinar-consultas",[
  ["definicion","Combinar consultas","Merge une columnas mediante claves; Append apila filas alineando nombres de columnas.",10,false],
  ["merge-y-tipos-de-union","Merge y tipos de unión","Left outer conserva izquierda; inner solo coincidencias; right/full outer y anti-joins cubren otros casos.",20,false],
  ["expandir-tablas-y-registros","Expandir tablas y registros","Merge produce una columna de tablas anidadas que se expande para incorporar campos.",30,false],
  ["append","Append","Combina filas por nombre de columna y rellena con null los campos ausentes.",40,false],
  ["fuzzy-merge","Fuzzy Merge","Busca coincidencias aproximadas entre columnas de texto; usa umbral configurable y revisión humana.",50,false],
]);
group("analisis-de-datos/powerbi/organizacion-y-parametros-de-consultas",[
  ["definicion","Organización y parámetros de consultas","Las consultas pueden reutilizar pasos, aceptar parámetros y preparar tablas auxiliares sin cargarlas.",10,false],
  ["reference-y-duplicate","Reference y Duplicate","Reference parte del resultado de otra consulta; Duplicate copia sus pasos existentes.",20,false],
  ["parametros","Parámetros","Un parámetro es un valor configurable que una consulta puede consumir.",30,false],
  ["habilitar-carga-y-dependencias","Habilitar carga y dependencias","Desactivar carga evita crear una tabla de modelo, pero no impide que otras consultas usen ese resultado.",40,false],
  ["query-folding","Query Folding","Intenta traducir transformaciones al lenguaje del origen, reduciendo trabajo local. Puede ser total, parcial o inexistente.",50,false],
  ["query-diagnostics","Query Diagnostics","Registra actividad y tiempos de evaluación de Power Query para investigar cuellos de botella.",60,false],
]);
group("analisis-de-datos/powerbi/lenguaje-m",[
  ["definicion","Lenguaje M","M expresa los pasos de Power Query mediante valores, funciones y expresiones `let…in`. Se evalúa durante preparación y actualización.",10,false],
  ["let-in-y-pasos","let, in y pasos","`let` nombra expresiones; `in` define el resultado devuelto. Los nombres con espacios se escriben `#\"Nombre\"`.",20,false],
  ["listas-registros-y-tablas","Listas, registros y tablas","M usa listas `{}`, registros `[]` y tablas de filas y columnas.",30,false],
  ["each-y-funciones-personalizadas","each y funciones personalizadas","`each` abrevia una función de un argumento; una función explícita usa `(x) => expresión`.",40,false],
  ["try-otherwise","try otherwise","Captura un error de evaluación y devuelve una alternativa definida.",50,false],
  ["funciones-table-text-number-date","Funciones Table, Text, Number, Date","Las bibliotecas de M agrupan funciones según el tipo de valor.",60,false],
]);
group("analisis-de-datos/powerbi/modelo-dimensional",[
  ["definicion","Modelo dimensional","Un modelo estrella separa dimensiones descriptivas de hechos medibles y los conecta mediante claves.",10,false],
  ["granularidad-y-claves","Granularidad y claves","La granularidad dice qué representa una fila. Una clave identifica una fila o su dimensión relacionada.",20,false],
  ["dimensiones-y-hechos","Dimensiones y hechos","Las dimensiones describen entidades y los hechos registran eventos o mediciones.",30,false],
  ["propiedades-del-modelo","Propiedades del modelo","Ocultar claves, fijar formatos, categorías de datos y resumen predeterminado facilita el autoservicio.",40,false],
  ["jerarquias-y-ordenar-por-columna","Jerarquías y ordenar por columna","Una jerarquía agrupa niveles; Ordenar por columna establece el orden lógico de etiquetas.",50,false],
  ["normalizacion-y-dimensiones-historicas","Normalización y dimensiones históricas","Una dimensión puede guardar solo el valor actual (SCD tipo 1) o versiones históricas (tipo 2) con clave sustituta y vigencia.",60,false],
]);
group("analisis-de-datos/powerbi/relaciones",[
  ["definicion","Relaciones","Las relaciones permiten propagar filtros entre tablas a partir de columnas compatibles. No materializan una tabla unida como Merge.",10,false],
  ["cardinalidad-1-1-y-1","Cardinalidad 1:1 y 1:*","1:* exige unicidad en el lado 1; 1:1 exige unicidad en ambos lados.",20,false],
  ["direccion-de-filtro","Dirección de filtro","Single propaga normalmente desde dimensión a hechos; Both permite ambos sentidos y puede crear ambigüedad.",30,false],
  ["relaciones-activas-e-inactivas","Relaciones activas e inactivas","La activa se usa por defecto; una inactiva puede utilizarse en una medida con USERELATIONSHIP.",40,false],
  ["role-playing-dimensions","Role-playing dimensions","Una dimensión con varios roles puede duplicarse como tablas separadas para filtrar cada rol independientemente.",50,false],
  ["muchos-a-muchos-y-tablas-puente","Muchos a muchos y tablas puente","Una tabla puente representa asociaciones entre entidades cuando una clave puede tener varios vínculos; controla filtros y duplicaciones.",60,false],
]);
group("analisis-de-datos/powerbi/calendario",[
  ["definicion","Calendario","Una tabla de fechas continua y sin duplicados permite agrupar periodos y hacer inteligencia temporal.",10,false],
  ["ano-mes-y-orden-cronologico","Año, mes y orden cronológico","Deriva atributos de la fecha y un orden numérico para etiquetas de mes.",20,false],
  ["marcar-tabla-de-fechas","Marcar tabla de fechas","Identifica la columna de fecha única, continua y sin blancos para inteligencia temporal clásica.",30,false],
  ["calendario-fiscal","Calendario fiscal","El año fiscal puede comenzar en un mes distinto de enero; crea atributos específicos sin alterar la fecha original.",40,false],
]);
group("analisis-de-datos/powerbi/calculos-en-el-modelo",[
  ["definicion","Cálculos en el modelo","DAX permite crear medidas, columnas y tablas calculadas. El tipo de cálculo determina cuándo se evalúa y qué devuelve.",10,false],
  ["medidas-explicitas-e-implicitas","Medidas explícitas e implícitas","Una medida explícita tiene fórmula y nombre; una implícita resume una columna directamente en un visual.",20,false],
  ["columnas-calculadas","Columnas calculadas","Una columna DAX evalúa una expresión por fila y en Import almacena el resultado en el modelo.",30,false],
  ["tablas-calculadas","Tablas calculadas","Una tabla DAX devuelve filas y columnas derivadas del modelo; no se recalcula con cada segmentador.",40,false],
  ["dax-frente-a-power-query","DAX frente a Power Query","M transforma datos antes de cargar; DAX calcula en el modelo y puede aprovechar su contexto y relaciones.",50,false],
  ["sintaxis-y-variables-var-return","Sintaxis y variables VAR / RETURN","Una variable guarda un resultado dentro de una expresión y RETURN indica el valor final.",60,false],
  ["quick-measures","Quick Measures","Las medidas rápidas generan fórmulas DAX a partir de una plantilla y campos seleccionados.",70,false],
]);
group("analisis-de-datos/powerbi/agregaciones-dax",[
  ["definicion","Agregaciones DAX","Las agregaciones condensan un conjunto de filas en un valor que responde al contexto de filtro.",10,false],
  ["sum-y-average","SUM y AVERAGE","SUM suma valores de una columna; AVERAGE calcula su media excluyendo blancos.",20,false],
  ["min-y-max","MIN y MAX","Devuelven el extremo inferior o superior de una columna en el contexto actual.",30,false],
  ["count-counta-y-countrows","COUNT, COUNTA y COUNTROWS","COUNT cuenta valores no blancos de tipos admitidos; COUNTA cuenta valores no blancos incluyendo booleanos; COUNTROWS cuenta filas de una tabla.",40,false],
  ["distinctcount-y-distinctcountnoblank","DISTINCTCOUNT y DISTINCTCOUNTNOBLANK","DISTINCTCOUNT cuenta valores diferentes incluyendo BLANK; DISTINCTCOUNTNOBLANK excluye el blanco.",50,false],
  ["distinct-y-values","DISTINCT y VALUES","Ambas devuelven valores únicos de una columna; VALUES puede añadir el miembro en blanco por integridad referencial en relaciones.",60,false],
  ["median-desviacion-y-percentiles","MEDIAN, desviación y percentiles","MEDIAN devuelve el valor central; STDEV.P mide dispersión poblacional; PERCENTILE.INC calcula un percentil interpolado inclusivo.",70,false],
]);
group("analisis-de-datos/powerbi/contexto-de-evaluacion",[
  ["definicion","Contexto de evaluación","El contexto de fila identifica una fila actual; el de filtro restringe las filas visibles para el cálculo.",10,false],
  ["row-context","Row context","Una columna calculada o un iterador dispone de los valores de la fila que evalúa.",20,false],
  ["filter-context","Filter context","Filtros de visual, segmentadores, relaciones y fórmulas delimitan las filas para una medida.",30,false],
  ["context-transition","Context transition","CALCULATE sin filtros convierte el contexto de fila activo en contexto de filtro; una llamada a una medida dentro de un contexto de fila realiza transición automáticamente.",40,false],
  ["totales-y-contexto","Totales y contexto","El total de una medida se recalcula con el contexto del total; no siempre suma los valores visibles.",50,false],
]);
group("analisis-de-datos/powerbi/operadores-condiciones-y-blancos",[
  ["definicion","Operadores, condiciones y blancos","DAX incluye comparaciones, lógica y funciones condicionales para calcular o clasificar resultados.",10,false],
  ["and-or-not-e-in","AND, OR, NOT e IN","`&&` combina condiciones, `OR` o el operador de disyunción de dos barras verticales permiten alternativas, `NOT` niega y `IN` compara contra un conjunto.",20,false],
  ["if-y-switch","IF y SWITCH","IF elige dos ramas; SWITCH compara valores o condiciones ordenadas mediante SWITCH(TRUE(),…).",30,false],
  ["blank-isblank-y-coalesce","BLANK, ISBLANK y COALESCE","BLANK representa ausencia en DAX; ISBLANK la detecta; COALESCE toma el primer valor no blanco.",40,false],
  ["divide","DIVIDE","Divide y devuelve BLANK o una alternativa constante si el denominador es cero o blanco.",50,false],
  ["round-abs-y-formato","ROUND, ABS y formato","ROUND cambia el valor numérico; ABS devuelve magnitud sin signo; el formato visual modifica presentación sin redondear el cálculo subyacente.",60,false],
  ["funciones-de-texto-y-conversion","Funciones de texto y conversión","DAX incluye LEFT, RIGHT, MID, LEN, TRIM, UPPER, LOWER, SUBSTITUTE, VALUE y FORMAT para manipular texto y convertir valores.",70,false],
]);
group("analisis-de-datos/powerbi/iteradores-dax",[
  ["definicion","Iteradores DAX","Las funciones terminadas en X evalúan una expresión por cada fila de una tabla y agregan los resultados.",10,false],
  ["sumx","SUMX","Evalúa una expresión numérica por fila y suma resultados.",20,false],
  ["averagex","AVERAGEX","Promedia los valores de una expresión evaluada por fila.",30,false],
  ["minx-maxx-y-countx","MINX, MAXX y COUNTX","Calculan extremos o recuento de valores evaluados en una expresión de fila.",40,false],
]);
group("analisis-de-datos/powerbi/calculate-y-filtros",[
  ["definicion","CALCULATE y filtros","CALCULATE evalúa una expresión en un contexto de filtro modificado. CALCULATETABLE hace lo mismo para una expresión que devuelve una tabla.",10,false],
  ["calculate-con-varias-condiciones","CALCULATE con varias condiciones","Los argumentos de filtro se combinan para restringir el cálculo; un filtro sobre la misma columna puede reemplazar el previo.",20,false],
  ["calculatetable","CALCULATETABLE","Modifica contexto al devolver una tabla, no una cifra.",30,false],
  ["filter","FILTER","Devuelve filas de una tabla que cumplen una expresión evaluada fila a fila.",40,false],
  ["keepfilters","KEEPFILTERS","Hace que un filtro de CALCULATE se intersecte con el filtro existente en lugar de sustituirlo sobre la misma columna.",50,false],
]);
group("analisis-de-datos/powerbi/modificar-el-contexto-de-filtro",[
  ["definicion","Modificar el contexto de filtro","Las funciones de contexto permiten quitar o preservar filtros para obtener totales, porcentajes y comparaciones.",10,false],
  ["removefilters-y-all","REMOVEFILTERS y ALL","REMOVEFILTERS quita filtros; ALL también puede devolver una tabla de valores o filas para otras funciones.",20,false],
  ["allexcept","ALLEXCEPT","Quita filtros de una tabla excepto los aplicados a columnas especificadas.",30,false],
  ["allselected","ALLSELECTED","Recupera el contexto de selección externa y permite calcular totales visuales preservando filtros externos relevantes.",40,false],
  ["selectedvalue-y-hasonevalue","SELECTEDVALUE y HASONEVALUE","SELECTEDVALUE devuelve el valor único visible o una alternativa; HASONEVALUE comprueba si hay exactamente uno.",50,false],
  ["isfiltered-e-isinscope","ISFILTERED e ISINSCOPE","ISFILTERED detecta filtro directo; ISINSCOPE detecta si una columna es un nivel de agrupación activo en una jerarquía visual.",60,false],
]);
group("analisis-de-datos/powerbi/funciones-de-relaciones-dax",[
  ["definicion","Funciones de relaciones DAX","DAX puede recuperar atributos de dimensiones o modificar relaciones para un cálculo sin cambiar permanentemente el modelo.",10,false],
  ["related-y-relatedtable","RELATED y RELATEDTABLE","RELATED recupera un valor del lado uno en contexto de fila; RELATEDTABLE devuelve las filas relacionadas de otra tabla.",20,false],
  ["userelationship","USERELATIONSHIP","Activa una relación existente para el cálculo actual, normalmente una relación inactiva.",30,false],
  ["crossfilter","CROSSFILTER","Cambia temporalmente la dirección de filtro de una relación existente para una medida.",40,false],
  ["lookupvalue","LOOKUPVALUE","Busca un resultado por coincidencia de una o varias condiciones, sin requerir necesariamente una relación física.",50,false],
  ["treatas","TREATAS","Aplica valores de una expresión de tabla como filtros a columnas de otra tabla, incluso sin relación física.",60,false],
]);
group("analisis-de-datos/powerbi/tablas-virtuales-y-consultas-dax",[
  ["definicion","Tablas virtuales y consultas DAX","Una expresión tabular puede ser entrada de otra función o una tabla calculada. DAX Query View permite ejecutar consultas con EVALUATE.",10,false],
  ["summarize-y-summarizecolumns","SUMMARIZE y SUMMARIZECOLUMNS","Agrupan filas por columnas; SUMMARIZECOLUMNS se usa a menudo para consultas y resúmenes con medidas.",20,false],
  ["addcolumns-y-selectcolumns","ADDCOLUMNS y SELECTCOLUMNS","ADDCOLUMNS añade expresiones a una tabla; SELECTCOLUMNS proyecta y renombra campos partiendo de sus filas.",30,false],
  ["topn","TOPN","Devuelve las primeras N filas por criterios de orden; puede incluir más de N si hay empate en el límite.",40,false],
  ["generateseries-y-parametros-numericos","GENERATESERIES y parámetros numéricos","GENERATESERIES genera una tabla de números; un parámetro de hipótesis permite seleccionar valores en un segmentador.",50,false],
  ["contains","CONTAINS","Comprueba si una tabla contiene una fila con determinadas combinaciones de columna y valor.",60,false],
  ["union-intersect-y-except","UNION, INTERSECT y EXCEPT","Combinan tablas, obtienen coincidencias o restan filas entre tablas con columnas compatibles. UNION conserva duplicados.",70,false],
]);
group("analisis-de-datos/powerbi/rankings-y-comparaciones",[
  ["definicion","Rankings y comparaciones","Un ranking asigna posiciones según una métrica dentro de un conjunto de entidades.",10,false],
  ["rankx-y-empates","RANKX y empates","RANKX evalúa una expresión para cada fila de una tabla y asigna posición. DENSE no deja huecos; SKIP deja huecos al empatar.",20,false],
  ["top-n-visual-vs-ranking","Top N visual vs ranking","El filtro Top N limita categorías visibles por una medida; un ranking es un cálculo que se puede mostrar o usar en otras métricas.",30,false],
]);
group("analisis-de-datos/powerbi/inteligencia-temporal",[
  ["definicion","Inteligencia temporal","DAX puede recalcular medidas para periodos anteriores, acumulados o ventanas temporales usando el calendario común.",10,false],
  ["year-month-today-y-datediff","YEAR, MONTH, TODAY y DATEDIFF","Extraen componentes de fecha, devuelven la fecha actual o cuentan límites de un intervalo entre fechas.",20,false],
  ["dateadd-y-sameperiodlastyear","DATEADD y SAMEPERIODLASTYEAR","Desplazan el conjunto de fechas actual por un intervalo o un año para recalcular una medida.",30,false],
  ["totalytd-datesytd-qtd-y-mtd","TOTALYTD, DATESYTD, QTD y MTD","Calculan acumulados desde el inicio del año, trimestre o mes hasta la fecha del contexto.",40,false],
  ["datesinperiod","DATESINPERIOD","Devuelve fechas de una ventana relativa a una fecha de referencia.",50,false],
  ["crecimiento-mensual-e-interanual","Crecimiento mensual e interanual","Compara una métrica con un periodo de referencia y divide su diferencia por ese periodo.",60,false],
  ["acumulado-sin-reinicio-anual","Acumulado sin reinicio anual","Retira el filtro de fechas y conserva solo fechas anteriores o iguales al límite actual.",70,false],
]);
group("analisis-de-datos/powerbi/metricas-de-negocio",[
  ["definicion","Métricas de negocio","Un KPI debe indicar población, periodo, unidad y fórmula; las medidas permiten reproducirlo y verificarlo.",10,false],
  ["revenue-coste-y-margen","Revenue, coste y margen","Revenue es ingreso; margen bruto resta coste de ventas y margen porcentual divide por revenue.",20,false],
  ["ticket-promedio-y-clientes-unicos","Ticket promedio y clientes únicos","Ticket divide ingresos por pedidos, no por líneas; compradores únicos cuentan clientes que cumplen el criterio.",30,false],
  ["objetivos-y-variacion","Objetivos y variación","Compara resultados con una meta en el mismo grano y periodo.",40,false],
  ["retencion-y-cohortes","Retención y cohortes","Una cohorte agrupa entidades por un evento inicial; retención mide cuántas vuelven en un periodo posterior.",50,false],
  ["conciliacion-y-calidad-de-kpis","Conciliación y calidad de KPIs","Contrasta totales con el origen y verifica filtros, relaciones, duplicados y granularidad.",60,false],
  ["medidas-aditivas-y-semiaditivas","Medidas aditivas y semiaditivas","Una medida aditiva puede sumarse entre dimensiones; una semiaditiva no debe sumarse en algún eje, por ejemplo saldos a través del tiempo.",70,false],
]);
group("analisis-de-datos/powerbi/calculation-groups-y-calculos-visuales",[
  ["definicion","Calculation Groups y cálculos visuales","Los grupos de cálculo reutilizan transformaciones sobre medidas; los cálculos visuales operan sobre la estructura de un visual.",10,false],
  ["calculation-groups","Calculation Groups","Un grupo contiene elementos de cálculo que transforman la medida seleccionada usando SELECTEDMEASURE.",20,false],
  ["formatos-dinamicos","Formatos dinámicos","Una expresión de formato dinámico cambia cómo se representa una medida sin convertir el valor a texto.",30,false],
  ["visual-calculations","Visual Calculations","Evalúan expresiones DAX en las filas y columnas del visual, no en toda la tabla original.",40,false],
]);
group("analisis-de-datos/powerbi/diseno-de-informes",[
  ["definicion","Diseño de informes","Un informe presenta páginas interactivas conectadas al modelo semántico. Cada visual responde a una pregunta específica.",10,false],
  ["campos-y-agregacion-de-visuales","Campos y agregación de visuales","Cada visual tiene zonas de campos, como eje, valores, leyenda y tooltips; la agregación depende del campo asignado.",20,false],
  ["formato-y-temas","Formato y temas","El formato controla etiquetas, colores y tamaños del visual; un tema unifica estilos entre visuales.",30,false],
  ["diseno-de-pagina-y-storytelling","Diseño de página y storytelling","Organiza indicadores, tendencias, causas y detalles según el recorrido de lectura del usuario.",40,false],
  ["accesibilidad","Accesibilidad","Contraste, texto alternativo, orden de tabulación y etiquetas comprensibles ayudan a usar el informe sin depender de color o ratón.",50,false],
]);
group("analisis-de-datos/powerbi/visuales-basicos",[
  ["definicion","Visuales básicos","Un gráfico de barras permite comparar cantidades. Cada barra representa una categoría y su longitud muestra cuánto se vendió.",10,false],
  ["barras-y-columnas","Barras y columnas","Barras horizontales facilitan nombres largos; columnas verticales comparan categorías o periodos discretos.",20,false],
  ["lineas-y-areas","Líneas y áreas","La línea muestra tendencia temporal; área enfatiza magnitud bajo la curva y sus variantes apiladas muestran composición.",30,false],
  ["apilados-y-100-apilados","Apilados y 100% apilados","Los apilados muestran composición y total; 100% apilados normalizan cada barra a una proporción.",40,false],
  ["pie-y-donut","Pie y donut","Representan partes de un total no negativo con pocas categorías.",50,false],
  ["grafico-combinado","Gráfico combinado","Muestra dos series, por ejemplo columnas de valores y línea de referencia.",60,false],
]);
group("analisis-de-datos/powerbi/tablas-matrices-e-indicadores",[
  ["definicion","Tablas, matrices e indicadores","Tablas muestran registros; matrices agrupan filas y columnas con subtotales; indicadores condensan métricas.",10,false],
  ["table-y-matrix","Table y Matrix","Table muestra campos en columnas; Matrix permite ejes de filas/columnas, jerarquías y subtotales.",20,false],
  ["card","Card","Una tarjeta presenta una o varias métricas resumidas con formato destacado.",30,false],
  ["kpi-y-gauge","KPI y Gauge","KPI muestra indicador con tendencia y objetivo; Gauge sitúa un valor dentro de un intervalo.",40,false],
  ["formato-condicional","Formato condicional","Cambia color, icono, barra de datos o formato según valor o medida.",50,false],
  ["kpi-con-tendencia-temporal","KPI con tendencia temporal","El visual KPI evalúa un indicador al último punto del eje temporal y lo compara con una meta.",60,false],
]);
group("analisis-de-datos/powerbi/visuales-analiticos",[
  ["definicion","Visuales analíticos","Los visuales especializados exploran relaciones, contribuciones, causas potenciales y ubicación.",10,false],
  ["scatter-y-burbujas","Scatter y burbujas","Dispersión representa dos variables numéricas y puede usar tamaño como tercera magnitud.",20,false],
  ["waterfall","Waterfall","Muestra cómo contribuciones positivas o negativas modifican un total acumulado.",30,false],
  ["mapas-y-azure-maps","Mapas y Azure Maps","Los visuales geográficos sitúan entidades mediante coordenadas o ubicaciones geocodificadas.",40,false],
  ["key-influencers-y-decomposition-tree","Key Influencers y Decomposition Tree","Key Influencers explora asociaciones estadísticas; Decomposition Tree desglosa medidas por dimensiones elegidas.",50,false],
  ["small-multiples","Small multiples","Repite el mismo gráfico para cada valor de una dimensión con ejes comparables.",60,false],
]);
group("analisis-de-datos/powerbi/filtros-y-segmentadores",[
  ["definicion","Filtros y segmentadores","Los filtros delimitan datos de un visual, página o informe; los slicers permiten al usuario elegir valores.",10,false],
  ["filtro-de-visual-pagina-e-informe","Filtro de visual, página e informe","Los tres niveles aplican el filtro al ámbito correspondiente; pueden combinarse con segmentadores.",20,false],
  ["slicers-de-texto-fecha-y-rango","Slicers de texto, fecha y rango","Los segmentadores permiten seleccionar elementos, intervalos o fechas relativas según tipo de campo.",30,false],
  ["sincronizar-slicers","Sincronizar slicers","Sync slicers comparte una selección entre páginas, aunque el control no sea visible en todas.",40,false],
  ["interacciones-entre-visuales","Interacciones entre visuales","Cada selección puede filtrar, resaltar o no afectar otros visuales, según compatibilidad.",50,false],
  ["orden-y-top-n","Orden y Top N","Los visuales pueden ordenar por campos o medidas y limitar categorías mediante Top N.",60,false],
]);
group("analisis-de-datos/powerbi/navegacion-y-detalle",[
  ["definicion","Navegación y detalle","La navegación permite explorar niveles o páginas sin saturar el resumen con todos los registros.",10,false],
  ["drill-down-drill-up-y-expandir","Drill down, drill up y expandir","Drill down baja por una rama; drill up regresa; expandir muestra niveles conjuntamente.",20,false],
  ["drillthrough","Drillthrough","Una página de detalle recibe un filtro desde un punto de otro visual.",30,false],
  ["tooltips-y-paginas-de-tooltip","Tooltips y páginas de tooltip","El tooltip muestra contexto al pasar sobre un punto; una página tooltip puede contener varios visuales.",40,false],
  ["bookmarks","Bookmarks","Un marcador captura un estado del informe, como filtros, página o visibilidad de objetos, según sus opciones.",50,false],
  ["botones-y-navegacion-de-paginas","Botones y navegación de páginas","Los botones ejecutan acciones como navegar, activar un marcador o retroceder.",60,false],
  ["panel-seleccion-y-capas","Panel Selección y capas","Permite agrupar, ordenar y mostrar u ocultar visuales; también ayuda a controlar superposiciones.",70,false],
]);
group("analisis-de-datos/powerbi/personalizacion-e-interactividad-avanzada",[
  ["definicion","Personalización e interactividad avanzada","Los parámetros, títulos y opciones de lectura permiten adaptar un mismo informe a varias necesidades.",10,false],
  ["field-parameters","Field Parameters","Un parámetro de campos permite alternar medidas o dimensiones en un visual mediante selección.",20,false],
  ["what-if-y-titulos-dinamicos","What-if y títulos dinámicos","Un parámetro numérico simula hipótesis; un título dinámico se vincula a una medida de texto.",30,false],
  ["personalizar-visuales","Personalizar visuales","El autor puede permitir que lectores ajusten campos o tipo de visual dentro de límites configurados.",40,false],
  ["diseno-movil","Diseño móvil","Permite reorganizar visuales para pantalla vertical sin cambiar la página de escritorio.",50,false],
]);
group("analisis-de-datos/powerbi/analisis-exploratorio-de-visuales",[
  ["definicion","Análisis exploratorio de visuales","Power BI incluye herramientas para identificar patrones, valores extremos y explicaciones potenciales.",10,false],
  ["agrupacion-y-binning","Agrupación y binning","Los grupos reúnen categorías manualmente; los bins crean intervalos para columnas numéricas o fechas compatibles.",20,false],
  ["clustering","Clustering","Agrupa observaciones por similitud entre variables; su resultado depende de los datos y método.",30,false],
  ["forecast-y-anomalias","Forecast y anomalías","Los pronósticos extrapolan series temporales; la detección de anomalías señala valores inesperados según patrones.",40,false],
  ["error-bars-y-analyze","Error bars y Analyze","Barras de error muestran límites de incertidumbre definidos; Analyze explora factores asociados a cambios.",50,false],
  ["copilot-y-narrativa","Copilot y narrativa","Copilot puede ayudar a proponer páginas, resúmenes o consultas según capacidades disponibles y permisos.",60,false],
  ["copilot-para-paginas-y-modelos","Copilot para páginas y modelos","Copilot puede proponer visuales para una página o resumir un modelo semántico según las funciones habilitadas.",70,false],
]);
group("analisis-de-datos/powerbi/power-bi-service-y-publicacion",[
  ["definicion","Power BI Service y publicación","Service aloja informes y modelos, permite compartirlos y administrar su ciclo de vida.",10,false],
  ["workspaces-y-roles","Workspaces y roles","Los workspaces agrupan contenido; Admin, Member, Contributor y Viewer tienen permisos diferentes.",20,false],
  ["reportes-y-dashboards","Reportes y dashboards","Un reporte contiene una o varias páginas interactivas; un dashboard del Service reúne mosaicos en una única página.",30,false],
  ["apps-y-audiencias","Apps y audiencias","Una app distribuye contenido seleccionado del workspace a audiencias definidas.",40,false],
  ["compartir-y-permisos-build","Compartir y permisos Build","Compartir da acceso al contenido según permisos; Build permite crear nuevos contenidos a partir de un modelo.",50,false],
  ["licencias-y-capacidades","Licencias y capacidades","Free, Pro, PPU y capacidades Fabric tienen condiciones distintas de creación, distribución y consumo.",60,false],
  ["suscripciones-y-alertas","Suscripciones y alertas","Las suscripciones envían instantáneas o enlaces según configuración; alertas notifican condiciones compatibles.",70,false],
  ["exportar-y-compartir-fuera-del-informe","Exportar y compartir fuera del informe","Los informes admiten exportación según visual, permisos, formato y políticas; Publish to web hace contenido públicamente accesible.",80,false],
  ["endorsement-y-metricas-de-uso","Endorsement y métricas de uso","Promoción/certificación indican contenido recomendado o validado según políticas; métricas de uso muestran actividad registrada.",90,false],
]);
group("analisis-de-datos/powerbi/actualizacion-y-gateways",[
  ["definicion","Actualización y gateways","Actualizar recupera cambios del origen para modelos Import; un gateway conecta orígenes que Service no puede alcanzar directamente.",10,false],
  ["scheduled-refresh","Scheduled Refresh","Programa actualización del modelo en Service y utiliza credenciales válidas para sus orígenes.",20,false],
  ["gateway-local","Gateway local","El gateway permite al servicio acceder a datos en una red privada sin exponer directamente el servidor.",30,false],
  ["historial-y-errores-de-actualizacion","Historial y errores de actualización","El historial identifica fallos de autenticación, gateway, esquema, tipos o tiempos de espera.",40,false],
  ["incremental-refresh","Incremental Refresh","Divide la actualización por ventanas de tiempo usando parámetros RangeStart y RangeEnd; conserva histórico y actualiza periodos recientes según política.",50,false],
  ["automatic-page-refresh","Automatic Page Refresh","Actualiza visuales periódicamente en páginas compatibles, típicamente con DirectQuery.",60,false],
]);
group("analisis-de-datos/powerbi/seguridad-y-gobierno",[
  ["definicion","Seguridad y gobierno","Power BI combina permisos de acceso con reglas de seguridad de datos y políticas de protección.",10,false],
  ["rls-estatico","RLS estático","Row-level security restringe las filas accesibles a un rol mediante filtros DAX que se propagan por relaciones.",20,false],
  ["rls-dinamico","RLS dinámico","Usa la identidad del usuario y una tabla de permisos para decidir qué filas puede ver.",30,false],
  ["object-level-security","Object-Level Security","OLS restringe acceso a tablas o columnas y sus metadatos para determinados roles de modelo.",40,false],
  ["etiquetas-de-sensibilidad","Etiquetas de sensibilidad","Las etiquetas clasifican contenido y pueden aplicar políticas de protección de Microsoft Purview.",50,false],
]);
group("analisis-de-datos/powerbi/rendimiento-del-modelo",[
  ["definicion","Rendimiento del modelo","El rendimiento depende del tamaño del modelo, cardinalidad, relaciones, expresiones DAX y origen.",10,false],
  ["vertipaq-y-cardinalidad","VertiPaq y cardinalidad","VertiPaq almacena datos Import en columnas comprimidas. Muchas combinaciones únicas y columnas innecesarias pueden aumentar tamaño.",20,false],
  ["formula-engine-y-storage-engine","Formula Engine y Storage Engine","El Formula Engine coordina lógica DAX; el Storage Engine recupera/agrega datos desde el almacenamiento o el origen según modo.",30,false],
  ["dax-query-view-y-performance-analyzer","DAX Query View y Performance Analyzer","Query View ejecuta consultas DAX; Performance Analyzer ayuda a obtener la consulta generada por un visual.",40,false],
  ["optimizacion-de-consultas-y-medidas","Optimización de consultas y medidas","Filtros simples, eliminación de trabajo redundante y un modelo estrella ayudan a evitar cálculos costosos.",50,false],
  ["tablas-de-agregacion-y-modelos-compuestos","Tablas de agregación y modelos compuestos","Los modelos compuestos combinan modos de almacenamiento; agregaciones precomputadas pueden resolver consultas sin leer todo el detalle.",60,false],
  ["tablas-hibridas-y-particiones","Tablas híbridas y particiones","Una tabla híbrida combina particiones Import con una partición DirectQuery para datos recientes en escenarios compatibles.",70,false],
  ["reducir-filas-y-granularidad","Reducir filas y granularidad","Eliminar filas no necesarias o cargar agregados en lugar de detalle reduce volumen, pero puede impedir análisis posteriores.",80,false],
]);
group("analisis-de-datos/powerbi/fabric-e-integracion-de-datos",[
  ["definicion","Fabric e integración de datos","Fabric integra almacenamiento, ingeniería y análisis alrededor de OneLake; Power BI consume modelos sobre esos datos.",10,false],
  ["dataflows-y-dataflows-gen2","Dataflows y Dataflows Gen2","Los dataflows permiten reutilizar transformaciones Power Query en servicio; Gen2 añade destinos de datos de Fabric y otros destinos compatibles.",20,false],
  ["lakehouse-warehouse-y-direct-lake","Lakehouse, Warehouse y Direct Lake","Lakehouse combina archivos y tablas Delta; Warehouse ofrece experiencia SQL analítica. Direct Lake consume tablas compatibles de OneLake mediante modelos semánticos.",30,false],
]);
group("analisis-de-datos/powerbi/desarrollo-y-ciclo-de-vida",[
  ["definicion","Desarrollo y ciclo de vida","Proyectos, herramientas externas y entornos separados facilitan mantener, revisar y desplegar modelos e informes.",10,false],
  ["pbip-y-git","PBIP y Git","Power BI Project separa definiciones de informe y modelo en archivos de proyecto aptos para control de versiones.",20,false],
  ["tmdl-xmla-y-tabular-editor","TMDL, XMLA y Tabular Editor","TMDL representa metadatos tabulares en texto; XMLA permite conexión al modelo en capacidades compatibles; Tabular Editor administra metadatos avanzados.",30,false],
  ["deployment-pipelines","Deployment Pipelines","Permiten promover contenido entre etapas y gestionar reglas de despliegue según recursos compatibles.",40,false],
  ["rest-api-y-embedded","REST API y Embedded","Las API permiten automatizar operaciones autorizadas; Embedded integra informes en aplicaciones mediante autenticación y permisos apropiados.",50,false],
]);
group("analisis-de-datos/powerbi/informes-paginados",[
  ["definicion","Informes paginados","Los paginated reports tienen diseño de página fijo y están orientados a documentos detallados, impresión y exportación.",10,false],
  ["parametros-y-diseno-de-impresion","Parámetros y diseño de impresión","Los parámetros filtran datasets o controlan presentación; el diseño fija márgenes, encabezados y paginación.",20,false],
]);
group("analisis-de-datos/psycopg/instalacion-y-compatibilidad",[
  ["definicion","Instalación y compatibilidad","Psycopg es un adaptador que permite enviar SQL a PostgreSQL y recibir datos como objetos Python. Implementa DB-API 2.0.",10,false],
  ["instalacion-binaria","Instalación binaria","El extra `binary` incluye una implementación compilada y las bibliotecas necesarias para plataformas compatibles.",20,false],
  ["instalacion-local-y-python-puro","Instalación local y Python puro","El extra `c` compila una extensión ligada a libpq del sistema; `psycopg` sin extras usa la implementación Python y necesita libpq disponible.",30,false],
  ["psycopg-impl","PSYCOPG_IMPL","La variable `PSYCOPG_IMPL` permite exigir una implementación concreta antes de importar.",40,false],
  ["db-api-2-0","DB-API 2.0","El estándar define un contrato común para conexiones, cursores y excepciones de Python.",50,false],
  ["psycopg-2-frente-a-psycopg-3","Psycopg 2 frente a Psycopg 3","Psycopg 3 usa el paquete `psycopg`, no `psycopg2`; incorpora APIs distintas para COPY, async y adaptación.",60,false],
]);
group("analisis-de-datos/psycopg/conexiones",[
  ["definicion","Conexiones","Una conexión representa una sesión de Python con PostgreSQL. Permite ejecutar SQL y administrar transacciones.",10,false],
  ["connect-y-argumentos","connect y argumentos","`connect()` recibe una cadena de conexión y/o argumentos de libpq para elegir servidor, base y usuario.",20,false],
  ["dsn-y-uri","DSN y URI","Una cadena conninfo puede usar pares `clave=valor` o una URI `postgresql://...`.",30,false],
  ["variables-de-entorno-y-credenciales","Variables de entorno y credenciales","libpq puede leer sus parámetros de conexión del entorno, y Python puede recibir una URL de un gestor de secretos.",40,false],
  ["close-y-estado-de-conexion","close y estado de conexión","`close()` termina la sesión; `closed` y `broken` distinguen una sesión cerrada de una interrumpida.",50,false],
  ["context-manager-de-conexion","Context manager de conexión","`with psycopg.connect(...)` confirma al salir normalmente, revierte al salir por excepción y cierra la conexión.",60,false],
  ["informacion-de-sesion","Información de sesión","`conn.info` expone metadatos de la conexión y del servidor, como base, usuario, versión, backend y estado de transacción.",70,false],
  ["conninfo-to-dict-y-make-conninfo","conninfo_to_dict y make_conninfo","Estas funciones analizan y ensamblan cadenas de conexión sin abrir una sesión.",80,false],
]);
group("analisis-de-datos/psycopg/cursores-y-ejecucion",[
  ["definicion","Cursores y ejecución","Un cursor envía una instrucción SQL y permite recorrer sus resultados. Una misma conexión puede crear varios cursores.",10,false],
  ["cursor-y-close","cursor y close","`conn.cursor()` crea un cursor; `close()` libera sus recursos sin cerrar la conexión.",20,false],
  ["execute","execute","`execute()` envía una consulta y devuelve el propio cursor. En el cursor ordinario, el resultado queda disponible para recuperarlo.",30,false],
  ["conn-execute","conn.execute","Es un atajo que crea un cursor y ejecuta una consulta en la conexión.",40,false],
  ["context-manager-de-cursor","Context manager de cursor","El bloque `with conn.cursor()` cierra el cursor automáticamente al terminar.",50,false],
  ["varios-cursores","Varios cursores","Dos cursores de una conexión conservan resultados independientes, pero comparten la sesión y la transacción.",60,false],
]);
group("analisis-de-datos/psycopg/parametros-y-seguridad-de-consultas",[
  ["definicion","Parámetros y seguridad de consultas","Una consulta parametrizada mantiene separados el SQL y los valores de entrada. Psycopg adapta los objetos Python al tipo SQL correspondiente.",10,false],
  ["parametros-posicionales","Parámetros posicionales","Los marcadores `%s` se rellenan con una secuencia de valores en el mismo orden, independientemente del tipo.",20,false],
  ["un-solo-parametro","Un solo parámetro","Una tupla de un elemento lleva una coma final; una lista de un elemento también funciona.",30,false],
  ["parametros-nombrados","Parámetros nombrados","`%(nombre)s` permite referirse a los valores de un diccionario y reutilizar una clave.",40,false],
  ["formatos-s-b-y-t","Formatos %s, %b y %t","`%s` deja elegir formato al adaptador; `%b` pide binario y `%t` texto.",50,false],
  ["comillas-y-porcentaje-literal","Comillas y porcentaje literal","No se ponen comillas alrededor de un marcador. Con parámetros, un `%` literal en la consulta debe escribirse `%%`.",60,false],
  ["sql-injection","SQL injection","Concatenar texto de entrada como SQL puede alterar la consulta; vincularlo como parámetro lo conserva como dato.",70,false],
  ["any-con-listas","ANY con listas","`= ANY(%s)` compara un valor con los elementos de un arreglo PostgreSQL adaptado desde una lista Python.",80,false],
  ["null-como-parametro","NULL como parámetro","`None` se adapta a NULL. Para igualdad que trate NULL como un valor comparable se usa `IS NOT DISTINCT FROM`.",90,false],
  ["template-strings-t-strings","Template strings (t-strings)","Desde Psycopg 3.3 y Python 3.14, un literal `t\"...\"` puede expresar consultas parametrizadas sin usar una tupla explícita.",100,false],
]);
group("analisis-de-datos/psycopg/composicion-sql-dinamica",[
  ["definicion","Composición SQL dinámica","`psycopg.sql` permite construir instrucciones con fragmentos de sintaxis e identificadores variables sin confundirlos con los valores.",10,false],
  ["sql-y-identifier","SQL y Identifier","`SQL()` representa sintaxis SQL confiable; `Identifier()` cita correctamente un nombre de tabla, columna o esquema.",20,false],
  ["literal","Literal","`Literal()` incorpora un objeto Python como literal SQL usando las reglas de adaptación.",30,false],
  ["placeholder","Placeholder","`Placeholder()` genera un marcador `%s` o uno nombrado para una consulta compuesta.",40,false],
  ["format-join-y-composed","format, join y Composed","`format()` sustituye fragmentos componibles y `join()` los une con un separador SQL; devuelven un objeto `Composed`.",50,false],
]);
group("analisis-de-datos/psycopg/recuperacion-de-resultados",[
  ["definicion","Recuperación de resultados","Las operaciones `fetch` consumen las filas disponibles del último resultado del cursor. Por defecto cada fila es una tupla.",10,false],
  ["fetchone","fetchone","Devuelve la siguiente fila o `None` cuando no quedan filas.",20,false],
  ["fetchmany-y-arraysize","fetchmany y arraysize","`fetchmany(n)` recupera hasta n filas; sin argumento usa `arraysize`.",30,false],
  ["fetchall","fetchall","Devuelve todas las filas que todavía no se han consumido.",40,false],
  ["iteracion-de-cursor","Iteración de cursor","Un cursor es iterable y permite procesar cada fila de la consulta sin construir una lista adicional.",50,false],
  ["rowcount-y-statusmessage","rowcount y statusmessage","`rowcount` indica cuántas filas conoce el cursor para la operación; `statusmessage` contiene la etiqueta del servidor.",60,false],
  ["description-y-column","description y Column","`description` describe las columnas de un resultado, con nombre y tipo, entre otros metadatos.",70,false],
  ["rownumber","rownumber","Indica la posición actual en el resultado cuando el cursor puede determinarla.",80,false],
  ["nextset","nextset","Cambia al siguiente conjunto de resultados, si existe, de una ejecución con varias respuestas.",90,false],
  ["results-y-set-result","results y set_result","`results()` recorre los conjuntos de resultados de una ejecución múltiple; `set_result(index)` selecciona uno mediante su posición, que empieza en cero.",100,false],
]);
group("analisis-de-datos/psycopg/operaciones-sql-y-cargas-por-lotes",[
  ["definicion","Operaciones SQL y cargas por lotes","Psycopg ejecuta SQL de PostgreSQL para leer o modificar datos. Las operaciones de escritura requieren confirmar o revertir la transacción.",10,false],
  ["insert-y-returning","INSERT y RETURNING","`INSERT` añade filas; `RETURNING` permite recuperar datos de la fila insertada en la misma instrucción.",20,false],
  ["update","UPDATE","Modifica filas que cumplen una condición. Se pueden recuperar sus valores nuevos con RETURNING.",30,false],
  ["delete","DELETE","Elimina las filas que cumplen una condición. `rowcount` y `RETURNING` permiten comprobar el cambio.",40,false],
  ["create-alter-y-drop","CREATE, ALTER y DROP","Las sentencias DDL modifican estructuras de la base de datos. PostgreSQL permite revertir muchas de ellas dentro de una transacción.",50,false],
  ["on-conflict","ON CONFLICT","PostgreSQL permite omitir o actualizar una fila ante un conflicto de unicidad.",60,false],
  ["executemany","executemany","Ejecuta la misma sentencia para varios conjuntos de parámetros sin construir SQL manualmente para cada fila.",70,false],
  ["executemany-con-returning","executemany con returning","`returning=True` conserva un conjunto de resultados por cada ejecución.",80,false],
  ["batch-processing","Batch processing","Un lote agrupa muchas operaciones en una unidad de trabajo y evita acumular todos los registros de origen en memoria.",90,false],
  ["consultas-analiticas","Consultas analíticas","Una consulta SQL puede realizar joins, agregaciones, CTEs y ventanas antes de devolver resultados a Python.",100,false],
]);
group("analisis-de-datos/psycopg/transacciones",[
  ["definicion","Transacciones","Una transacción reúne operaciones que se confirman juntas o se revierten. Por defecto Psycopg abre una transacción al ejecutar la primera instrucción, incluso SELECT.",10,false],
  ["commit","commit","Confirma los cambios pendientes en la transacción actual para que sean visibles según las reglas de aislamiento.",20,false],
  ["rollback","rollback","Revierte todos los cambios no confirmados de la transacción actual y permite reutilizar la conexión.",30,false],
  ["autocommit","autocommit","Con `autocommit=True` las instrucciones se ejecutan sin la transacción implícita administrada por Psycopg.",40,false],
  ["transaction","transaction()","El contexto `conn.transaction()` delimita una transacción o un savepoint si ya existe una transacción activa.",50,false],
  ["savepoint-y-transacciones-anidadas","SAVEPOINT y transacciones anidadas","Un savepoint permite revertir una parte de una transacción sin perder operaciones anteriores. Los contextos transaction anidados usan savepoints.",60,false],
  ["force-rollback-y-rollback","force_rollback y Rollback","`force_rollback=True` revierte al salir del bloque incluso sin error; `Rollback` solicita la reversión del contexto.",70,false],
  ["isolationlevel","IsolationLevel","El nivel de aislamiento determina qué cambios de otras transacciones pueden observarse. PostgreSQL implementa READ COMMITTED, REPEATABLE READ y SERIALIZABLE (READ UNCOMMITTED se comporta como READ COMMITTED).",80,false],
  ["read-only-y-deferrable","read_only y deferrable","`read_only` protege una transacción de escrituras normales; `deferrable` permite esperar una instantánea segura en SERIALIZABLE READ ONLY.",90,false],
  ["idle-in-transaction","Idle in transaction","Una conexión abierta después de un SELECT puede mantener una transacción inactiva, con recursos y bloqueos retenidos.",100,false],
  ["transacciones-en-dos-fases","Transacciones en dos fases","Two-phase commit coordina una confirmación entre participantes mediante preparar y confirmar o revertir. Usa `xid`, `tpc_begin`, `tpc_prepare`, `tpc_commit`, `tpc_rollback` y `tpc_recover`.",110,false],
  ["ciclo-tpc-y-recuperacion","Ciclo TPC y recuperación","Tras `tpc_begin(xid)` se ejecutan operaciones; `tpc_prepare()` deja la transacción preparada. `tpc_recover()` enumera las pendientes y se resuelven con `tpc_commit(xid)` o `tpc_rollback(xid)`.",120,false],
]);
group("analisis-de-datos/psycopg/errores-y-recuperacion",[
  ["definicion","Errores y recuperación","Psycopg traduce fallos del servidor y del controlador en excepciones Python. Se capturan para decidir si se revierte la transacción, se informa o se reintenta.",10,false],
  ["try-except-y-finally","try, except y finally","`try` delimita operaciones que pueden fallar; `except` trata excepciones concretas; `finally` ejecuta la limpieza.",20,false],
  ["jerarquia-db-api","Jerarquía DB-API","`Error` es la base de los errores; `DatabaseError` agrupa `DataError`, `OperationalError`, `IntegrityError`, `InternalError`, `ProgrammingError` y `NotSupportedError`. `InterfaceError` representa errores de interfaz; `Warning` es otra rama.",30,false],
  ["integrityerror-y-uniqueviolation","IntegrityError y UniqueViolation","Las restricciones violadas producen errores de integridad. PostgreSQL distingue duplicados, referencias inválidas, nulos prohibidos y CHECK.",40,false],
  ["foreignkeyviolation-y-notnullviolation","ForeignKeyViolation y NotNullViolation","Una llave foránea exige una referencia válida y NOT NULL impide valores ausentes.",50,false],
  ["programmingerror-y-dataerror","ProgrammingError y DataError","`ProgrammingError` cubre errores SQL como sintaxis o tablas ausentes; `DataError` incluye conversiones inválidas y desbordamientos.",60,false],
  ["sqlstate-y-diag","SQLSTATE y diag","`sqlstate` identifica el error con un código estable; `diag` expone campos como mensaje, tabla o restricción cuando el servidor los proporciona.",70,false],
  ["infailedsqltransaction","InFailedSqlTransaction","Después de un error en una transacción, nuevas instrucciones fallan hasta revertirla o volver a un savepoint.",80,false],
  ["operationalerror-y-desconexiones","OperationalError y desconexiones","Un fallo de red, servidor no disponible o autenticación fallida puede impedir abrir o seguir usando una sesión.",90,false],
  ["reintentos-acotados","Reintentos acotados","Algunos fallos de serialización o deadlocks permiten repetir toda la transacción; no todas las operaciones se pueden repetir sin efectos duplicados.",100,false],
]);
group("analisis-de-datos/psycopg/adaptacion-de-tipos-basicos",[
  ["definicion","Adaptación de tipos básicos","Adaptar consiste en convertir valores Python en parámetros PostgreSQL y convertir resultados SQL en objetos Python. El controlador elige adaptadores según el valor y el tipo del servidor.",10,false],
  ["int-y-wrappers-numericos","int y wrappers numéricos","Los enteros Python se adaptan a tipos enteros PostgreSQL según el valor; los wrappers como `Int4` fijan el tipo de parámetro.",20,false],
  ["float-y-decimal","float y Decimal","`float` se adapta normalmente a DOUBLE PRECISION; `Decimal` a NUMERIC, apropiado para cantidades monetarias exactas.",30,false],
  ["str-y-bool","str y bool","El texto se adapta con la codificación de la conexión; los booleanos se convierten a BOOLEAN.",40,false],
  ["none-y-null","None y NULL","Un NULL SQL se recibe como `None`; enviar None lo adapta a NULL.",50,false],
  ["date-y-time","date y time","Los objetos `date` y `time` se adaptan a tipos de fecha y hora.",60,false],
  ["datetime-y-zonas-horarias","datetime y zonas horarias","Un datetime sin tzinfo corresponde a TIMESTAMP; con tzinfo se adapta a TIMESTAMPTZ. La zona de la sesión afecta la representación de TIMESTAMPTZ recuperado.",70,false],
  ["timedelta-e-interval","timedelta e INTERVAL","Un timedelta representa una duración y se adapta a INTERVAL.",80,false],
  ["bytes-y-bytea","bytes y BYTEA","`bytes`, `bytearray` y `memoryview` pueden adaptarse a datos binarios PostgreSQL.",90,false],
  ["listas-y-array","Listas y ARRAY","Una lista de valores compatibles se adapta a un arreglo PostgreSQL; un ARRAY recuperado se convierte en lista.",100,false],
  ["uuid","UUID","El tipo `uuid.UUID` se adapta directamente a UUID de PostgreSQL.",110,false],
]);
group("analisis-de-datos/psycopg/json-y-otros-tipos-postgresql",[
  ["definicion","JSON y otros tipos PostgreSQL","Psycopg también adapta tipos específicos de PostgreSQL. Algunos necesitan envoltorios o registrar metadatos del tipo en la conexión.",10,false],
  ["json-y-jsonb","Json y Jsonb","Los wrappers `Json` y `Jsonb` indican cómo serializar un objeto Python como JSON o JSONB.",20,false],
  ["set-json-dumps-y-set-json-loads","set_json_dumps y set_json_loads","Permiten personalizar la serialización y la lectura de JSON globalmente o en un contexto de adaptación.",30,false],
  ["enums-y-register-enum","Enums y register_enum","Un enum PostgreSQL puede asociarse a una enumeración Python mediante `EnumInfo` y `register_enum`.",40,false],
  ["rangos-y-register-range","Rangos y register_range","Los rangos representan intervalos con límites abiertos o cerrados. Los tipos personalizados se registran con `RangeInfo` y `register_range`.",50,false],
  ["multirangos-y-register-multirange","Multirangos y register_multirange","Un multirango contiene varios rangos. Los personalizados usan `MultirangeInfo` y `register_multirange`.",60,false],
  ["tipos-compuestos-y-register-composite","Tipos compuestos y register_composite","Un tipo compuesto combina campos con tipos distintos. Psycopg puede registrar su estructura y convertirla en un objeto Python.",70,false],
  ["hstore-y-register-hstore","HSTORE y register_hstore","HSTORE es una extensión PostgreSQL para pares texto-texto. Su adaptador puede convertir un valor a dict.",80,false],
  ["serializador-json-personalizado","Serializador JSON personalizado","`set_json_dumps()` configura cómo se convierte un objeto Python en JSON antes de enviarlo a PostgreSQL.",90,false],
  ["registrar-rango-personalizado","Registrar un rango personalizado","`RangeInfo.fetch()` obtiene los metadatos de un rango PostgreSQL y `register_range()` instala su adaptación. `MultirangeInfo.fetch()` y `register_multirange()` hacen lo correspondiente para multirangos personalizados.",100,false],
]);
group("analisis-de-datos/psycopg/row-factories",[
  ["definicion","Row factories","Una row factory decide cómo se convierte cada fila recuperada: tupla, diccionario, objeto u otro resultado.",10,false],
  ["tuple-row","tuple_row","Es la fábrica de filas predeterminada: devuelve una tupla con los campos en el orden de SELECT.",20,false],
  ["dict-row","dict_row","Devuelve diccionarios cuyas claves son los nombres de columnas del resultado.",30,false],
  ["namedtuple-row","namedtuple_row","Crea tuplas nombradas que permiten acceso por posición y atributo.",40,false],
  ["scalar-row","scalar_row","Devuelve únicamente la primera columna de cada fila, en lugar de la tupla completa.",50,false],
  ["class-row","class_row","Crea instancias de una clase pasando las columnas como argumentos nombrados.",60,false],
  ["args-row-y-kwargs-row","args_row y kwargs_row","`args_row` invoca una función con los campos posicionales; `kwargs_row` los pasa por nombre.",70,false],
  ["row-factory-en-conexion-y-cursor","row_factory en conexión y cursor","La configuración de conexión es el valor predeterminado de sus cursores; puede sobrescribirse al crear uno.",80,false],
  ["custom-row-factories","Custom row factories","Una fábrica personalizada recibe el cursor y retorna una función que transforma los valores de una fila.",90,false],
]);
group("analisis-de-datos/psycopg/variantes-de-cursores-y-resultados-grandes",[
  ["definicion","Variantes de cursores y resultados grandes","Psycopg ofrece cursores que varían en dónde vinculan parámetros y dónde conservan los resultados.",10,false],
  ["cursor-ordinario","Cursor ordinario","El `Cursor` recibe el resultado del servidor y lo conserva del lado del cliente. Es adecuado para consultas pequeñas o medianas.",20,false],
  ["clientcursor","ClientCursor","Vincula los parámetros en el cliente y envía el SQL compuesto al servidor. Puede ser útil para sentencias que no admiten parámetros del lado del servidor.",30,false],
  ["servercursor","ServerCursor","Un cursor nombrado mantiene la consulta en el servidor y recupera filas por partes.",40,false],
  ["itersize","itersize","En un ServerCursor, `itersize` fija cuántas filas se recuperan del servidor por lote al iterar.",50,false],
  ["scroll-y-scrollable","scroll y scrollable","`scroll()` mueve el cursor; un ServerCursor puede declararse desplazable mediante `scrollable=True`.",60,false],
  ["withhold","withhold","Un ServerCursor con `withhold=True` puede conservarse después de un commit.",70,false],
  ["rawcursor-y-rawservercursor","RawCursor y RawServerCursor","Utilizan marcadores nativos `$1`, `$2` del protocolo PostgreSQL en lugar del formato `%s`.",80,false],
  ["resultados-binarios","Resultados binarios","`binary=True` en el cursor o execute solicita resultados en formato binario. La conversión final depende de los loaders disponibles.",90,false],
  ["stream","stream","`stream()` permite consumir resultados progresivamente sin almacenar todo el conjunto en un cursor normal.",100,false],
  ["cursor-factory-y-propiedades","cursor_factory y propiedades","La conexión puede configurar una clase de cursor por defecto mediante `cursor_factory`. El cursor expone `connection`, `format` y `pgresult`, además de su estado.",110,false],
]);
group("analisis-de-datos/psycopg/copy-e-importacion-masiva",[
  ["definicion","COPY e importación masiva","`COPY` transfiere datos entre PostgreSQL y Python con menos sobrecarga que muchas instrucciones INSERT. `cursor.copy()` abre el flujo de transferencia.",10,false],
  ["write-row","write_row","Adapta una secuencia de valores Python a una fila COPY. Se usa con COPY FROM STDIN sin opciones de formato CSV.",20,false],
  ["write-y-csv","write y CSV","`write()` envía un bloque en el formato solicitado por COPY. Con CSV, el archivo debe contener datos compatibles con el orden y los tipos de columnas.",30,false],
  ["copy-to-y-read","COPY TO y read","`read()` recupera el siguiente bloque del flujo de salida; un bloque vacío indica el final.",40,false],
  ["read-row-rows-y-set-types","read_row, rows y set_types","`read_row()` obtiene una fila y `rows()` itera por las restantes. COPY TO no informa los tipos de columnas; `set_types()` permite convertirlos.",50,false],
  ["copy-binario","COPY binario","El formato binario requiere coincidencia exacta de tipos. `set_types()` es importante porque PostgreSQL no aplica los mismos casts que en INSERT.",60,false],
  ["copy-entre-conexiones","COPY entre conexiones","Un flujo COPY TO de una sesión puede alimentar COPY FROM en otra. Es útil para transferir datos entre bases.",70,false],
  ["writer-y-filewriter","Writer y FileWriter","Los writers controlan el destino de bloques COPY FROM. `FileWriter` escribe la representación generada en un archivo binario, sin enviar esos bloques a PostgreSQL.",80,false],
  ["errores-en-copy","Errores en COPY","Un fallo durante COPY puede invalidar la transacción. El contexto de copy libera el flujo y la transacción debe revertirse o recuperarse.",90,false],
]);
group("analisis-de-datos/psycopg/connection-pools",[
  ["definicion","Connection pools","Un pool conserva o administra un conjunto limitado de conexiones para reutilizarlas entre trabajos. Se instala como paquete adicional `psycopg_pool`.",10,false],
  ["connectionpool-y-connection","ConnectionPool y connection","`ConnectionPool` administra conexiones síncronas; `pool.connection()` presta una conexión y la devuelve al salir del bloque.",20,false],
  ["getconn-y-putconn","getconn y putconn","Permiten tomar y devolver conexiones manualmente. No aplican por sí mismos el contexto de confirmación de `connection()`.",30,false],
  ["open-wait-y-close","open, wait y close","`open()` inicia el pool, `wait()` espera que alcance su tamaño mínimo y `close()` detiene la entrega de conexiones.",40,false],
  ["min-size-max-size-y-resize","min_size, max_size y resize","Los límites determinan cuántas conexiones mantiene o puede crear el pool. resize ajusta el rango.",50,false],
  ["timeout-y-max-waiting","timeout y max_waiting","`timeout` limita la espera por conexión; `max_waiting` limita solicitudes en cola. Un límite cero en max_waiting permite una cola sin límite explícito.",60,false],
  ["max-lifetime-max-idle-y-reconexiones","max_lifetime, max_idle y reconexiones","El pool puede sustituir conexiones antiguas, reducir conexiones ociosas y reintentar creación de sesiones.",70,false],
  ["configure-check-y-reset","configure, check y reset","Los callbacks configuran una sesión nueva, comprueban una conexión antes de prestar y restablecen su estado al devolverla.",80,false],
  ["get-stats-y-pop-stats","get_stats y pop_stats","`get_stats()` obtiene métricas acumuladas y estado del pool; `pop_stats()` obtiene las métricas y reinicia los contadores acumulados.",90,false],
  ["nullconnectionpool","NullConnectionPool","Controla la concurrencia sin mantener conexiones ociosas para reutilizarlas a largo plazo. Es útil cuando existe otro pool externo o se quiere limitar recursos.",100,false],
]);
group("analisis-de-datos/psycopg/programacion-asincrona",[
  ["definicion","Programación asíncrona","La API async usa `AsyncConnection` y `AsyncCursor` para integrar operaciones PostgreSQL con un event loop, sin bloquearlo mientras espera E/S.",10,false],
  ["asyncconnection-y-asynccursor","AsyncConnection y AsyncCursor","Sus métodos de consulta, recuperación y transacciones tienen equivalentes asíncronos; el contexto de conexión es `async with await connect(...)`.",20,false],
  ["async-for-y-stream","async for y stream","`async for` consume filas de un cursor o stream asíncrono sin bloquear el event loop durante E/S.",30,false],
  ["asyncservercursor-y-variantes","AsyncServerCursor y variantes","Un cursor async nombrado es un AsyncServerCursor; también existen AsyncClientCursor, AsyncRawCursor y AsyncRawServerCursor.",40,false],
  ["transacciones-async","Transacciones async","`async with c.transaction()` delimita un bloque; `await c.commit()` y `await c.rollback()` controlan manualmente la transacción. Las propiedades de configuración se ajustan con métodos async.",50,false],
  ["asynccopy","AsyncCopy","`async with cursor.copy()` permite COPY asíncrono; `write_row`, `write`, `read` y `read_row` se esperan con await.",60,false],
  ["asyncconnectionpool","AsyncConnectionPool","El pool asíncrono presta AsyncConnection a tareas concurrentes. La apertura, espera y cierre usan las operaciones async correspondientes.",70,false],
]);
group("analisis-de-datos/psycopg/concurrencia-y-cancelacion",[
  ["definicion","Concurrencia y cancelación","Concurrencia significa que varias tareas o hilos realizan trabajo solapado. Una conexión serializa las operaciones que se envían por ella; para paralelismo de consultas se usan varias conexiones.",10,false],
  ["thread-safety","Thread safety","Las conexiones pueden compartirse entre hilos, pero los cursores no. Las operaciones de una misma conexión se serializan.",20,false],
  ["process-safety","Process safety","Una conexión no se comparte de forma segura entre procesos creados por fork. Cada proceso debe abrir sus propias conexiones.",30,false],
  ["asyncio-gather","asyncio.gather","`gather()` espera varias corutinas; para ejecutar consultas independientes, cada corutina puede obtener una conexión distinta.",40,false],
  ["cancel-y-cancel-safe","cancel y cancel_safe","`cancel()` solicita interrumpir una operación; `cancel_safe()` ofrece una vía más robusta y con timeout en versiones compatibles. La cancelación puede llegar después de que finalice la consulta.",50,false],
  ["gevent","Gevent","Gevent permite concurrencia cooperativa mediante greenlets. Psycopg 3 puede cooperar con sockets parcheados desde versiones compatibles.",60,false],
]);
group("analisis-de-datos/psycopg/rendimiento-y-protocolo",[
  ["definicion","Rendimiento y protocolo","Psycopg permite reducir transferencias, reutilizar consultas preparadas y agrupar mensajes. La mejor opción depende del tamaño de resultados, latencia y trabajo del servidor.",10,false],
  ["prepared-statements","Prepared statements","Un prepared statement permite reutilizar la consulta preparada en la sesión. Psycopg puede prepararla automáticamente después de varias ejecuciones.",20,false],
  ["prepare-threshold-y-prepared-max","prepare_threshold y prepared_max","`prepare_threshold` controla cuándo se prepara automáticamente; `prepared_max` limita las sentencias preparadas administradas. `None` desactiva la preparación automática.",30,false],
  ["pipeline-mode","Pipeline mode","El modo pipeline permite enviar varias operaciones sin esperar cada respuesta individualmente, reduciendo viajes de red.",40,false],
  ["sync-y-errores-de-pipeline","sync y errores de pipeline","`sync()` marca un punto de sincronización y procesa respuestas pendientes. Un fallo puede abortar las instrucciones posteriores del segmento hasta la sincronización.",50,false],
  ["binding-y-protocolo-extended-simple","Binding y protocolo extended/simple","El binding del servidor transmite parámetros separados de la instrucción mediante protocolo extendido; ClientCursor compone SQL en el cliente.",60,false],
  ["pgbouncer-y-pooling-externo","PgBouncer y pooling externo","Un proxy como PgBouncer puede reutilizar sesiones de PostgreSQL entre conexiones cliente. Su modo de pooling determina qué estado de sesión puede conservarse.",70,false],
]);
group("analisis-de-datos/psycopg/seguridad-y-configuracion-de-sesion",[
  ["definicion","Seguridad y configuración de sesión","Las conexiones admiten opciones de autenticación, cifrado, tiempos de espera y configuración de PostgreSQL. Los permisos efectivos son los del usuario de la base.",10,false],
  ["ssl-y-tls","SSL y TLS","libpq permite elegir una política TLS mediante `sslmode` y rutas de certificados. `verify-full` verifica la confianza y el nombre del servidor.",20,false],
  ["connect-timeout","connect_timeout","Limita la espera al establecer conexión, por host según libpq. No limita la duración de SELECT.",30,false],
  ["statement-timeout","statement_timeout","Es una opción PostgreSQL que limita el tiempo de una instrucción. Puede configurarse por sesión o transacción.",40,false],
  ["lock-timeout","lock_timeout","Limita cuánto espera una instrucción por un bloqueo. Es distinto del tiempo total de ejecución.",50,false],
  ["parametros-de-sesion-y-encoding","Parámetros de sesión y encoding","La conexión permite leer parámetros enviados por libpq; los ajustes de servidor se pueden consultar o cambiar con SQL cuando está permitido.",60,false],
  ["permisos-y-minimo-privilegio","Permisos y mínimo privilegio","Las consultas se ejecutan con los permisos del rol de conexión. Un usuario de reportes normalmente no necesita privilegios para modificar tablas.",70,false],
  ["logging","Logging","Psycopg utiliza logging de Python para eventos del controlador; el logger `psycopg.pool` permite observar eventos del pool.",80,false],
]);
group("analisis-de-datos/psycopg/avisos-y-notificaciones",[
  ["definicion","Avisos y notificaciones","PostgreSQL puede enviar avisos (mensajes diagnósticos) y notificaciones entre sesiones. Psycopg ofrece handlers y generadores para recibirlos.",10,false],
  ["add-notice-handler-y-remove-notice-handler","add_notice_handler y remove_notice_handler","El callback recibe un objeto Diagnostic durante el aviso. Debe copiar los datos necesarios dentro de la llamada.",20,false],
  ["listen-notify-y-notifies","LISTEN, NOTIFY y notifies","LISTEN suscribe una sesión a un canal; NOTIFY publica una notificación al confirmar. `notifies()` permite consumir los objetos Notify recibidos.",30,false],
  ["add-notify-handler-y-remove-notify-handler","add_notify_handler y remove_notify_handler","Un handler recibe las notificaciones cuando la conexión procesa mensajes del servidor durante sus operaciones. No funciona como listener en segundo plano por sí solo.",40,false],
]);
group("analisis-de-datos/psycopg/adaptacion-personalizada",[
  ["definicion","Adaptación personalizada","La adaptación se configura mediante registros de dumpers (Python a PostgreSQL) y loaders (PostgreSQL a Python). Se pueden ajustar por cursor, conexión o globalmente.",10,false],
  ["adaptersmap-y-alcance","AdaptersMap y alcance","`AdaptersMap` contiene asociaciones entre tipos Python, formatos y tipos PostgreSQL. Los contextos nuevos heredan configuración de su origen.",20,false],
  ["dumper-y-register-dumper","Dumper y register_dumper","Un Dumper define cómo enviar un objeto Python en un formato PostgreSQL. Se registra para una clase Python y, si hace falta, un OID.",30,false],
  ["loader-y-register-loader","Loader y register_loader","Un Loader transforma el valor recibido para un tipo PostgreSQL y formato determinado.",40,false],
  ["typeinfo-y-oid","TypeInfo y OID","`TypeInfo` describe un tipo PostgreSQL, incluido su OID (identificador interno) y el OID de su arreglo.",50,false],
  ["typesregistry","TypesRegistry","El registro de tipos permite localizar metadatos por nombre u OID. Los tipos personalizados pueden registrarse para que los adaptadores conozcan sus identificadores.",60,false],
  ["transformer-y-pyformat","Transformer y PyFormat","Transformer coordina la adaptación de los valores de una consulta; PyFormat distingue selección automática, texto y binario.",70,false],
  ["registro-de-tipos-personalizados","Registro de tipos personalizados","Los tipos personalizados pueden necesitar recuperar información del servidor y asociar sus adaptadores al contexto que los utiliza.",80,false],
]);
group("analisis-de-datos/psycopg/tipado-estatico",[
  ["definicion","Tipado estático","Psycopg ofrece anotaciones y genéricos para que herramientas como mypy o Pyright puedan comprobar los tipos de conexiones, cursores y filas.",10,false],
  ["fetchone-y-optional","fetchone y Optional","`fetchone()` puede devolver una fila o None. El tipado obliga a considerar que no haya resultados.",20,false],
  ["tipado-de-row-factories","Tipado de row factories","Las factories de fila pueden determinar el tipo genérico del cursor y el resultado inferido por el analizador.",30,false],
  ["genericos-de-pools-y-protocolos","Genéricos de pools y protocolos","Las clases genéricas de conexión y pool permiten conservar información de tipos. `psycopg.abc` contiene protocolos e interfaces para extensiones y composición.",40,false],
]);
group("analisis-de-datos/psycopg/libpq-y-api-de-bajo-nivel",[
  ["definicion","libpq y API de bajo nivel","`psycopg.pq` expone una interfaz cercana a libpq, la biblioteca cliente de PostgreSQL. Permite inspeccionar detalles del protocolo sin depender únicamente de la capa DB-API.",10,false],
  ["pgconn-y-connstatus","PGconn y ConnStatus","`conn.pgconn` es el objeto PGconn subyacente; ConnStatus describe el estado de la conexión.",20,false],
  ["pgresult-y-execstatus","PGresult y ExecStatus","PGresult representa una respuesta PostgreSQL. ExecStatus identifica el tipo de respuesta, y sus metadatos incluyen número de filas y columnas.",30,false],
  ["transactionstatus","TransactionStatus","Describe si la sesión está inactiva, ejecutando, dentro de una transacción, en error o en estado desconocido.",40,false],
  ["format-y-pipelinestatus","Format y PipelineStatus","Format representa formato texto/binario; PipelineStatus refleja el estado del modo pipeline.",50,false],
  ["pgcancel-y-pollingstatus","PGcancel y PollingStatus","PGcancel representa un mecanismo de cancelación de libpq; PollingStatus permite interpretar el avance de operaciones no bloqueantes, como una conexión en establecimiento.",60,false],
  ["fileno-y-wait","fileno y wait","`fileno()` devuelve el descriptor de conexión; `wait()` consume un generador de operaciones de E/S interno o de extensión hasta finalizarlo.",70,false],
  ["escaping","Escaping","La clase Escaping de libpq aplica reglas de escape a fragmentos y valores. Las capas `sql.Identifier()` y parámetros son preferibles para construir consultas.",80,false],
  ["capabilities","capabilities","El objeto `psycopg.capabilities` permite detectar características que dependen de la versión o implementación de libpq.",90,false],
]);
group("analisis-de-datos/psycopg/migracion-y-compatibilidad-especializada",[
  ["definicion","Migración y compatibilidad especializada","Psycopg 3 y Psycopg 2 comparten la idea de conexión y cursor, pero tienen diferencias relevantes de ciclo de vida, adaptación y protocolo.",10,false],
  ["contextos-y-binding-al-migrar","Contextos y binding al migrar","En Psycopg 3, el contexto de conexión cierra la sesión al salir, y los parámetros suelen vincularse en servidor. En Psycopg 2, el contexto de conexión no cerraba la sesión de esa forma.",20,false],
  ["callproc-y-procedimientos","callproc y procedimientos","Psycopg 3 no ofrece el método callproc de Psycopg 2. Se usa SQL: SELECT para funciones y CALL para procedimientos.",30,false],
  ["fechas-infinitas-y-cambios-de-adaptacion","Fechas infinitas y cambios de adaptación","PostgreSQL admite fechas fuera del rango de datetime y valores infinity. La conversión predeterminada de Psycopg 3 no los representa automáticamente como fechas Python finitas.",40,false],
  ["cockroachdb-y-crdb","CockroachDB y crdb","`psycopg.crdb` ofrece clases de conexión y ajustes específicos para CockroachDB, que implementa parte del protocolo PostgreSQL.",50,false],
  ["resolucion-dns-y-varios-hosts","Resolución DNS y varios hosts","libpq admite varias direcciones y hosts en conninfo. Psycopg también ofrece utilidades de resolución DNS para integraciones especializadas.",60,false],
]);
group("analisis-de-datos/psycopg/integracion-con-analisis-de-datos",[
  ["definicion","Integración con análisis de datos","Psycopg puede recuperar datos para pandas, NumPy, exportaciones y procesos ETL. La conexión y las transacciones se siguen gestionando en el controlador o en SQLAlchemy.",10,false],
  ["pandas-con-row-factory","pandas con row_factory","Las filas tipo diccionario pueden convertirse a DataFrame sin obtener los nombres de columnas por separado.",20,false],
  ["sqlalchemy-y-pandas-read-sql","SQLAlchemy y pandas.read_sql","SQLAlchemy proporciona el dialecto `postgresql+psycopg`; pandas puede usar su engine o conexión para consultar SQL.",30,false],
  ["csv-y-exportacion-de-resultados","CSV y exportación de resultados","Se pueden exportar filas a CSV con csv.writer o COPY. Para resultados pequeños, recuperar columnas y registros desde el cursor es suficiente.",40,false],
  ["excel-y-json","Excel y JSON","Pandas puede exportar resultados a Excel o JSON; la biblioteca estándar json también permite serializar objetos compatibles.",50,false],
  ["numpy-y-procesamiento-numerico","NumPy y procesamiento numérico","Las filas numéricas pueden transformarse en arrays de NumPy cuando el tipo y la precisión elegidos lo permitan.",60,false],
  ["etl-y-validacion","ETL y validación","Un flujo ETL extrae, transforma y carga datos. Antes de escribir, conviene validar campos, claves, tipos y duplicados.",70,false],
  ["automatizacion-de-reportes","Automatización de reportes","Un reporte repetible parametriza sus filtros, consulta datos, valida el resultado y exporta el resumen.",80,false],
]);
group("analisis-de-datos/pyspark/spark-session",[
  ["definicion","SparkSession","`SparkSession` es la entrada para crear DataFrames, leer datos y ejecutar Spark SQL.",10,false],
  ["sparkcontext","SparkContext","`SparkContext` comunica el driver con Spark Core y permite trabajar con RDDs en Spark clásico.",20,false],
  ["configuracion-y-ciclo-de-vida","Configuración y ciclo de vida","`builder.config()` establece opciones iniciales; `spark.conf` consulta o cambia opciones SQL modificables. `stop()` finaliza la sesión.",30,false],
  ["cerrar-la-sesion","Cerrar la sesión","`stop()` libera la sesión y, en Spark clásico, detiene el contexto subyacente.",40,false],
]);
group("analisis-de-datos/pyspark/arquitectura-y-ejecucion",[
  ["definicion","Arquitectura y ejecución","El driver coordina el trabajo y los executors ejecutan tareas sobre particiones. En un cluster, el gestor asigna recursos a la aplicación.",10,false],
  ["jobs-stages-y-tasks","Jobs, stages y tasks","Una acción puede generar uno o varios jobs; los jobs se dividen en stages y cada stage ejecuta tasks sobre particiones.",20,false],
  ["lazy-evaluation","Lazy evaluation","Una transformación describe trabajo; una acción solicita un resultado y desencadena su ejecución cuando es necesario.",30,false],
  ["dag-y-lineage","DAG y lineage","Spark representa las dependencias del procesamiento mediante un grafo dirigido sin ciclos (DAG); el lineage registra cómo reconstruir datos perdidos.",40,false],
  ["batch-y-streaming","Batch y streaming","Batch procesa datos acotados; streaming procesa entradas que siguen llegando usando consultas incrementales.",50,false],
]);
group("analisis-de-datos/pyspark/dataframe-y-esquema",[
  ["definicion","DataFrame y esquema","Un DataFrame es una colección distribuida de filas con columnas nombradas y tipos definidos.",10,false],
  ["createdataframe-y-row","createDataFrame y Row","`createDataFrame()` convierte registros de Python en un DataFrame; `Row` permite nombrar campos.",20,false],
  ["structtype-y-structfield","StructType y StructField","`StructType` describe el conjunto de campos; `StructField` define nombre, tipo y si admite NULL.",30,false],
  ["tipos-de-datos","Tipos de datos","Los tipos controlan qué operaciones son válidas y cómo se representan los valores: enteros, decimales, texto, booleanos, fechas y timestamps.",40,false],
  ["tipos-anidados","Tipos anidados","ArrayType guarda listas, MapType pares clave-valor y StructType registros con campos internos.",50,false],
  ["range-y-column","range y Column","`range()` crea una secuencia distribuida; `Column` representa una expresión que Spark evaluará sobre filas.",60,false],
  ["tipos-nulos-intervalos-y-tipos-definidos-por-usuario","Tipos nulos, intervalos y tipos definidos por usuario","NullType representa valores sin tipo concreto; los intervalos describen duración; UserDefinedType permite representar objetos de dominio con un tipo SQL subyacente.",70,false],
]);
group("analisis-de-datos/pyspark/inspeccion-y-acciones",[
  ["definicion","Inspección y acciones","Inspeccionar permite conocer el esquema, ejemplos de filas y tamaño de los datos sin traer necesariamente el dataset completo al driver.",10,false],
  ["columns-dtypes-y-schema","columns, dtypes y schema","Estas propiedades describen las columnas y sus tipos sin convertir las filas a Python.",20,false],
  ["count-first-head-y-take","count, first, head y take","`count()` cuenta filas; `first()`, `head()` y `take(n)` recuperan pocas filas como objetos Row.",30,false],
  ["collect-y-tolocaliterator","collect y toLocalIterator","`collect()` trae todas las filas al driver; `toLocalIterator()` permite consumirlas por particiones.",40,false],
  ["describe-y-summary","describe y summary","`describe()` resume count, mean, stddev, min y max; `summary()` admite estadísticas y percentiles adicionales.",50,false],
  ["isempty-y-samesemantics","isEmpty y sameSemantics","`isEmpty()` comprueba si hay filas; `sameSemantics()` compara planes lógicos de DataFrames, no garantiza equivalencia de todos los resultados posibles.",60,false],
]);
group("analisis-de-datos/pyspark/lectura-de-datos",[
  ["definicion","Lectura de datos","`spark.read` crea un lector batch; el formato y las opciones determinan cómo interpretar archivos o fuentes externas.",10,false],
  ["csv-y-opciones","CSV y opciones","`header`, `sep`, `inferSchema` y `mode` controlan encabezados, delimitadores, inferencia y registros mal formados.",20,false],
  ["json-y-texto","JSON y texto","`json()` interpreta JSON por línea por defecto; `text()` devuelve una columna value por línea.",30,false],
  ["parquet-y-orc","Parquet y ORC","Parquet y ORC son formatos columnares que conservan el esquema y permiten leer columnas selectivamente.",40,false],
  ["format-option-y-load","format, option y load","`format()` elige la fuente; `option()` añade parámetros y `load()` inicia la construcción de la lectura.",50,false],
  ["jdbc","JDBC","JDBC lee tablas de bases relacionales mediante un driver Java; se pueden configurar particiones y predicados.",60,false],
]);
group("analisis-de-datos/pyspark/seleccionar-y-modificar-columnas",[
  ["definicion","Seleccionar y modificar columnas","`select()` elige columnas o expresiones; `withColumn()` añade o reemplaza una columna sin modificar el DataFrame original.",10,false],
  ["col-lit-y-alias","col, lit y alias","`col()` referencia una columna; `lit()` construye una constante; `alias()` nombra el resultado.",20,false],
  ["selectexpr-y-expr","selectExpr y expr","Estas interfaces interpretan expresiones de Spark SQL dentro del DataFrame API.",30,false],
  ["withcolumn-y-withcolumns","withColumn y withColumns","Añaden o sustituyen columnas mediante expresiones; `withColumns` permite definir varias a la vez.",40,false],
  ["renombrar-y-eliminar","Renombrar y eliminar","`withColumnRenamed`, `withColumnsRenamed` y `drop` cambian las columnas del nuevo DataFrame.",50,false],
  ["transform","transform","`transform()` encadena una función que recibe y devuelve un DataFrame.",60,false],
]);
group("analisis-de-datos/pyspark/filtros",[
  ["definicion","Filtros","`filter()` y `where()` conservan filas cuya condición sea verdadera.",10,false],
  ["operadores-y-condiciones-compuestas","Operadores y condiciones compuestas","Usa ==, !=, >, >= y los demás comparadores; combina Columns con &, | y ~, colocando paréntesis.",20,false],
  ["isin-y-between","isin y between","`isin()` compara con una lista; `between()` incluye ambos límites.",30,false],
  ["like-rlike-y-texto","like, rlike y texto","`like()` usa % y _; `rlike()` usa expresiones regulares; `contains`, `startswith` y `endswith` buscan texto literal.",40,false],
  ["not-or-y-precedencia","NOT, OR y precedencia","`~` niega una expresión, `|` combina alternativas y `&` exige ambas; los paréntesis hacen explícita la precedencia.",50,false],
]);
group("analisis-de-datos/pyspark/ordenamiento-y-limites",[
  ["definicion","Ordenamiento y límites","`orderBy()` y `sort()` ordenan por una o varias expresiones; `limit()` limita la cantidad de filas.",10,false],
  ["asc-desc-y-desempate","ASC, DESC y desempate","Cada columna puede tener su propia dirección; una clave secundaria resuelve empates.",20,false],
  ["nulos-y-offset","Nulos y offset","`asc_nulls_last()` y `desc_nulls_first()` controlan nulos; `offset()` descarta las primeras n filas.",30,false],
]);
group("analisis-de-datos/pyspark/nulos-y-condicionales",[
  ["definicion","Valores nulos y condicionales","NULL representa un valor ausente; usa `isNull()` e `isNotNull()` para detectarlo y funciones condicionales para tratarlo.",10,false],
  ["fillna-dropna-y-replace","fillna, dropna y replace","`fillna` rellena nulos; `dropna` elimina filas según nulos; `replace` sustituye valores concretos.",20,false],
  ["coalesce-y-nullif","coalesce y nullif","`F.coalesce()` devuelve el primer valor no nulo; `F.nullif()` devuelve NULL cuando dos expresiones son iguales.",30,false],
  ["nan-y-eqnullsafe","NaN y eqNullSafe","NaN es un valor de punto flotante distinto de NULL; `isnan()` lo detecta. `eqNullSafe()` compara incluso dos nulos.",40,false],
  ["when-y-otherwise","when y otherwise","`when()` encadena condiciones como CASE WHEN; `otherwise()` define el valor si ninguna se cumple.",50,false],
  ["is-not-null-y-nullif","IS NOT NULL y NULLIF","`isNotNull` selecciona valores presentes; `nullif` convierte en NULL cuando se cumple la igualdad.",60,false],
]);
group("analisis-de-datos/pyspark/tipos-y-conversiones",[
  ["definicion","Tipos y conversiones","`cast()` convierte una Column al tipo solicitado. La conversión puede fallar cuando el valor no es válido para el tipo.",10,false],
  ["astype-y-try-cast","astype y try_cast","`astype()` es alias de cast; `try_cast()` devuelve NULL para conversiones inválidas admitidas en lugar de fallar.",20,false],
  ["coercion-ansi-y-sensibilidad-a-mayusculas","Coerción, ANSI y sensibilidad a mayúsculas","Spark puede convertir tipos implícitamente. ANSI controla errores aritméticos y conversiones; caseSensitive afecta resolución de nombres.",30,false],
]);
group("analisis-de-datos/pyspark/funciones-de-texto",[
  ["definicion","Funciones de texto","Las funciones de `pyspark.sql.functions` transforman columnas de texto sin bucles Python.",10,false],
  ["trim-lower-upper-e-initcap","trim, lower, upper e initcap","Normalizan espacios extremos o capitalización; ltrim y rtrim actúan sobre un extremo.",20,false],
  ["concat-concat-ws-substring-y-length","concat, concat_ws, substring y length","`concat` combina valores; `concat_ws` utiliza separador; `substring` extrae texto desde una posición basada en 1; `length` cuenta caracteres.",30,false],
  ["split-y-expresiones-regulares","split y expresiones regulares","`split` separa por un patrón regex; `regexp_replace` reemplaza coincidencias y `regexp_extract` extrae un grupo.",40,false],
  ["extraer-y-separar-campos","Extraer y separar campos","`substring` comienza en 1; `split` devuelve un array; regexp_extract devuelve texto del grupo indicado, o cadena vacía si no coincide.",50,false],
]);
group("analisis-de-datos/pyspark/funciones-numericas",[
  ["definicion","Funciones numéricas","Las expresiones aritméticas y funciones numéricas calculan columnas, como descuentos o diferencias.",10,false],
  ["round-y-bround","round y bround","`round` redondea HALF_UP; `bround` usa HALF_EVEN, que en empates elige el valor par.",20,false],
  ["abs-ceil-floor-y-matematicas","abs, ceil, floor y matemáticas","`abs` calcula magnitud; ceil y floor redondean a entero superior e inferior; pow, sqrt y log son operaciones matemáticas.",30,false],
  ["division-segura","División segura","`try_divide()` devuelve NULL si el divisor es cero; es útil para ratios con denominadores variables.",40,false],
]);
group("analisis-de-datos/pyspark/fechas-y-timestamps",[
  ["definicion","Fechas y timestamps","DateType representa fechas; TimestampType representa instantes interpretados según la zona horaria de sesión al mostrarlos.",10,false],
  ["parseo-y-formato","Parseo y formato","`to_date`, `to_timestamp` y `try_to_timestamp` convierten texto; `date_format` produce texto.",20,false],
  ["extraccion-de-componentes","Extracción de componentes","year, month, quarter, dayofmonth, dayofweek y weekofyear extraen partes de la fecha.",30,false],
  ["diferencias-y-desplazamientos","Diferencias y desplazamientos","`datediff(fin,inicio)` calcula días; date_add/date_sub desplazan días; add_months y months_between trabajan con meses.",40,false],
  ["trunc-date-trunc-y-last-day","trunc, date_trunc y last_day","`trunc` corta una fecha al inicio del periodo; `date_trunc` produce timestamp; `last_day` devuelve el último día del mes.",50,false],
  ["fecha-actual-y-zona-horaria","Fecha actual y zona horaria","current_date/current_timestamp se evalúan al ejecutar la consulta; la zona de sesión afecta timestamps. `from_utc_timestamp` y `to_utc_timestamp` convierten según zona.",60,false],
]);
group("analisis-de-datos/pyspark/agregacion",[
  ["definicion","Agregación","Una agregación resume muchas filas en uno o varios valores; `agg()` permite combinar funciones.",10,false],
  ["count-y-valores-distintos","COUNT y valores distintos","`count(\"*\")` cuenta filas; `count(\"coupon\")` omite NULL; `count_distinct()` (alias countDistinct) cuenta valores únicos no nulos.",20,false],
  ["sum-avg-min-y-max","SUM, AVG, MIN y MAX","Estas agregaciones suman, promedian o encuentran extremos; ignoran NULL.",30,false],
  ["agregacion-condicional-y-ratios","Agregación condicional y ratios","Combina `when` con `sum` o `count` para calcular métricas de un subconjunto sin perder el denominador total.",40,false],
  ["collect-list-y-collect-set","collect_list y collect_set","`collect_list` crea un array con los valores de un grupo; `collect_set` elimina repetidos.",50,false],
  ["estadistica-descriptiva","Estadística descriptiva","`stddev` y `variance` calculan dispersión muestral; `stddev_pop` y `var_pop` son poblacionales; `corr` y `covar_pop` estudian dos variables.",60,false],
  ["percentiles-y-aproximaciones","Percentiles y aproximaciones","`median()` calcula la mediana; `percentile_approx` aproxima cuantiles; `approx_count_distinct` estima cardinalidad.",70,false],
]);
group("analisis-de-datos/pyspark/group-by-y-having",[
  ["definicion","GROUP BY y HAVING","`groupBy()` divide filas por claves y `agg()` calcula valores por grupo. El resultado contiene una fila por combinación de claves.",10,false],
  ["varias-columnas","Varias columnas","Agrupar por varias columnas produce grupos por combinación, no un cálculo independiente para cada columna.",20,false],
  ["having-y-filtros","HAVING y filtros","En DataFrame API, filtrar después de agg equivale a HAVING; filtrar antes equivale a WHERE.",30,false],
  ["rollup-cube-y-groupingsets","rollup, cube y groupingSets","`rollup` calcula subtotales jerárquicos; `cube` genera todas las combinaciones de dimensiones; `groupingSets` elige combinaciones concretas.",40,false],
  ["groupingsets-y-cube","groupingSets y cube","`groupingSets()` (Spark 4.0+) permite pedir agrupaciones específicas; cube genera todas las combinaciones posibles de dimensiones.",50,false],
]);
group("analisis-de-datos/pyspark/valores-unicos-y-calidad",[
  ["definicion","Valores únicos y calidad","`distinct()` elimina filas repetidas completas; `dropDuplicates()` permite indicar las claves para detectar repetición.",10,false],
  ["detectar-duplicados","Detectar duplicados","Agrupa por la clave de negocio y filtra los conteos mayores a uno.",20,false],
  ["eliminar-duplicados-deterministicamente","Eliminar duplicados determinísticamente","`dropDuplicates([clave])` conserva un representante sin prometer cuál. Si importa cuál queda, usa `row_number` con un orden explícito.",30,false],
  ["validaciones","Validaciones","Comprueba nulos, rangos, unicidad y referencias entre tablas como reglas separadas.",40,false],
]);
group("analisis-de-datos/pyspark/join",[
  ["definicion","JOIN","`join()` combina filas de dos DataFrames según una condición o claves comunes.",10,false],
  ["condicion-y-alias","Condición y alias","Una condición Column permite comparar nombres distintos o varias expresiones; `alias()` desambigua referencias de ambos lados.",20,false],
  ["left-right-y-full","LEFT, RIGHT y FULL","LEFT conserva todo lo de la izquierda; RIGHT lo de la derecha; FULL ambas. Las columnas sin coincidencia se rellenan con NULL.",30,false],
  ["semi-y-anti-join","Semi y anti join","`left_semi` devuelve solo filas izquierdas con coincidencia; `left_anti` las que no coinciden. Ninguno añade columnas derechas.",40,false],
  ["cross-join-y-self-join","CROSS JOIN y self join","`crossJoin` forma el producto cartesiano; un self join une un DataFrame consigo mismo con alias distintos.",50,false],
  ["cardinalidad-y-joins-multiples","Cardinalidad y joins múltiples","Una relación 1:N repite campos del lado 1; N:M puede multiplicarlos aún más. Agrega a la granularidad correcta antes de sumar.",60,false],
  ["self-join","Self join","Un self join usa dos alias del mismo DataFrame para relacionar filas entre sí.",70,false],
  ["right-y-full-en-la-practica","RIGHT y FULL en la práctica","RIGHT es equivalente a LEFT intercambiando los lados; FULL conserva filas sin coincidencia de ambos lados.",80,false],
]);
group("analisis-de-datos/pyspark/operaciones-de-conjuntos",[
  ["definicion","Operaciones de conjuntos","Las operaciones de conjuntos combinan DataFrames con esquemas compatibles; pueden preservar o eliminar duplicados según el método.",10,false],
  ["unionbyname","unionByName","`unionByName()` alinea columnas por nombre en lugar de posición; allowMissingColumns completa campos ausentes con NULL.",20,false],
  ["intersect-intersectall-subtract-y-exceptall","intersect, intersectAll, subtract y exceptAll","intersect y subtract eliminan duplicados en el resultado; intersectAll y exceptAll respetan multiplicidades.",30,false],
]);
group("analisis-de-datos/pyspark/muestreo-y-estadisticas",[
  ["definicion","Muestreo y estadísticas de exploración","El muestreo permite explorar parte de los datos; las estadísticas aproximadas reducen coste para distribuciones grandes.",10,false],
  ["sampleby-y-randomsplit","sampleBy y randomSplit","sampleBy aplica fracciones por estrato; randomSplit divide aleatoriamente usando pesos normalizados.",20,false],
  ["approxquantile-e-iqr","approxQuantile e IQR","approxQuantile estima cuantiles; el rango intercuartílico es Q3−Q1 y permite construir límites de exploración de atípicos.",30,false],
  ["freqitems-y-crosstab","freqItems y crosstab","freqItems busca elementos frecuentes y puede incluir falsos positivos; crosstab construye una tabla de contingencia de dos columnas.",40,false],
]);
group("analisis-de-datos/pyspark/ventanas",[
  ["definicion","Ventanas","Una función de ventana calcula valores relacionados con otras filas sin reducirlas a una fila por grupo. `over()` recibe una especificación Window.",10,false],
  ["partition-by-y-order-by","PARTITION BY y ORDER BY","`Window.partitionBy()` separa ventanas por clave y `orderBy()` define el orden de cálculo dentro de cada una.",20,false],
  ["row-number-rank-y-dense-rank","ROW_NUMBER, RANK y DENSE_RANK","row_number numera filas; rank comparte rango con empates y salta puestos; dense_rank no salta puestos.",30,false],
  ["lag-y-lead","LAG y LEAD","`lag()` trae el valor anterior y `lead()` el siguiente según el orden de la ventana; se puede indicar distancia y valor por defecto.",40,false],
  ["rows-y-range","ROWS y RANGE","`rowsBetween()` usa posiciones físicas relativas; `rangeBetween()` usa valores de la expresión de ordenamiento.",50,false],
  ["first-last-y-valores-de-ventana","first, last y valores de ventana","`first_value` y `last_value` recuperan valores de los extremos del marco; `first` y `last` también existen como agregaciones.",60,false],
  ["ntile-percent-rank-y-cume-dist","NTILE, PERCENT_RANK y CUME_DIST","ntile distribuye filas en grupos numerados; percent_rank mide rango relativo; cume_dist mide proporción acumulada incluyendo empates.",70,false],
  ["top-n-por-grupo","Top N por grupo","Calcula una función de ranking dentro de cada clave y luego filtra el resultado.",80,false],
  ["promedios-moviles","Promedios móviles","Una ventana con marco deslizante permite calcular métricas sobre las últimas filas o un rango temporal.",90,false],
  ["rangebetween","rangeBetween","`rangeBetween` usa un rango de valores alrededor de la clave de ordenamiento, no una cantidad fija de filas. Los límites finitos requieren normalmente una sola expresión de orden numérica.",100,false],
  ["percent-rank-y-cume-dist","percent_rank y cume_dist","percent_rank calcula (rank−1)/(n−1), con 0 para una única fila; cume_dist cuenta filas hasta el valor actual inclusive y divide por n.",110,false],
]);
group("analisis-de-datos/pyspark/spark-sql",[
  ["definicion","Spark SQL","`spark.sql()` ejecuta consultas SQL y devuelve DataFrames, usando el mismo motor de expresiones y optimización que el DataFrame API.",10,false],
  ["vistas-temporales-y-globales","Vistas temporales y globales","`createOrReplaceTempView()` registra un nombre en la sesión; `createOrReplaceGlobalTempView()` comparte una vista dentro de la aplicación usando global_temp.",20,false],
  ["subconsultas-y-ctes","Subconsultas y CTEs","Una subconsulta usa el resultado de otra consulta; WITH nombra resultados lógicos dentro de una sentencia.",30,false],
  ["catalogo-y-metadatos","Catálogo y metadatos","`spark.catalog` permite consultar tablas, bases, vistas y caché; el catálogo resuelve nombres de objetos.",40,false],
]);
group("analisis-de-datos/pyspark/remodelacion",[
  ["definicion","Remodelación de datos","Pivot transforma valores de una columna en columnas; unpivot o melt convierte columnas de medida en filas.",10,false],
  ["unpivot-y-melt","Unpivot y melt","`unpivot()`/`melt()` convierten columnas de medidas compatibles en pares variable/valor conservando identificadores.",20,false],
]);
group("analisis-de-datos/pyspark/datos-anidados",[
  ["definicion","Arrays, maps y structs","Spark permite columnas anidadas con listas, diccionarios y registros. Las funciones nativas manipulan estas estructuras sin convertirlas a Python.",10,false],
  ["arrays-y-pertenencia","Arrays y pertenencia","`array`, `array_contains`, `size`, `array_distinct`, `array_sort` y operaciones de conjuntos trabajan sobre listas en columnas.",20,false],
  ["explode-explode-outer-y-posexplode","explode, explode_outer y posexplode","explode genera una fila por elemento; explode_outer conserva una fila nula cuando la colección está vacía o es NULL; posexplode añade posición.",30,false],
  ["struct-y-withfield","Struct y withField","`struct()` crea un registro; `Column.withField()` añade o sustituye un campo interno.",40,false],
  ["mapas-y-acceso-a-elementos","Mapas y acceso a elementos","create_map, map_from_arrays y map_from_entries construyen mapas; map_keys/map_values extraen colecciones; element_at obtiene un elemento.",50,false],
  ["operaciones-entre-arrays-y-maps","Operaciones entre arrays y maps","array_union, array_intersect y array_except comparan listas; flatten aplana listas; arrays_zip combina posiciones; map_concat une mapas.",60,false],
  ["higher-order-functions","Higher-order functions","`transform`, `filter`, `aggregate`, `exists` y `forall` expresan operaciones sobre arrays mediante lambdas de Column.",70,false],
  ["sequence","sequence","`sequence` construye arrays con valores consecutivos, incluidos los extremos.",80,false],
  ["filter-aggregate-exists-y-forall","filter, aggregate, exists y forall","Estas funciones evalúan expresiones sobre elementos de un array: seleccionan, acumulan o comprueban condiciones existenciales/universales.",90,false],
]);
group("analisis-de-datos/pyspark/json-y-otros-tipos",[
  ["definicion","JSON y otros tipos","`from_json` interpreta texto JSON usando un esquema; `to_json` serializa columnas anidadas a texto.",10,false],
  ["get-json-object-y-schema-of-json","get_json_object y schema_of_json","get_json_object extrae una ruta JSON como texto; schema_of_json infiere un esquema a partir de una muestra literal.",20,false],
  ["varianttype-e-intervalos","VariantType e intervalos","VariantType representa valores semiestructurados de esquema variable en Spark 4.x; los tipos de intervalo representan duraciones de calendario o tiempo.",30,false],
  ["binarios-codificacion-y-hashing","Binarios, codificación y hashing","encode/decode convierten texto y bytes; base64/unbase64 representan bytes como texto; hash, xxhash64, md5 y sha2 generan huellas.",40,false],
  ["serializar-y-consultar-json","Serializar y consultar JSON","`to_json` serializa un struct, map o array; `schema_of_json` devuelve un esquema DDL a partir de JSON literal.",50,false],
]);
group("analisis-de-datos/pyspark/escritura-de-datos",[
  ["definicion","Escritura de datos","`DataFrame.write` configura un escritor batch. El formato, destino y modo determinan cómo se guardan los datos.",10,false],
  ["formatos-y-modos","Formatos y modos","`append` añade, `overwrite` reemplaza, `ignore` omite si ya existe y `errorifexists` falla si existe. `format`, `option`, `save` configuran el escritor.",20,false],
  ["orc-avro-y-compresion","ORC, Avro y compresión","ORC y Parquet almacenan datos por columnas; Avro por registros. El codec de compresión es una opción del formato.",30,false],
  ["partitionby-bucketing-y-sorting","partitionBy, bucketing y sorting","`write.partitionBy` organiza archivos en directorios según valores; bucketBy distribuye en cubetas por hash y sortBy ordena dentro de cubetas en tablas compatibles.",40,false],
]);
group("analisis-de-datos/pyspark/tablas-y-catalogos",[
  ["definicion","Tablas y catálogos","Las tablas registradas en un catálogo tienen nombre, esquema y ubicación o proveedor; las gestionadas y externas difieren en quién controla los datos.",10,false],
  ["insertinto-y-saveastable","insertInto y saveAsTable","`insertInto` escribe en una tabla existente y resuelve columnas por posición; `saveAsTable` al añadir permite alinear por nombre.",20,false],
  ["dataframewriterv2","DataFrameWriterV2","`writeTo()` ofrece create, replace, createOrReplace, append y overwritePartitions para tablas y catálogos V2 que implementen esas operaciones.",30,false],
  ["merge-y-evolucion-de-esquema","MERGE y evolución de esquema","`mergeInto()` (Spark 4.0+) construye operaciones de actualización/inserción por condición; schema enforcement valida tipos y schema evolution permite cambios según el proveedor.",40,false],
  ["namespaces-y-mantenimiento","Namespaces y mantenimiento","Los namespaces agrupan tablas; listTables/tableExists consultan metadatos y refreshTable invalida datos y metadatos en caché de una tabla.",50,false],
]);
group("analisis-de-datos/pyspark/funciones-personalizadas",[
  ["definicion","Funciones personalizadas","Una UDF permite aplicar una función Python a valores de columnas cuando no hay una expresión nativa adecuada.",10,false],
  ["pandas-udf-y-arrow","Pandas UDF y Arrow","`pandas_udf` utiliza Series de pandas o iteradores de lotes; Arrow permite transferir datos en formato columnar.",20,false],
  ["applyinpandas-y-mapinpandas","applyInPandas y mapInPandas","`applyInPandas` llama una función por grupo después de agrupar; `mapInPandas` procesa un iterador de lotes de pandas.",30,false],
  ["udtf-y-tvf","UDTF y TVF","Las funciones tabulares devuelven filas, no un valor escalar. Una UDTF define lógica personalizada; una TVF expone operaciones tabulares como range.",40,false],
  ["serializacion-y-limites-de-udf","Serialización y límites de UDF","Spark serializa funciones y variables para enviarlas a procesos Python; CloudPickle y Arrow intervienen según API. Las UDF normales cruzan la frontera JVM/Python.",50,false],
  ["python-data-source-api","Python Data Source API","Permite registrar lectores/escritores personalizados en Python mediante DataSource, DataSourceReader y contratos de partición.",60,false],
  ["mapinpandas","mapInPandas","Procesa un iterador de DataFrames de pandas por lotes y devuelve otro iterador según un esquema explícito.",70,false],
]);
group("analisis-de-datos/pyspark/particiones-y-shuffle",[
  ["definicion","Particiones y shuffle","Una partición es una porción de datos procesable por una tarea. Shuffle redistribuye datos entre particiones, por ejemplo al agrupar o unir claves.",10,false],
  ["repartition-coalesce-y-repartitionbyrange","repartition, coalesce y repartitionByRange","`repartition` redistribuye normalmente mediante shuffle; `coalesce` reduce particiones sin shuffle completo; `repartitionByRange` distribuye según rangos aproximados.",20,false],
  ["narrow-y-wide-transformations","Narrow y wide transformations","Las transformaciones narrow dependen de pocas particiones de entrada, como filter; las wide necesitan redistribución, como groupBy global.",30,false],
  ["ids-de-particiones-y-filas","IDs de particiones y filas","`spark_partition_id()` identifica la partición en la ejecución; `monotonically_increasing_id()` produce IDs crecientes únicos dentro de su evaluación, no consecutivos.",40,false],
  ["data-skew-y-salting","Data skew y salting","Skew ocurre cuando unas claves concentran muchas filas y provocan tareas más lentas. Salting reparte claves calientes y exige una agregación posterior correcta.",50,false],
  ["coalesce-y-repartitionbyrange","coalesce y repartitionByRange","Coalesce reduce particiones con poca redistribución; repartitionByRange intenta distribuir valores de orden en rangos.",60,false],
]);
group("analisis-de-datos/pyspark/cache-y-checkpoint",[
  ["definicion","Caché y checkpoint","`cache()` y `persist()` permiten reutilizar datos calculados en memoria o disco; `unpersist()` los libera.",10,false],
  ["storage-levels","Storage levels","`persist()` permite elegir un StorageLevel; los niveles especifican memoria, disco y serialización según la API.",20,false],
  ["checkpoint-y-localcheckpoint","checkpoint y localCheckpoint","Checkpoint guarda un resultado para cortar el lineage; localCheckpoint usa almacenamiento local de executors y no ofrece igual tolerancia a fallos.",30,false],
]);
group("analisis-de-datos/pyspark/planes-y-optimizacion",[
  ["definicion","Planes y optimización","Catalyst analiza y optimiza consultas estructuradas y el plan físico indica cómo ejecutarlas. Tungsten agrupa técnicas internas de ejecución eficiente, memoria y generación de código.",10,false],
  ["estrategias-de-join-y-hints","Estrategias de JOIN y hints","Spark puede elegir broadcast hash join, sort-merge join o shuffled hash join. `broadcast()` y hints orientan el optimizador.",20,false],
  ["predicate-pushdown-y-pruning","Predicate pushdown y pruning","Pushdown intenta aplicar filtros en la fuente; column pruning lee solo columnas necesarias; partition pruning omite particiones de archivos irrelevantes.",30,false],
  ["aqe-estadisticas-y-coste","AQE, estadísticas y coste","Adaptive Query Execution modifica decisiones físicas con estadísticas de ejecución; CBO usa estadísticas de tablas. Dynamic partition pruning puede usar resultados de un join para omitir particiones.",40,false],
  ["small-files-y-tamano-de-particiones","Small files y tamaño de particiones","Muchos archivos diminutos elevan coste de metadatos y planificación; particiones muy grandes elevan memoria y duración por tarea.",50,false],
]);
group("analisis-de-datos/pyspark/recursos-y-observabilidad",[
  ["definicion","Recursos y observabilidad","Spark UI muestra jobs, stages, tasks, almacenamiento, SQL y executors; los logs completan el diagnóstico.",10,false],
  ["memoria-cores-y-asignacion-dinamica","Memoria, cores y asignación dinámica","Driver memory y executor memory controlan recursos distintos; cores determinan concurrencia de tasks; memory overhead contempla memoria externa al heap; dynamic allocation ajusta executors si el cluster lo permite.",20,false],
  ["spill-gc-y-oom","Spill, GC y OOM","Spill usa disco cuando estructuras de ejecución exceden memoria disponible; garbage collection recupera objetos JVM; OOM indica memoria insuficiente en un proceso.",30,false],
  ["retries-speculative-execution-y-event-logs","Retries, speculative execution y event logs","Spark puede reintentar tareas fallidas; la ejecución especulativa duplica tareas lentas bajo condiciones configuradas. Los event logs permiten revisar ejecuciones en History Server.",40,false],
  ["observation-y-observe","Observation y observe","`Observation` recoge agregados de un DataFrame batch durante una acción, sin construir una consulta separada para esas métricas.",50,false],
  ["profiling-y-errores","Profiling y errores","El profiling identifica coste CPU o memoria de código Python; los errores de análisis suelen indicar columnas o tipos incorrectos.",60,false],
]);
group("analisis-de-datos/pyspark/rdd-y-spark-core",[
  ["definicion","RDD y Spark Core","RDD es una colección distribuida e inmutable de objetos, con dependencias que permiten reconstruir particiones perdidas.",10,false],
  ["map-flatmap-y-filter","map, flatMap y filter","`map` transforma cada elemento en uno; `flatMap` produce cero o varios; `filter` conserva los que cumplen una condición.",20,false],
  ["reduce-reducebykey-y-aggregatebykey","reduce, reduceByKey y aggregateByKey","reduce combina elementos; reduceByKey combina valores de una clave; aggregateByKey admite acumuladores por clave de tipo distinto.",30,false],
  ["groupbykey-join-y-sortbykey","groupByKey, join y sortByKey","groupByKey reúne todos los valores de cada clave; join combina pares de claves; sortByKey ordena por clave.",40,false],
  ["mappartitions-y-foreachpartition","mapPartitions y foreachPartition","mapPartitions recibe un iterador por partición; foreachPartition ejecuta efectos secundarios por partición.",50,false],
  ["acciones-y-lectura-de-rdd","Acciones y lectura de RDD","`collect`, `count`, `take`, `first` y `foreach` son acciones; `textFile` construye RDD de líneas.",60,false],
  ["broadcast-variables-y-accumulators","Broadcast variables y accumulators","Una variable broadcast distribuye una copia de solo lectura; un accumulator recibe contribuciones de tareas y se consulta en driver.",70,false],
  ["lineage-y-checkpoint-de-rdd","Lineage y checkpoint de RDD","El lineage registra transformaciones para reconstruir particiones; checkpoint puede truncar ese historial en almacenamiento fiable.",80,false],
  ["accumulators","Accumulators","Los accumulators permiten acumular métricas desde tareas y leerlas en el driver. Las contribuciones pueden verse afectadas por cómo se reejecuta la lógica.",90,false],
]);
group("analisis-de-datos/pyspark/etl-y-modelado",[
  ["definicion","ETL y modelado","ETL extrae, transforma y carga datos; ELT carga primero y transforma en el sistema destino. Spark permite construir ambos flujos.",10,false],
  ["cargas-incrementales-e-idempotencia","Cargas incrementales e idempotencia","Una carga incremental procesa registros nuevos o modificados; una carga idempotente puede repetirse sin duplicar resultados.",20,false],
  ["hechos-dimensiones-y-esquema-estrella","Hechos, dimensiones y esquema estrella","La tabla de hechos guarda eventos a una granularidad; las dimensiones añaden atributos descriptivos. SCD tipo 1 reemplaza atributos; tipo 2 conserva versiones con vigencia.",30,false],
  ["bronze-silver-y-gold","Bronze, Silver y Gold","Bronze conserva datos crudos; Silver los limpia y valida; Gold publica métricas y entidades de consumo. Son convenciones arquitectónicas, no clases de PySpark.",40,false],
  ["data-lake-warehouse-y-lakehouse","Data Lake, Warehouse y Lakehouse","Un lake almacena datos en archivos; un warehouse ofrece datos gestionados para consulta; un lakehouse combina almacenamiento de lake con capacidades de tablas gestionadas. Delta Lake, Iceberg y Hudi son formatos o capas de tablas externas a Spark Core.",50,false],
  ["cohortes-retencion-y-metricas-temporales","Cohortes, retención y métricas temporales","Una cohorte agrupa entidades por fecha de inicio; retención mide actividad posterior. Funnels miden avance entre eventos definidos.",60,false],
]);
group("analisis-de-datos/pyspark/testing-y-depuracion",[
  ["definicion","Testing y depuración","Las pruebas de DataFrames comparan datos y esquema usando conjuntos pequeños con resultados conocidos. Las pruebas de integración comprueban fuentes y destinos reales de prueba.",10,false],
  ["assertschemaequal","assertSchemaEqual","Compara la estructura del esquema; algunas opciones permiten ignorar nulabilidad, nombres u orden según la versión.",20,false],
  ["reglas-de-negocio-y-regresion","Reglas de negocio y regresión","Una prueba de regresión protege comportamientos acordados frente a cambios; una validación de datos comprueba condiciones sobre una ejecución.",30,false],
  ["excepciones-y-compatibilidad","Excepciones y compatibilidad","PySparkException agrupa errores de PySpark; AnalysisException indica problemas de análisis, PythonException fallos de código Python remoto y StreamingQueryException fallos de streaming.",40,false],
]);
group("analisis-de-datos/pyspark/despliegue-y-ecosistema",[
  ["definicion","Despliegue y ecosistema","Spark puede ejecutarse localmente o en clusters gestionados por Standalone, YARN o Kubernetes. Plataformas como Databricks, EMR, Glue, Dataproc, Synapse y Fabric proporcionan entornos gestionados con restricciones propias.",10,false],
  ["spark-submit-y-dependencias","spark-submit y dependencias","spark-submit lanza aplicaciones y configura master, recursos, paquetes JVM y archivos Python. En modo cluster el driver se ejecuta en infraestructura del cluster según el gestor.",20,false],
  ["almacenamiento-distribuido","Almacenamiento distribuido","HDFS, S3, ADLS y GCS requieren conectores, credenciales y URIs adecuados. El catálogo y Hive Metastore gestionan metadatos, no necesariamente los datos físicos.",30,false],
  ["orquestacion-y-seguridad","Orquestación y seguridad","Airflow u otro orquestador programa dependencias, reintentos y monitoreo; Spark ejecuta transformaciones. Autenticación y permisos controlan acceso a recursos.",40,false],
]);
group("analisis-de-datos/pyspark/structured-streaming",[
  ["definicion","Structured Streaming","Structured Streaming procesa continuamente fuentes no acotadas utilizando operaciones DataFrame incrementales y un motor que normalmente ejecuta micro-batches.",10,false],
  ["readstream-writestream-y-triggers","readStream, writeStream y triggers","readStream declara fuente; writeStream configura destino, modo y trigger. availableNow procesa datos disponibles y termina si la fuente lo admite.",20,false],
  ["modos-de-salida","Modos de salida","append publica filas nuevas finalizadas; update publica filas modificadas; complete publica toda la tabla de resultados. No todas las combinaciones de operación y sink son compatibles.",30,false],
  ["fuentes-y-sinks-kafka-y-archivos","Fuentes y sinks: Kafka y archivos","Kafka proporciona mensajes con key, value y metadatos; los archivos permiten lectura incremental con esquema fijo. Los sinks escriben archivos, Kafka u otros destinos compatibles.",40,false],
  ["event-time-y-processing-time","Event time y processing time","Event time es cuándo sucedió el evento; processing time es cuándo Spark lo procesa. Las ventanas temporales suelen basarse en event time.",50,false],
  ["ventanas-tumbling-sliding-y-session","Ventanas tumbling, sliding y session","Tumbling usa intervalos fijos sin solapamiento; sliding permite solapamiento; session agrupa eventos separados por menos de un intervalo de inactividad.",60,false],
  ["watermarks-y-datos-tardios","Watermarks y datos tardíos","`withWatermark` establece un umbral basado en el tiempo de evento observado para acotar estado y permitir finalizar ciertas agregaciones.",70,false],
  ["deduplicacion-con-watermark","Deduplicación con watermark","`dropDuplicatesWithinWatermark()` elimina duplicados por claves dentro del horizonte de watermark; el estado no crece indefinidamente para eventos antiguos.",80,false],
  ["session-windows","Session windows","`session_window` crea grupos de eventos por intervalos de inactividad, con una duración de separación fija o derivada de una expresión.",90,false],
]);
group("analisis-de-datos/pyspark/estado-y-operacion-streaming",[
  ["definicion","Estado y operación de streaming","Las operaciones con estado mantienen información entre micro-batches; el checkpoint conserva progreso y estado necesario para recuperación según la consulta.",10,false],
  ["stream-static-y-stream-stream-joins","Stream-static y stream-stream joins","Una unión stream-static enriquece eventos con una tabla fija. Una stream-stream requiere mantener estado y, para acotarlo según el tipo de join, condiciones temporales y watermarks.",20,false],
  ["foreachbatch-e-idempotencia","foreachBatch e idempotencia","foreachBatch ejecuta una función por micro-batch con un DataFrame batch y batch_id. Permite destinos personalizados, incluyendo upsert.",30,false],
  ["control-y-monitoreo","Control y monitoreo","StreamingQuery expone isActive, lastProgress, recentProgress, status, awaitTermination, processAllAvailable y stop; StreamingQueryListener recibe eventos.",40,false],
  ["state-stores-y-estado-personalizado","State stores y estado personalizado","State stores mantienen datos por clave. `StatefulProcessor` con `transformWithStateInPandas()` implementa lógica de estado personalizada con ciclo de vida, temporizadores y estado tipado.",50,false],
]);
group("analisis-de-datos/pyspark/pandas-y-pandas-api-on-spark",[
  ["definicion","Pandas y pandas API on Spark","`toPandas()` materializa datos en pandas local; pandas API on Spark ofrece una interfaz similar a pandas sobre ejecución distribuida.",10,false],
  ["dataframe-series-e-index","DataFrame, Series e Index","La API pandas on Spark usa DataFrame, Series e Index (incluido MultiIndex), con semántica de alineación de índices. `pandas_api()` y `to_spark()` convierten entre APIs.",20,false],
  ["filtros-groupby-y-remodelacion","Filtros, groupby y remodelación","La API ofrece selección, asignación, groupby/agg, transform, pivot, melt, stack y unstack. Algunos comportamientos no son idénticos a pandas local.",30,false],
  ["series-temporales-y-rendimiento","Series temporales y rendimiento","resample, rolling y expanding permiten calcular por frecuencia o ventana; el coste depende del índice y del plan de Spark. get_option y set_option consultan o ajustan opciones.",40,false],
]);
group("analisis-de-datos/pyspark/spark-connect",[
  ["definicion","Spark Connect","Spark Connect separa cliente Python y servidor Spark mediante un protocolo remoto basado en gRPC y Protocol Buffers. El servidor ejecuta los planes de DataFrame.",10,false],
  ["sesiones-y-compatibilidad","Sesiones y compatibilidad","El servidor mantiene sesiones lógicas y catálogos; el cliente envía planes. La disponibilidad de métodos depende de las versiones del cliente y del servidor.",20,false],
]);
group("analisis-de-datos/pyspark/pipelines-declarativos",[
  ["definicion","Pipelines declarativos","Spark Declarative Pipelines (SDP) define datasets y dependencias como funciones, delegando al motor la planificación del flujo batch/streaming. En Apache Spark se incorpora en 4.1.",10,false],
  ["streaming-tables-temporary-views-y-flows","Streaming tables, temporary views y flows","Una streaming table recibe flujos incrementales; una materialized view deriva de una consulta batch; una temporary_view organiza cálculos internos. Un flow define escritura hacia un destino.",20,false],
  ["cli-y-validacion","CLI y validación","`spark-pipelines init`, `run` y `dry-run` inicializan, ejecutan o validan un proyecto SDP. La configuración fija código, catálogo y destinos.",30,false],
  ["vista-temporal-y-dependencias","Vista temporal y dependencias","Una temporary_view declara una consulta intermedia que puede reutilizarse en otros datasets del pipeline; no se publica como tabla persistente.",40,false],
]);
group("analisis-de-datos/pyspark/mllib-preparacion",[
  ["definicion","MLlib: preparación y pipelines","MLlib ofrece aprendizaje automático distribuido; la API principal utiliza DataFrames (`pyspark.ml`). Un Transformer transforma filas y un Estimator aprende un modelo con fit.",10,false],
  ["stringindexer-y-onehotencoder","StringIndexer y OneHotEncoder","StringIndexer convierte categorías en índices; OneHotEncoder crea vectores de indicadores. Ajusta ambos con entrenamiento y define tratamiento de categorías desconocidas.",20,false],
  ["escalamiento","Escalamiento","StandardScaler centra opcionalmente y escala por desviación estándar; MinMaxScaler lleva características a un intervalo (por defecto 0–1).",30,false],
  ["pipeline-estimator-y-transformer","Pipeline, Estimator y Transformer","Pipeline encadena etapas de preparación y entrenamiento; `fit()` ajusta estimadores y `transform()` aplica el PipelineModel resultante.",40,false],
]);
group("analisis-de-datos/pyspark/mllib-modelos",[
  ["definicion","MLlib: modelos y evaluación","Spark ML incluye algoritmos de regresión, clasificación y clustering. La elección depende del objetivo y de los datos, no de una función universal.",10,false],
  ["clasificacion-y-arboles","Clasificación y árboles","LogisticRegression, DecisionTreeClassifier, RandomForestClassifier y GBTClassifier aprenden clases. Hay variantes de regresión de varios de estos modelos.",20,false],
  ["clustering","Clustering","KMeans agrupa vectores por cercanía a centros; el identificador numérico de cluster no representa una jerarquía.",30,false],
  ["evaluadores-y-metricas","Evaluadores y métricas","RegressionEvaluator calcula RMSE/MAE/R²; BinaryClassificationEvaluator calcula AUC; MulticlassClassificationEvaluator admite accuracy y F1, entre otras métricas.",40,false],
  ["crossvalidator-y-trainvalidationsplit","CrossValidator y TrainValidationSplit","ParamGridBuilder construye combinaciones de hiperparámetros; CrossValidator usa varios folds y TrainValidationSplit una separación para validación.",50,false],
  ["guardar-y-cargar-modelos","Guardar y cargar modelos","Los modelos y PipelineModel pueden persistirse mediante write/save y recuperarse con load de la clase correspondiente.",60,false],
  ["ajuste-con-validacion-cruzada","Ajuste con validación cruzada","CrossValidator ejecuta entrenamiento y evaluación por folds y parámetros; TrainValidationSplit hace una sola división de validación.",70,false],
]);
group("analisis-de-datos/r/entorno-y-paquetes",[
  ["definicion","Entorno y paquetes","R interpreta código y devuelve objetos o resultados; una sesión conserva los objetos creados hasta que se elimina o reinicia.",10,"r-webr"],
  ["rstudio-y-proyectos","RStudio y proyectos","Un proyecto de RStudio organiza archivos y establece un directorio de trabajo asociado al proyecto.",20,"r-webr"],
  ["instalar-y-cargar-paquetes","Instalar y cargar paquetes","`install.packages()` instala una biblioteca; `library()` la carga para usar sus funciones en la sesión.",30,"r-webr"],
  ["namespace-y-ayuda","Namespace y ayuda","`::` accede a una función exportada de un paquete sin adjuntarlo; `?` abre su ayuda.",40,"r-webr"],
  ["versiones","Versiones","`R.version.string`, `packageVersion()` y `sessionInfo()` permiten registrar el entorno.",50,"r-webr"],
]);
group("analisis-de-datos/r/variables-y-operadores",[
  ["definicion","Variables y operadores","Una variable es un nombre asociado a un objeto; `<-` asigna un valor.",10,"r-webr"],
  ["asignacion-y-comentarios","Asignación y comentarios","`=` también puede asignar en muchos contextos; `#` inicia un comentario hasta el final de la línea.",20,"r-webr"],
  ["operadores-aritmeticos","Operadores aritméticos","`+`, `-`, `*`, `/`, `^`, `%%` y `%/%` calculan suma, resta, producto, división, potencia, resto y cociente entero.",30,"r-webr"],
  ["comparaciones","Comparaciones","`==`, `!=`, `<`, `<=`, `>` y `>=` devuelven valores lógicos.",40,"r-webr"],
  ["operadores-logicos","Operadores lógicos","`&`, `|` y `!` combinan o niegan condiciones elemento a elemento; `&&` y `||` evalúan condiciones escalares con cortocircuito.",50,"r-webr"],
]);
group("analisis-de-datos/r/tipos-de-datos",[
  ["definicion","Tipos de datos","R distingue el tipo interno de un objeto de su clase, que determina comportamientos como impresión y métodos.",10,"r-webr"],
  ["numeric-e-integer","Numeric e integer","Los doubles representan números de punto flotante; los integer se crean con sufijo `L`.",20,"r-webr"],
  ["character-y-logical","Character y logical","Character guarda cadenas; logical representa `TRUE`, `FALSE` y valores faltantes lógicos.",30,"r-webr"],
  ["conversion-y-coercion","Conversión y coerción","`as.numeric()`, `as.integer()`, `as.character()` y `as.logical()` convierten tipos; R también puede convertirlos automáticamente.",40,"r-webr"],
  ["date-y-posixct","Date y POSIXct","`Date` representa fechas; `POSIXct` instantes con hora y zona horaria.",50,"r-webr"],
]);
group("analisis-de-datos/r/vectores",[
  ["definicion","Vectores","Un vector atómico contiene elementos del mismo tipo. Es la unidad básica de cálculo de R.",10,"r-webr"],
  ["secuencias-y-repeticion","Secuencias y repetición","`:` y `seq()` generan secuencias; `rep()` repite valores.",20,"r-webr"],
  ["nombres-y-longitud","Nombres y longitud","`names()` asigna etiquetas a elementos; `length()` cuenta elementos.",30,"r-webr"],
  ["vectorizacion-y-reciclaje","Vectorización y reciclaje","Las operaciones vectorizadas actúan elemento a elemento; los vectores cortos pueden repetirse para alcanzar la longitud del largo.",40,"r-webr"],
]);
group("analisis-de-datos/r/listas-matrices-y-arrays",[
  ["definicion","Listas, matrices y arrays","Una lista puede contener objetos de tipos y longitudes diferentes. Una matriz y un array atómico organizan elementos homogéneos por dimensiones.",10,"r-webr"],
  ["matrices","Matrices","`matrix()` crea una estructura bidimensional; `nrow()`, `ncol()` y `dim()` inspeccionan dimensiones.",20,"r-webr"],
  ["arrays","Arrays","`array()` organiza datos en dos o más dimensiones; los índices siguen el orden de `dim`.",30,"r-webr"],
  ["algebra-matricial","Álgebra matricial","`*` multiplica elemento a elemento y `%*%` realiza producto matricial; `t()` transpone.",40,"r-webr"],
]);
group("analisis-de-datos/r/data-frames-y-tibbles",[
  ["definicion","Data frames y tibbles","Un data frame es una tabla de columnas con igual número de filas; un tibble es una variante con impresión y reglas de selección más consistentes.",10,"r-webr"],
  ["tibble-y-tribble","Tibble y tribble","`tibble()` crea columnas; `tribble()` permite escribir filas de una tabla pequeña.",20,"r-webr"],
  ["inspeccion-de-tablas","Inspección de tablas","`head()`, `tail()`, `str()`, `glimpse()`, `dim()` y `names()` permiten revisar datos antes de analizarlos.",30,"r-webr"],
]);
group("analisis-de-datos/r/indexacion",[
  ["definicion","Indexación","R usa índices desde 1 para extraer elementos, filas o columnas.",10,"r-webr"],
  ["indices-positivos-y-negativos","Índices positivos y negativos","Los índices positivos incluyen posiciones; los negativos las excluyen.",20,"r-webr"],
  ["indices-logicos","Índices lógicos","Un vector lógico selecciona las posiciones TRUE; NA puede producir una posición faltante.",30,"r-webr"],
  ["corchetes-dobles-y-dolar","Corchetes dobles y dólar","`[[ ]]` extrae un único componente; `$` accede por nombre; `[ ]` conserva una subestructura.",40,"r-webr"],
  ["filas-y-columnas","Filas y columnas","`tabla[filas, columnas]` selecciona ambos ejes; `drop = FALSE` conserva dimensiones en data frames base.",50,"r-webr"],
]);
group("analisis-de-datos/r/valores-faltantes",[
  ["definicion","Valores faltantes","`NA` representa un valor faltante; `NULL` representa ausencia de objeto o componente; `NaN` es un resultado numérico indefinido.",10,"r-webr"],
  ["na-nan-e-inf","NA, NaN e Inf","`is.na()` detecta NA y NaN; `is.nan()` solo NaN; `is.finite()` excluye NA, NaN e infinitos.",20,"r-webr"],
  ["eliminar-o-ignorar-na","Eliminar o ignorar NA","`na.omit()` elimina observaciones faltantes; `na.rm = TRUE` las excluye de una agregación compatible.",30,"r-webr"],
  ["null","NULL","`is.null()` comprueba ausencia de objeto; una asignación NULL a una columna puede eliminarla.",40,"r-webr"],
]);
group("analisis-de-datos/r/factores-y-categorias",[
  ["definicion","Factores y categorías","Un factor representa categorías con niveles definidos; un factor ordenado añade una relación de orden.",10,"r-webr"],
  ["factores-ordenados","Factores ordenados","`ordered()` representa categorías ordinales.",20,"r-webr"],
  ["forcats","forcats","`forcats` permite reordenar, renombrar y agrupar niveles.",30,"r-webr"],
]);
group("analisis-de-datos/r/condicionales-y-control-de-flujo",[
  ["definicion","Condicionales y control de flujo","`if` y `else` eligen qué instrucciones ejecutar según una condición de longitud uno.",10,"r-webr"],
  ["else-if-y-switch","else if y switch","`else if` prueba condiciones sucesivas; `switch()` selecciona alternativas por nombre o posición.",20,"r-webr"],
  ["ifelse-y-if-else","ifelse y if_else","`ifelse()` y `dplyr::if_else()` seleccionan un valor por elemento; `if_else()` controla tipos de salida con mayor rigor.",30,"r-webr"],
  ["for-y-while","for y while","`for` recorre elementos de una secuencia; `while` repite mientras se cumpla una condición.",40,"r-webr"],
  ["break-y-next","break y next","`break` termina un bucle; `next` salta a la siguiente iteración.",50,"r-webr"],
]);
group("analisis-de-datos/r/funciones-y-alcance",[
  ["definicion","Funciones y alcance","`function()` define una operación reutilizable con argumentos y un resultado. R devuelve la última expresión evaluada salvo retorno explícito.",10,"r-webr"],
  ["argumentos-y-valores-por-defecto","Argumentos y valores por defecto","Los parámetros pueden tener valores predeterminados; los argumentos nombrados permiten seleccionar qué parámetro modificar.",20,"r-webr"],
  ["return-y-funciones-anonimas","Return y funciones anónimas","`return()` termina una función devolviendo un objeto; una función anónima se crea sin asignarle nombre.",30,"r-webr"],
  ["environments-y-lexical-scoping","Environments y lexical scoping","Un entorno contiene asociaciones entre nombres y objetos. Las funciones buscan nombres libres en el entorno en que fueron definidas.",40,"r-webr"],
]);
group("analisis-de-datos/r/iteracion-funcional",[
  ["definicion","Iteración funcional","Las funciones de la familia apply y purrr aplican operaciones repetidas sobre estructuras sin escribir el bucle manualmente.",10,"r-webr"],
  ["apply","apply","`apply()` aplica una función a márgenes de una matriz o array.",20,"r-webr"],
  ["lapply-sapply-y-vapply","lapply, sapply y vapply","`sapply()` intenta simplificar una lista; `vapply()` exige un tipo de salida explícito.",30,"r-webr"],
  ["purrr-map","purrr::map","`map()` devuelve lista; `map_dbl()`, `map_chr()` y `map_int()` devuelven vectores del tipo indicado.",40,"r-webr"],
  ["reduce-filter-y-map","Reduce, Filter y Map","`Reduce()` combina elementos acumulativamente; `Filter()` selecciona por predicado; `Map()` aplica una función en paralelo y devuelve lista.",50,"r-webr"],
]);
group("analisis-de-datos/r/importacion-y-exportacion",[
  ["definicion","Importación y exportación","R lee archivos a objetos tabulares y exporta resultados a formatos intercambiables.",10,"r-webr"],
  ["csv-y-tipos-de-columnas","CSV y tipos de columnas","`read_csv()` admite `col_types`, `na` y `locale`; `read.csv()` es la alternativa base.",20,"r-webr"],
  ["excel","Excel","`readxl::read_excel()` lee hojas y rangos de un libro; writexl permite crearlos.",30,"r-webr"],
  ["json","JSON","`jsonlite::fromJSON()` convierte JSON en objetos R; `toJSON()` serializa objetos.",40,"r-webr"],
  ["exportar-csv-y-rds","Exportar CSV y RDS","`write_csv()` exporta tablas; `saveRDS()` y `readRDS()` guardan y recuperan un objeto con su clase.",50,"r-webr"],
]);
group("analisis-de-datos/r/pipes-y-dplyr",[
  ["definicion","Pipes y dplyr","El pipe `|>` pasa el resultado de una expresión a la siguiente función, normalmente como primer argumento.",10,"r-webr"],
  ["pipe-base-y-magrittr","Pipe base y magrittr","`|>` pertenece a R base; `%>%` es de magrittr y permite usar el marcador `.`.",20,"r-webr"],
  ["guardar-transformaciones","Guardar transformaciones","Los verbos de dplyr normalmente devuelven un nuevo objeto; para conservarlo se asigna a un nombre.",30,"r-webr"],
]);
group("analisis-de-datos/r/seleccion-de-columnas",[
  ["definicion","Selección de columnas","`select()` elige columnas de una tabla sin filtrar sus filas.",10,"r-webr"],
  ["excluir-y-seleccionar-por-patron","Excluir y seleccionar por patrón","`-`, `starts_with()`, `ends_with()`, `contains()` y `where()` seleccionan por exclusión, nombre o tipo.",20,"r-webr"],
  ["rename-y-relocate","rename y relocate","`rename()` cambia nombres; `relocate()` mueve columnas.",30,"r-webr"],
  ["all-of-y-any-of","all_of y any_of","`all_of()` exige que existan todos los nombres de un vector; `any_of()` ignora los ausentes.",40,"r-webr"],
]);
group("analisis-de-datos/r/filtrar-filas",[
  ["definicion","Filtrar filas","`filter()` conserva filas cuyas condiciones son TRUE; descarta FALSE y NA.",10,"r-webr"],
  ["and-or-y-not","AND, OR y NOT","Usa `&`, `|`, `!` o varias condiciones separadas por comas (AND).",20,"r-webr"],
  ["pertenencia-y-rangos","Pertenencia y rangos","`%in%` comprueba pertenencia; `between()` incluye ambos límites.",30,"r-webr"],
  ["filtrar-na","Filtrar NA","`is.na()` y `!is.na()` seleccionan faltantes y valores presentes.",40,"r-webr"],
]);
group("analisis-de-datos/r/ordenamiento-y-primeras-filas",[
  ["definicion","Ordenamiento y primeras filas","`arrange()` ordena filas; `desc()` invierte un criterio.",10,"r-webr"],
  ["slice-y-head","slice y head","`slice()` selecciona posiciones; `slice_head()` y `slice_tail()` conservan extremos.",20,"r-webr"],
  ["slice-max-y-slice-min","slice_max y slice_min","Seleccionan extremos según una columna; `with_ties` controla si se incluyen empates.",30,"r-webr"],
]);
group("analisis-de-datos/r/transformar-columnas",[
  ["definicion","Transformar columnas","`mutate()` añade o modifica columnas conservando las filas.",10,"r-webr"],
  ["case-when","case_when","`case_when()` clasifica con varias condiciones; gana la primera verdadera.",20,"r-webr"],
  ["across","across","`across()` aplica funciones a varias columnas dentro de mutate o summarise.",30,"r-webr"],
  ["transmute-y-pick","transmute y pick","`transmute()` devuelve principalmente las columnas creadas; `pick()` selecciona un conjunto dentro de un verbo.",40,"r-webr"],
]);
group("analisis-de-datos/r/funciones-de-texto",[
  ["definicion","Funciones de texto","R base y stringr permiten limpiar, comparar y extraer caracteres de cadenas.",10,"r-webr"],
  ["longitud-y-subcadenas","Longitud y subcadenas","`nchar()` y `str_length()` cuentan caracteres; `substr()` y `str_sub()` extraen posiciones.",20,"r-webr"],
  ["espacios-y-reemplazos","Espacios y reemplazos","`trimws()` o `str_trim()` eliminan espacios de los extremos; `str_squish()` normaliza espacios internos.",30,"r-webr"],
  ["concatenacion-y-separacion","Concatenación y separación","`paste()` y `str_c()` unen cadenas; `str_split()` devuelve una lista de fragmentos.",40,"r-webr"],
  ["expresiones-regulares","Expresiones regulares","Un patrón regex describe texto: `^` inicio, `$` final, `.` cualquier carácter, `+` una o más repeticiones.",50,"r-webr"],
  ["extraer-y-sustituir-patrones","Extraer y sustituir patrones","`str_extract()` devuelve la coincidencia; `str_replace_all()` sustituye todas las coincidencias.",60,"r-webr"],
]);
group("analisis-de-datos/r/funciones-numericas",[
  ["definicion","Funciones numéricas","Las funciones numéricas transforman cantidades sin cambiar su significado tabular.",10,"r-webr"],
  ["round-floor-y-ceiling","round, floor y ceiling","`round()` aproxima al número de decimales indicado; `floor()` y `ceiling()` aproximan hacia abajo y arriba.",20,"r-webr"],
  ["abs-log-y-sqrt","abs, log y sqrt","`abs()` calcula magnitud; `log()` logaritmo natural por defecto; `sqrt()` raíz cuadrada.",30,"r-webr"],
  ["division-y-porcentajes","División y porcentajes","Una proporción divide una parte entre un total; la división por cero puede producir Inf o NaN.",40,"r-webr"],
]);
group("analisis-de-datos/r/fechas-y-horas",[
  ["definicion","Fechas y horas","Las fechas permiten ordenar eventos, calcular intervalos y agrupar por periodos.",10,"r-webr"],
  ["parsear-y-extraer-componentes","Parsear y extraer componentes","`ymd()`, `dmy()`, `year()`, `month()` y `day()` son funciones de lubridate para interpretar o extraer partes.",20,"r-webr"],
  ["agrupar-por-periodos","Agrupar por periodos","`floor_date()` aproxima al inicio de un periodo; `format()` representa fechas como texto.",30,"r-webr"],
  ["diferencias-e-intervalos","Diferencias e intervalos","Restar fechas o usar `difftime()` mide tiempo; lubridate distingue duraciones, periodos e intervalos.",40,"r-webr"],
  ["sumar-fechas-y-zonas-horarias","Sumar fechas y zonas horarias","`days()`, `months()` y `%m+%` realizan aritmética de calendario; `with_tz()` cambia la representación de un instante.",50,"r-webr"],
]);
group("analisis-de-datos/r/agregaciones",[
  ["definicion","Agregaciones","Una agregación reduce varios valores a un resultado, como suma, promedio o conteo.",10,"r-webr"],
  ["conteos","Conteos","`nrow()` cuenta filas, `length()` elementos, `sum(!is.na(x))` valores presentes y `n_distinct()` valores diferentes.",20,"r-webr"],
  ["suma-media-y-extremos","Suma, media y extremos","`sum()`, `mean()`, `min()`, `max()` calculan distintos resúmenes de un vector.",30,"r-webr"],
  ["agregacion-condicional","Agregación condicional","Se puede filtrar antes de sumar o usar una condición dentro de una agregación.",40,"r-webr"],
]);
group("analisis-de-datos/r/agrupar-y-resumir",[
  ["definicion","Agrupar y resumir","`group_by()` define grupos; `summarise()` reduce cada grupo a una fila de resumen.",10,"r-webr"],
  ["varias-agregaciones-y-count","Varias agregaciones y count","`summarise()` permite varios cálculos; `n()` cuenta filas del grupo y `count()` combina agrupación y conteo.",20,"r-webr"],
  ["agrupar-varias-columnas","Agrupar varias columnas","La combinación de valores define cada grupo; `ungroup()` elimina agrupación residual.",30,"r-webr"],
  ["filtrar-antes-y-despues","Filtrar antes y después","`filter()` antes de summarise filtra filas originales; después filtra los resultados agregados.",40,"r-webr"],
  ["agregacion-por-operacion-y-reframe","Agregación por operación y reframe","`.by` agrupa solo para una operación; `reframe()` permite devolver varias filas por grupo.",50,"r-webr"],
]);
group("analisis-de-datos/r/valores-unicos-y-duplicados",[
  ["definicion","Valores únicos y duplicados","`distinct()` conserva filas únicas según las columnas elegidas; `duplicated()` señala repeticiones.",10,"r-webr"],
  ["detectar-duplicados","Detectar duplicados","Un conteo por clave seguido de un filtro identifica claves repetidas.",20,"r-webr"],
  ["conservar-una-fila-por-clave","Conservar una fila por clave","`distinct(clave, .keep_all = TRUE)` mantiene la primera fila por clave.",30,"r-webr"],
]);
group("analisis-de-datos/r/joins",[
  ["definicion","Joins","Un join combina tablas mediante claves relacionadas. `inner_join()` conserva coincidencias de ambas tablas.",10,"r-webr"],
  ["left-join-right-join-y-full-join","left_join, right_join y full_join","Conservan respectivamente las filas de la izquierda, derecha o ambas aunque no tengan coincidencia.",20,"r-webr"],
  ["semi-join-y-anti-join","semi_join y anti_join","`semi_join()` conserva filas con coincidencia sin añadir columnas; `anti_join()` conserva las que no coinciden.",30,"r-webr"],
  ["cardinalidad-y-claves-multiples","Cardinalidad y claves múltiples","Las relaciones 1:1, 1:N y N:M determinan cuántas filas produce una unión. `relationship` permite exigir una relación esperada.",40,"r-webr"],
  ["unir-varias-tablas","Unir varias tablas","Se pueden encadenar joins; cada paso cambia las columnas y puede cambiar el número de filas.",50,"r-webr"],
  ["merge-y-cross-join","merge y cross_join","`merge()` es la unión de base R; `cross_join()` genera todas las combinaciones de filas. Un self join une una tabla consigo misma.",60,"r-webr"],
]);
group("analisis-de-datos/r/combinar-tablas-y-conjuntos",[
  ["definicion","Combinar tablas y conjuntos","`bind_rows()` apila filas por nombre de columna; `bind_cols()` coloca columnas lado a lado por posición.",10,"r-webr"],
  ["operaciones-de-conjuntos","Operaciones de conjuntos","`union()`, `intersect()` y `setdiff()` combinan, intersectan o restan conjuntos, eliminando duplicados.",20,"r-webr"],
]);
group("analisis-de-datos/r/reestructurar-datos-con-tidyr",[
  ["definicion","Reestructurar datos con tidyr","En datos ordenados (tidy data), cada variable es una columna y cada observación una fila; tidyr cambia la estructura para conseguirlo.",10,"r-webr"],
  ["pivot-wider","pivot_wider","`pivot_wider()` convierte valores de una columna en encabezados y otra columna en celdas.",20,"r-webr"],
  ["separar-y-unir-columnas","Separar y unir columnas","`separate_wider_delim()` divide cadenas delimitadas; `unite()` combina columnas.",30,"r-webr"],
  ["columnas-lista-y-unnest","Columnas lista y unnest","Una list-column contiene objetos por fila; `unnest_longer()` expande sus elementos en nuevas filas.",40,"r-webr"],
]);
group("analisis-de-datos/r/limpieza-y-calidad-de-datos",[
  ["definicion","Limpieza y calidad de datos","Limpiar datos significa corregir representaciones y tratar inconsistencias con reglas explícitas, preservando el significado original.",10,"r-webr"],
  ["coalesce-y-replace-na","coalesce y replace_na","`coalesce()` toma el primer valor no faltante por posición; `replace_na()` sustituye faltantes con valores elegidos.",20,"r-webr"],
  ["na-if-drop-na-y-fill","na_if, drop_na y fill","`na_if()` transforma un valor específico en NA; `drop_na()` elimina filas; `fill()` propaga valores vecinos por orden.",30,"r-webr"],
  ["complete","complete","`complete()` hace explícitas combinaciones ausentes de variables; puede rellenarlas con valores indicados.",40,"r-webr"],
  ["validacion-de-esquema-y-claves","Validación de esquema y claves","`stopifnot()` permite comprobar condiciones; la unicidad y la integridad referencial son reglas verificables.",50,"r-webr"],
  ["outliers","Outliers","Un valor extremo puede ser un error o un evento real; el rango intercuartílico permite marcar candidatos a revisión.",60,"r-webr"],
]);
group("analisis-de-datos/r/funciones-de-ventana",[
  ["definicion","Funciones de ventana","Las operaciones de ventana calculan valores usando otras filas sin reducir la tabla. Con dplyr se suelen combinar `mutate()`, orden y agrupación.",10,"r-webr"],
  ["row-number-min-rank-y-dense-rank","row_number, min_rank y dense_rank","`row_number()` asigna posiciones únicas; `min_rank()` conserva empates con saltos; `dense_rank()` conserva empates sin saltos.",20,"r-webr"],
  ["lag-y-lead","lag y lead","`lag()` recupera valores previos; `lead()` siguientes, según orden actual o `order_by`.",30,"r-webr"],
  ["acumulados","Acumulados","`cumsum()`, `cummean()`, `cummin()` y `cummax()` mantienen el resultado acumulado por posición.",40,"r-webr"],
  ["ventanas-por-grupo","Ventanas por grupo","`group_by()` antes de mutate reinicia cálculos dentro de cada grupo.",50,"r-webr"],
  ["promedios-moviles","Promedios móviles","Una ventana móvil usa un subconjunto de observaciones cercanas; `slider::slide_dbl()` permite definir cuántas anteriores y posteriores.",60,"r-webr"],
]);
group("analisis-de-datos/r/estadistica-descriptiva",[
  ["definicion","Estadística descriptiva","Resume la distribución de una variable mediante tendencia central, dispersión y posición.",10,"r-webr"],
  ["media-mediana-y-moda","Media, mediana y moda","`mean()` y `median()` calculan media y mediana; la moda estadística es el valor más frecuente.",20,"r-webr"],
  ["varianza-y-desviacion-estandar","Varianza y desviación estándar","`var()` y `sd()` estiman dispersión muestral usando denominador n−1.",30,"r-webr"],
  ["cuantiles-y-percentiles","Cuantiles y percentiles","`quantile()` estima puntos de corte de una distribución; `IQR()` calcula Q3−Q1.",40,"r-webr"],
  ["frecuencias-y-proporciones","Frecuencias y proporciones","`table()` cuenta categorías y `prop.table()` convierte conteos en proporciones.",50,"r-webr"],
  ["correlacion-y-covarianza","Correlación y covarianza","`cor()` mide asociación lineal (Pearson) o monotónica (Spearman); `cov()` estima covarianza.",60,"r-webr"],
]);
group("analisis-de-datos/r/visualizacion-con-ggplot2",[
  ["definicion","Visualización con ggplot2","ggplot2 construye gráficos por capas: datos, mapeos estéticos (`aes()`) y geometrías (`geom_*`).",10,"r-webr"],
  ["barras-y-conteos","Barras y conteos","`geom_bar()` cuenta filas por categoría; `geom_col()` utiliza valores ya calculados.",20,"r-webr"],
  ["lineas-y-series-temporales","Líneas y series temporales","`geom_line()` conecta observaciones según x; `group` define series independientes.",30,"r-webr"],
  ["histogramas-y-boxplots","Histogramas y boxplots","`geom_histogram()` divide valores numéricos en intervalos; `geom_boxplot()` muestra mediana, cuartiles y valores extremos.",40,"r-webr"],
  ["dispersion-y-ajuste","Dispersión y ajuste","`geom_point()` muestra pares numéricos; `geom_smooth()` añade un ajuste.",50,"r-webr"],
  ["facetas-escalas-y-temas","Facetas, escalas y temas","`facet_wrap()` divide en paneles; `scale_*()`, `labs()` y `theme_*()` ajustan ejes, etiquetas y apariencia.",60,"r-webr"],
  ["guardar-graficos","Guardar gráficos","`ggsave()` escribe un gráfico a un archivo con tamaño y resolución especificados.",70,"r-webr"],
]);
group("analisis-de-datos/r/probabilidad-y-muestreo",[
  ["definicion","Probabilidad y muestreo","Una distribución describe los valores posibles de una variable aleatoria y sus probabilidades. R ofrece funciones d, p, q y r para densidad o masa, acumulada, cuantiles y simulación.",10,"r-webr"],
  ["distribuciones-discretas","Distribuciones discretas","La binomial modela éxitos en ensayos independientes de probabilidad fija; Poisson modela conteos bajo ciertas hipótesis.",20,"r-webr"],
  ["muestreo-y-semillas","Muestreo y semillas","`sample()` selecciona elementos con o sin reemplazo; `set.seed()` fija el estado inicial del generador aleatorio.",30,"r-webr"],
  ["bootstrap","Bootstrap","El bootstrap estima variabilidad remuestreando con reemplazo las observaciones disponibles.",40,"r-webr"],
]);
group("analisis-de-datos/r/estadistica-inferencial",[
  ["definicion","Estadística inferencial","La inferencia usa una muestra y supuestos para estimar parámetros o contrastar hipótesis de una población.",10,"r-webr"],
  ["intervalos-de-confianza","Intervalos de confianza","Un intervalo de confianza cuantifica la incertidumbre de una estimación mediante un procedimiento con cobertura nominal.",20,"r-webr"],
  ["pruebas-t","Pruebas t","`t.test()` compara medias; Welch es la opción independiente por defecto, y `paired = TRUE` compara diferencias emparejadas.",30,"r-webr"],
  ["chi-cuadrada-y-fisher","Chi-cuadrada y Fisher","`chisq.test()` contrasta independencia en tablas de contingencia; `fisher.test()` ofrece una prueba exacta útil con conteos pequeños.",40,"r-webr"],
  ["anova","ANOVA","`aov()` ajusta un modelo de análisis de varianza para comparar medias entre grupos.",50,"r-webr"],
  ["pruebas-no-parametricas","Pruebas no paramétricas","`wilcox.test()` y `kruskal.test()` usan rangos para contrastar distribuciones bajo sus respectivos supuestos.",60,"r-webr"],
]);
group("analisis-de-datos/r/experimentos-y-pruebas-a-b",[
  ["definicion","Experimentos y pruebas A/B","Un experimento A/B compara variantes con asignación aleatoria y una métrica definida antes de analizar resultados.",10,"r-webr"],
  ["diferencia-absoluta-y-lift","Diferencia absoluta y lift","La diferencia de tasas mide puntos porcentuales; el lift relativo divide el cambio por la tasa de referencia.",20,"r-webr"],
  ["contraste-de-proporciones","Contraste de proporciones","`prop.test()` compara proporciones y devuelve estimación, intervalo y valor p.",30,"r-webr"],
  ["potencia-y-tamano-de-muestra","Potencia y tamaño de muestra","`power.prop.test()` estima tamaño por grupo para detectar una diferencia de proporciones con potencia y nivel especificados.",40,"r-webr"],
]);
group("analisis-de-datos/r/metricas-de-negocio",[
  ["definicion","Métricas de negocio","Un KPI mide un objetivo de negocio mediante una definición explícita de numerador, denominador, unidad y periodo.",10,"r-webr"],
  ["tasas-y-segmentacion","Tasas y segmentación","Una tasa compara una parte con su población de referencia; segmentar repite la definición por grupo.",20,"r-webr"],
  ["crecimiento-entre-periodos","Crecimiento entre periodos","El crecimiento relativo compara el valor actual con el anterior, dividiendo la diferencia por el anterior.",30,"r-webr"],
  ["cohortes-y-retencion","Cohortes y retención","Una cohorte agrupa clientes por fecha de inicio; la retención mide qué proporción sigue activa en un periodo posterior.",40,"r-webr"],
  ["funnel-de-conversion","Funnel de conversión","Un funnel mide el paso entre etapas ordenadas y exige una regla para identificar usuarios que completaron cada paso.",50,"r-webr"],
]);
group("analisis-de-datos/r/regresion-y-modelos-estadisticos",[
  ["definicion","Regresión y modelos estadísticos","Un modelo relaciona una respuesta con variables explicativas bajo supuestos explícitos. En R, la fórmula `y ~ x` describe esa relación.",10,"r-webr"],
  ["regresion-multiple-e-interacciones","Regresión múltiple e interacciones","`lm(y ~ x1 + x2)` añade predictores; `x1 * x2` incluye efectos principales e interacción.",20,"r-webr"],
  ["prediccion-y-residuos","Predicción y residuos","`predict()` calcula valores ajustados o para nuevos datos; `residuals()` devuelve observado menos ajustado en lm.",30,"r-webr"],
  ["regresion-logistica-y-glm","Regresión logística y GLM","`glm(..., family = binomial())` ajusta una respuesta binaria mediante un enlace logit por defecto.",40,"r-webr"],
  ["resultados-con-broom","Resultados con broom","`tidy()` convierte coeficientes a tabla; `glance()` resume el modelo; `augment()` añade predicciones y residuos.",50,"r-webr"],
]);
group("analisis-de-datos/r/bases-de-datos-y-sql",[
  ["definicion","Bases de datos y SQL","DBI proporciona una interfaz para conexiones y consultas; un controlador como RSQLite, RMariaDB o RPostgres implementa el acceso al motor.",10,"r-webr"],
  ["consultas-parametrizadas","Consultas parametrizadas","Los parámetros de DBI separan los valores de la sentencia SQL y evitan concatenar texto de entrada directamente.",20,"r-webr"],
  ["dbplyr-y-evaluacion-diferida","dbplyr y evaluación diferida","`tbl()` sobre una conexión representa una tabla remota; dbplyr traduce verbos a SQL y ejecuta al solicitar resultados.",30,"r-webr"],
  ["transacciones-y-escritura","Transacciones y escritura","`dbExecute()` ejecuta sentencias de modificación; `dbWithTransaction()` confirma si se completa el bloque y revierte si falla.",40,"r-webr"],
]);
group("analisis-de-datos/r/apis-y-automatizacion",[
  ["definicion","APIs y automatización","Una API HTTP intercambia solicitudes y respuestas; httr2 construye y ejecuta solicitudes, y jsonlite interpreta contenido JSON.",10,"r-webr"],
  ["autenticacion-y-respuestas","Autenticación y respuestas","`req_auth_bearer_token()` adjunta un token; `req_perform()` ejecuta; `resp_body_json()` interpreta una respuesta JSON.",20,"r-webr"],
  ["paginacion-y-reintentos","Paginación y reintentos","Muchas APIs entregan datos por páginas; la estrategia de avance depende de su contrato. `req_retry()` configura reintentos.",30,"r-webr"],
  ["procesar-archivos-por-lotes","Procesar archivos por lotes","`list.files()` localiza archivos y funciones de iteración procesan cada uno.",40,"r-webr"],
]);
group("analisis-de-datos/r/reportes-reproducibles",[
  ["definicion","Reportes reproducibles","Quarto y R Markdown combinan texto, código y resultados en documentos que se pueden regenerar.",10,"r-webr"],
  ["quarto-y-r-markdown","Quarto y R Markdown","Un archivo `.qmd` o `.Rmd` contiene bloques de código R; el motor ejecuta esos bloques durante el renderizado.",20,"r-webr"],
  ["semillas-y-dependencias","Semillas y dependencias","`renv` registra versiones de dependencias en un archivo de bloqueo, permitiendo restaurarlas posteriormente.",30,"r-webr"],
  ["control-de-versiones-y-pipelines","Control de versiones y pipelines","Git registra cambios de archivos; targets ejecuta etapas según dependencias y resultados previamente calculados.",40,"r-webr"],
]);
group("analisis-de-datos/r/dashboards-y-aplicaciones",[
  ["definicion","Dashboards y aplicaciones","Shiny conecta entradas de usuario con resultados reactivos en aplicaciones web de R.",10,"r-webr"],
  ["reactivos-y-salidas","Reactivos y salidas","`reactive()` define un cálculo que se puede reutilizar en múltiples salidas; `renderPlot()` y `renderTable()` generan salidas visibles.",20,"r-webr"],
  ["dashboards-de-reportes","Dashboards de reportes","Quarto dashboards y flexdashboard organizan tablas, gráficos e indicadores en una interfaz de reporte.",30,"r-webr"],
]);
group("analisis-de-datos/r/series-temporales-y-pronosticos",[
  ["definicion","Series temporales y pronósticos","Una serie temporal ordena observaciones en el tiempo; `ts()` representa series regulares con frecuencia conocida.",10,"r-webr"],
  ["tendencia-y-estacionalidad","Tendencia y estacionalidad","La tendencia describe cambio persistente; la estacionalidad describe patrones que se repiten con una frecuencia.",20,"r-webr"],
  ["pronostico-y-evaluacion-temporal","Pronóstico y evaluación temporal","Un pronóstico estima valores futuros; modelos ETS y ARIMA representan patrones temporales distintos.",30,"r-webr"],
  ["zoo-xts-y-tsibble","zoo, xts y tsibble","Estos paquetes representan observaciones indexadas por tiempo; tsibble explicita índice y claves.",40,"r-webr"],
]);
group("analisis-de-datos/r/machine-learning-y-evaluacion",[
  ["definicion","Machine learning y evaluación","El aprendizaje automático ajusta reglas a datos para predecir o descubrir patrones. La evaluación debe realizarse sobre observaciones no usadas para ajustar el modelo.",10,"r-webr"],
  ["regresion-y-metricas","Regresión y métricas","MAE mide error absoluto medio; RMSE penaliza más los errores grandes; R² describe ajuste según la definición utilizada.",20,"r-webr"],
  ["clasificacion-y-metricas","Clasificación y métricas","Una clasificación predice categorías. Exactitud, precisión, recall, F1 y ROC AUC capturan aspectos distintos del rendimiento.",30,"r-webr"],
  ["arboles-y-random-forest","Árboles y random forest","Un árbol divide observaciones mediante reglas; random forest combina muchos árboles para estabilizar predicciones.",40,"r-webr"],
  ["clustering","Clustering","El clustering agrupa observaciones sin una etiqueta objetivo; k-means minimiza distancias cuadráticas a centros.",50,"r-webr"],
  ["validacion-cruzada-y-tuning","Validación cruzada y tuning","La validación cruzada separa varias particiones de entrenamiento y evaluación; el tuning elige hiperparámetros usando solo datos de entrenamiento.",60,"r-webr"],
  ["tidymodels-y-caret","tidymodels y caret","tidymodels separa recetas, especificación de modelo, workflows y evaluación; caret ofrece otra interfaz para entrenar y validar modelos.",70,"r-webr"],
]);
group("analisis-de-datos/r/evaluacion-de-expresiones-y-objetos",[
  ["definicion","Evaluación de expresiones y objetos","R permite que una función reciba expresiones sin evaluarlas inmediatamente. dplyr usa data masking para interpretar nombres de columnas dentro de verbos.",10,"r-webr"],
  ["tidy-evaluation","Tidy evaluation","`{{ }}` permite pasar un argumento de columna a un verbo de tidyverse; `enquo()` captura una expresión y su entorno.",20,"r-webr"],
  ["s3","S3","S3 despacha métodos según la clase del objeto mediante funciones genéricas como `print()` o `summary()`.",30,"r-webr"],
  ["s4-y-r6","S4 y R6","S4 define clases y métodos formales con slots; R6 crea objetos con métodos y semántica de referencia.",40,"r-webr"],
]);
group("analisis-de-datos/r/rendimiento-y-datos-grandes",[
  ["definicion","Rendimiento y datos grandes","Optimizar consiste en medir tiempo y memoria, identificar cuellos de botella y reducir trabajo innecesario sin alterar resultados.",10,"r-webr"],
  ["data-table","data.table","data.table ofrece manipulación tabular mediante `DT[i, j, by]`, donde i filtra, j calcula y by agrupa.",20,"r-webr"],
  ["profiling-y-memoria","Profiling y memoria","`Rprof()` registra muestras de ejecución; `object.size()` estima el tamaño de un objeto.",30,"r-webr"],
  ["arrow-y-parquet","Arrow y Parquet","Arrow facilita leer datos columnares; Parquet conserva tipos y permite lectura eficiente.",40,"r-webr"],
  ["duckdb","DuckDB","DuckDB es un motor analítico embebido que puede consultar archivos y tablas desde R a través de DBI.",50,"r-webr"],
]);
group("analisis-de-datos/r/pruebas-errores-y-paquetes",[
  ["definicion","Pruebas, errores y paquetes","El código mantenible comprueba supuestos, maneja fallos y separa funciones reutilizables de scripts de ejecución.",10,"r-webr"],
  ["condiciones-y-trycatch","Condiciones y tryCatch","`stop()` señala error; `warning()` advierte; `tryCatch()` permite manejar condiciones.",20,"r-webr"],
  ["depuracion","Depuración","`traceback()` muestra llamadas tras un error no capturado; `debugonce()` y `browser()` permiten inspeccionar ejecución.",30,"r-webr"],
  ["testthat","testthat","testthat compara resultados reales con expectativas y agrupa comprobaciones en pruebas.",40,"r-webr"],
  ["desarrollo-de-paquetes","Desarrollo de paquetes","Un paquete organiza código en R/, metadatos en DESCRIPTION, exportaciones en NAMESPACE y pruebas en tests/.",50,"r-webr"],
]);
group("analisis-de-datos/r/visualizacion-interactiva-y-espacial",[
  ["definicion","Visualización interactiva y espacial","Los gráficos interactivos permiten explorar marcas y escalas; los datos espaciales añaden geometrías y sistemas de coordenadas.",10,"r-webr"],
  ["geometrias-y-crs","Geometrías y CRS","sf combina atributos con geometrías; el CRS define el sistema de referencia de coordenadas.",20,"r-webr"],
  ["mapas-y-uniones-espaciales","Mapas y uniones espaciales","`geom_sf()` dibuja geometrías; `st_join()` relaciona objetos según predicados espaciales.",30,"r-webr"],
  ["animacion","Animación","gganimate crea secuencias de estados a partir de gráficos ggplot2.",40,"r-webr"],
]);
group("analisis-de-datos/r/analisis-estadistico-especializado",[
  ["definicion","Análisis estadístico especializado","Los métodos especializados responden preguntas que necesitan supuestos, estructuras de datos o modelos adicionales a una descripción de negocio.",10,"r-webr"],
  ["analisis-causal","Análisis causal","La inferencia causal intenta estimar efectos de intervenciones bajo supuestos de identificación; la asignación aleatoria ayuda a controlar confusión.",20,"r-webr"],
  ["analisis-bayesiano","Análisis bayesiano","Actualiza una distribución previa con evidencia mediante un modelo probabilístico para obtener una distribución posterior.",30,"r-webr"],
  ["supervivencia","Supervivencia","El análisis de supervivencia estudia tiempo hasta un evento y permite considerar observaciones censuradas.",40,"r-webr"],
  ["texto-y-nlp","Texto y NLP","El procesamiento de lenguaje natural transforma texto en representaciones útiles para analizar contenido.",50,"r-webr"],
  ["simulacion-monte-carlo","Simulación Monte Carlo","Monte Carlo aproxima cantidades mediante muchas realizaciones aleatorias de un modelo.",60,"r-webr"],
]);
group("analisis-de-datos/requests/http-y-apis",[
  ["definicion","HTTP y APIs","HTTP permite a un cliente pedir recursos a un servidor. Requests construye la petición y devuelve un objeto Response.",10,"python-requests"],
  ["endpoint","Endpoint y ruta","Un endpoint combina una ruta y un método para acceder a una operación. Un identificador en la ruta selecciona un recurso.",20,"python-requests"],
  ["rest","REST y recursos","REST organiza recursos y operaciones mediante una interfaz uniforme. JSON es frecuente, pero no es requisito de REST.",30,"python-requests"],
  ["https","HTTPS y TLS","HTTPS añade cifrado y autenticación del servidor mediante TLS. Requests verifica certificados por defecto.",40,"python-requests"],
  ["headers-body","Headers y body","Los encabezados describen el mensaje; el body contiene los datos. Pueden existir en peticiones y respuestas.",50,"python-requests"],
]);
group("analisis-de-datos/requests/metodos-http",[
  ["definicion","Métodos HTTP","Los métodos expresan la intención de la petición. GET consulta y POST suele enviar datos para crear o procesar.",10,"python-requests"],
  ["get","GET","Recupera la representación de un recurso.",20,"python-requests"],
  ["post","POST","Envía datos para crear un recurso o ejecutar una operación.",30,"python-requests"],
  ["put","PUT","Solicita reemplazar el estado del recurso según el contrato de la API.",40,"python-requests"],
  ["patch","PATCH","Solicita aplicar cambios parciales al recurso.",50,"python-requests"],
  ["delete","DELETE","Solicita eliminar un recurso.",60,"python-requests"],
  ["head","HEAD","Solicita los encabezados que corresponderían a GET sin recibir el cuerpo.",70,"python-requests"],
  ["options","OPTIONS","Consulta las opciones de comunicación del recurso; puede informar métodos permitidos.",80,"python-requests"],
  ["request","request()","Permite elegir el método mediante una cadena.",90,"python-requests"],
  ["idempotencia","Idempotencia","Una operación idempotente tiene el mismo efecto previsto al repetirse. GET, PUT y DELETE son idempotentes por semántica HTTP; POST y PATCH no necesariamente.",100,"python-requests"],
]);
group("analisis-de-datos/requests/parametros",[
  ["definicion","Parámetros y URL","params añade parámetros de consulta a la URL sin construirla manualmente.",10,"python-requests"],
  ["params","params","Un diccionario o lista de tuplas permite enviar filtros y otros parámetros de consulta.",20,"python-requests"],
  ["listas-none","Valores repetidos y None","Una lista genera un parámetro repetido por cada elemento. Los valores None en un diccionario params se omiten.",30,"python-requests"],
  ["url-encoding","URL encoding","Requests codifica los caracteres especiales al preparar parámetros.",40,"python-requests"],
]);
group("analisis-de-datos/requests/encabezados-y-body",[
  ["definicion","Encabezados y formatos de envío","headers configura los metadatos HTTP y json, data o files configuran el contenido enviado.",10,"python-requests"],
  ["headers","headers","Recibe un diccionario de encabezados. Los nombres HTTP no distinguen mayúsculas.",20,"python-requests"],
  ["accept-content-type","Accept y Content-Type","Accept expresa formatos de respuesta deseados; Content-Type describe el cuerpo realmente enviado o recibido.",30,"python-requests"],
  ["user-agent-accept-encoding","User-Agent y Accept-Encoding","User-Agent identifica el cliente y Accept-Encoding anuncia compresiones aceptadas. Requests establece valores predeterminados.",40,"python-requests"],
  ["json","json","Serializa automáticamente objetos Python a JSON y establece Content-Type si no se fijó.",50,"python-requests"],
  ["data-form","data: formulario","data con diccionario se codifica como formulario URL-encoded.",60,"python-requests"],
  ["data-raw","data: texto y bytes","data también permite enviar un cuerpo ya construido. Si corresponde, establece su tipo de contenido.",70,"python-requests"],
  ["files","files y multipart","files construye un cuerpo multipart/form-data para enviar archivos y campos.",80,"python-requests"],
]);
group("analisis-de-datos/requests/response",[
  ["definicion","Response y contenido","Response contiene código, encabezados y cuerpo devueltos por el servidor. No es directamente un diccionario.",10,"python-requests"],
  ["status-code","status_code, reason y ok","status_code es el número HTTP, reason su texto y ok indica código inferior a 400.",20,"python-requests"],
  ["json","json()","Convierte un cuerpo JSON a objetos Python. Puede producir una excepción aunque el código sea 200.",30,"python-requests"],
  ["text-encoding","text y encoding","text decodifica el cuerpo como str usando encoding, inferido de encabezados o estimado. apparent_encoding ofrece una estimación.",40,"python-requests"],
  ["content","content","content devuelve el cuerpo como bytes, apropiado para archivos y datos binarios.",50,"python-requests"],
  ["headers","headers","response.headers permite consultar metadatos recibidos sin distinguir mayúsculas.",60,"python-requests"],
  ["url-request-elapsed","url, request y elapsed","url contiene la dirección final, request la petición preparada enviada y elapsed mide hasta recibir y analizar encabezados.",70,"python-requests"],
  ["links","links","links interpreta el encabezado Link como relaciones de enlaces.",80,"python-requests"],
  ["cookies","cookies","response.cookies contiene las cookies establecidas por esa respuesta.",90,"python-requests"],
  ["compresion","Compresión","Requests descomprime gzip y deflate en content; Brotli se admite si está instalada una biblioteca compatible.",100,"python-requests"],
]);
group("analisis-de-datos/requests/estados-y-redirecciones",[
  ["definicion","Códigos de estado y redirecciones","Los códigos HTTP clasifican resultados: 1xx informativos, 2xx éxito, 3xx redirección, 4xx error de cliente y 5xx error de servidor.",10,"python-requests"],
  ["exito","200, 201, 202 y 204","200 indica éxito, 201 creación, 202 aceptación sin completar necesariamente y 204 éxito sin cuerpo.",20,"python-requests"],
  ["errores-cliente","400, 401, 403, 404, 405, 408, 409 y 422","400 petición incorrecta; 401 credenciales; 403 acceso denegado; 404 no encontrado; 405 método no permitido; 408 espera del servidor agotada; 409 conflicto; 422 contenido no procesable.",30,"python-requests"],
  ["rate-limit-status","429 y Retry-After","429 indica demasiadas peticiones. Retry-After puede indicar segundos o una fecha HTTP para volver a intentar.",40,"python-requests"],
  ["errores-servidor","500, 502, 503 y 504","500 error interno; 502 respuesta inválida de upstream; 503 no disponible; 504 espera agotada en gateway.",50,"python-requests"],
  ["redirecciones","301, 302, 303, 307, 308","301 y 308 son permanentes; 302 y 307 temporales; 303 orienta a consultar otro recurso. 307 y 308 preservan método y cuerpo.",60,"python-requests"],
  ["control-redirecciones","allow_redirects, history e is_redirect","allow_redirects=False devuelve la redirección sin seguirla; history conserva las respuestas previas. is_redirect indica una redirección con Location.",70,"python-requests"],
  ["not-modified","304 y caché condicional","304 indica que la representación almacenada sigue vigente ante una petición condicional.",80,"python-requests"],
]);
group("analisis-de-datos/requests/errores-y-timeout",[
  ["definicion","Errores y timeout","Requests distingue fallos de transporte de respuestas HTTP con error. raise_for_status() convierte códigos 4xx y 5xx en HTTPError.",10,"python-requests"],
  ["timeout","timeout","Limita tiempos de conexión y de espera de datos. No es un límite total de duración y Requests no impone uno por defecto.",20,"python-requests"],
  ["timeout-tuple","ConnectTimeout y ReadTimeout","Una tupla (connect, read) configura ambos tiempos. ConnectTimeout indica fallo al conectar y ReadTimeout espera de datos agotada.",30,"python-requests"],
  ["http-error","raise_for_status y HTTPError","raise_for_status no devuelve los datos: lanza HTTPError si la respuesta es 4xx o 5xx.",40,"python-requests"],
  ["connection-error","ConnectionError","Representa problemas de conexión, por ejemplo conexión rechazada o resolución fallida.",50,"python-requests"],
  ["json-decode-error","JSONDecodeError","Se produce cuando el cuerpo no se puede interpretar como JSON.",60,"python-requests"],
  ["too-many-redirects","TooManyRedirects","Se lanza cuando una petición supera el máximo de redirecciones.",70,"python-requests"],
  ["otros-errores","SSLError, ProxyError e InvalidURL","SSLError y ProxyError identifican problemas TLS y de proxy; InvalidURL indica una URL no válida.",80,"python-requests"],
  ["request-exception","RequestException y finally","RequestException es la base de las excepciones propias de Requests. Captura primero los tipos específicos. finally se ejecuta al salir del bloque.",90,"python-requests"],
]);
group("analisis-de-datos/requests/autenticacion",[
  ["definicion","Autenticación y credenciales","La autenticación acredita quién realiza la petición. La API especifica si necesita una clave, usuario o token.",10,"python-requests"],
  ["api-key","API Key","Una clave de API puede viajar en un encabezado o parámetro según el contrato. Prefiere encabezados cuando estén disponibles.",20,"python-requests"],
  ["bearer","Bearer Token","El encabezado Authorization: Bearer transporta un token de acceso.",30,"python-requests"],
  ["basic-auth","Basic Auth y HTTPBasicAuth","Basic Auth transmite usuario y contraseña codificados en base64. Requests acepta una tupla o HTTPBasicAuth.",40,"python-requests"],
  ["digest-auth","HTTPDigestAuth","Digest usa un reto del servidor para construir la autenticación. Requests dispone de HTTPDigestAuth.",50,"python-requests"],
  ["oauth","OAuth 2.0 y refresh token","OAuth 2.0 permite obtener tokens de acceso según un flujo autorizado. Requests puede enviarlos, pero no gestiona por sí solo todo el flujo.",60,"python-requests"],
  ["variables-entorno","Variables de entorno","Las variables de entorno permiten mantener claves fuera del código fuente.",70,"python-requests"],
  ["auth-base","Autenticación personalizada y AuthBase","Una subclase de AuthBase modifica la petición preparada para implementar un esquema de autenticación.",80,"python-requests"],
]);
group("analisis-de-datos/requests/sesiones",[
  ["definicion","Cookies y sesiones","Session conserva configuración y cookies entre peticiones, y reutiliza conexiones HTTP cuando es posible.",10,"python-requests"],
  ["cookie-jar","cookies y RequestsCookieJar","cookies permite enviar cookies; RequestsCookieJar conserva nombre, valor y restricciones de dominio y ruta.",20,"python-requests"],
  ["configuracion-sesion","Session.headers y Session.auth","Los encabezados y autenticación de Session se aplican a sus peticiones; las opciones por llamada pueden reemplazarlos.",30,"python-requests"],
  ["session-params","Session.params y métodos","Session permite configurar parámetros predeterminados y usar get, post, put y demás métodos.",40,"python-requests"],
  ["pooling","Connection pooling y keep-alive","La sesión puede reutilizar conexiones persistentes al mismo host, reduciendo el coste de abrir nuevas conexiones.",50,"python-requests"],
  ["close","close y context manager","Session.close libera sus adaptadores y pools. El bloque with lo ejecuta al salir, incluso ante excepciones.",60,"python-requests"],
]);
group("analisis-de-datos/requests/paginacion",[
  ["definicion","Paginación","Una API paginada devuelve solo una parte de los registros por petición. Hay que recorrer las páginas hasta cumplir la condición final.",10,"python-requests"],
  ["page","Page y per_page","La paginación por página incrementa un número y usa un tamaño de página definido por la API.",20,"python-requests"],
  ["offset","Limit y offset","limit controla el tamaño y offset cuántos registros saltar. El servidor debe ofrecer un orden estable.",30,"python-requests"],
  ["cursor","Cursor","Un cursor identifica la posición siguiente según el servidor. Puede ser un token opaco, no un número que deba incrementarse.",40,"python-requests"],
  ["next-url","Next URL y Link","Algunas APIs entregan la ruta siguiente en el JSON o en el encabezado Link. urljoin resuelve rutas relativas.",50,"python-requests"],
  ["terminacion","Terminación y deduplicación","La extracción debe detectar el final y limitar ciclos; deduplicar por ID evita repetir registros, pero no recupera los omitidos.",60,"python-requests"],
]);
group("analisis-de-datos/requests/reintentos",[
  ["definicion","Reintentos y rate limits","Un reintento repite una petición tras un fallo transitorio. El límite de peticiones exige controlar frecuencia, esperas y número de intentos.",10,"python-requests"],
  ["retry-after","Retry-After y sleep","Retry-After expresa una espera en segundos o una fecha HTTP. time.sleep permite pausar antes de repetir.",20,"python-requests"],
  ["http-adapter","HTTPAdapter y urllib3.Retry","HTTPAdapter configura el transporte de una sesión. Retry, de urllib3, define las condiciones de reintento automático.",30,"python-requests"],
  ["retry-budgets","total, connect, read y status","Retry permite límites globales y por tipo de fallo. El límite total restringe el conjunto de reintentos.",40,"python-requests"],
  ["retry-conditions","allowed_methods y status_forcelist","allowed_methods limita métodos que pueden reintentarse según el tipo de fallo; status_forcelist indica códigos HTTP elegidos.",50,"python-requests"],
  ["backoff","Backoff y jitter","El backoff exponencial aumenta la espera tras fallos consecutivos; jitter introduce variación para evitar reintentos simultáneos.",60,"python-requests"],
  ["retry-exhausted","Agotamiento de reintentos","Cuando se agotan reintentos por estado HTTP, el adaptador puede lanzar RetryError; con raise_on_status=False entrega la última respuesta.",70,"python-requests"],
]);
group("analisis-de-datos/requests/archivos-y-streaming",[
  ["definicion","Archivos y streaming","Requests descarga el cuerpo completo por defecto. stream=True permite consumirlo progresivamente y controlar el uso de memoria.",10,"python-requests"],
  ["guardar-archivo","Guardar bytes en disco","content contiene bytes que pueden guardarse con write_bytes o open en modo wb.",20,"python-requests"],
  ["iter-content","iter_content y chunk_size","iter_content produce fragmentos de bytes; chunk_size indica el tamaño de lectura solicitado, no garantiza que cada fragmento tenga ese tamaño.",30,"python-requests"],
  ["iter-lines","iter_lines y decode_unicode","iter_lines separa líneas del flujo. decode_unicode=True devuelve texto si está definida una codificación.",40,"python-requests"],
  ["raw","raw y close","raw expone el objeto de transporte subyacente; para leer bytes originales usa stream=True y evita la decodificación automática.",50,"python-requests"],
  ["metadatos-archivo","Content-Length y Content-Disposition","Content-Length indica longitud declarada del mensaje si existe; Content-Disposition puede sugerir un nombre de archivo.",60,"python-requests"],
  ["stream-upload","Streaming de subida","data acepta un archivo abierto para transmitirlo sin cargar todo su contenido. Un iterador sin longitud conocida puede usar transferencia chunked.",70,"python-requests"],
]);
group("analisis-de-datos/requests/transporte",[
  ["definicion","Peticiones preparadas y transporte","Request describe una petición; PreparedRequest contiene su representación lista para enviar. Session.send ejecuta esa petición preparada.",10,"python-requests"],
  ["prepare-send","Session.prepare_request y send","prepare_request incorpora los ajustes de la sesión. send transmite el objeto preparado.",20,"python-requests"],
  ["mount-pool","mount y tamaño del pool","mount selecciona un adaptador por prefijo de URL. pool_connections controla pools conservados, pool_maxsize conexiones conservadas por pool, pool_block la espera cuando se agotan.",30,"python-requests"],
  ["hooks","Event hooks","Un hook response ejecuta una función al recibir la respuesta. Puede inspeccionarla o transformarla.",40,"python-requests"],
]);
group("analisis-de-datos/requests/seguridad-entorno",[
  ["definicion","Seguridad y entorno","Requests puede usar certificados, proxies y credenciales configurados por el entorno. Estas opciones afectan cómo se establece la conexión.",10,"python-requests"],
  ["verify","verify, CA bundles y certifi","verify=True valida certificados y nombre del servidor en HTTPS; verify también acepta la ruta de un bundle de autoridades de confianza.",20,"python-requests"],
  ["cert","cert y mTLS","cert permite indicar un certificado de cliente y, si corresponde, una clave privada para autenticación mutua TLS.",30,"python-requests"],
  ["proxies","proxies y variables del entorno","proxies permite configurar intermediarios por esquema. HTTP_PROXY, HTTPS_PROXY, ALL_PROXY y NO_PROXY pueden influir en la selección.",40,"python-requests"],
  ["trust-env","trust_env y .netrc","trust_env controla el uso de configuraciones del entorno, incluidos proxies, certificados CA de entorno y autenticación netrc.",50,"python-requests"],
]);
group("analisis-de-datos/requests/pruebas",[
  ["definicion","Pruebas y depuración","Las pruebas con mocks sustituyen la comunicación real para verificar el comportamiento de una función. La depuración inspecciona la petición y respuesta.",10,"python-requests"],
  ["debug-request","Inspeccionar la petición","response.request permite ver método, URL, encabezados y cuerpo que se prepararon para el envío.",20,"python-requests"],
  ["logging","Logging","logging registra eventos operativos como estado, duración y errores sin necesidad de imprimir datos completos.",30,"python-requests"],
  ["mock-response","Mock de respuesta y excepciones","unittest.mock permite devolver valores controlados o lanzar excepciones para probar rutas de éxito y fallo.",40,"python-requests"],
  ["librerias-mock","requests-mock y responses","Estas bibliotecas externas interceptan peticiones Requests y permiten simular respuestas con URL, código y contenido definidos.",50,"python-requests"],
  ["pytest","pytest y asserts","pytest ejecuta funciones de prueba y muestra fallos de aserciones. También puedes usar assert en scripts sencillos.",60,"python-requests"],
]);
group("analisis-de-datos/requests/transformacion",[
  ["definicion","Transformación de respuestas","Los datos de una respuesta deben convertirse y validarse antes del análisis. pandas permite construir tablas a partir de registros JSON o archivos.",10,"python-requests"],
  ["json-anidado","Diccionarios, listas y JSON anidado","json() devuelve listas, diccionarios u otros tipos JSON convertidos a Python. Accede a los campos siguiendo la estructura.",20,"python-requests"],
  ["json-normalize","pd.DataFrame y json_normalize","DataFrame convierte registros en filas; json_normalize expande diccionarios anidados en columnas separadas.",30,"python-requests"],
  ["read-csv","BytesIO y read_csv","BytesIO convierte bytes en un objeto de archivo en memoria que pandas puede leer.",40,"python-requests"],
  ["read-excel","Excel y otros binarios","Los archivos Excel pueden leerse con pd.read_excel(BytesIO(response.content)) tras comprobar el estado y formato.",50,"python-requests"],
  ["validacion","Validación de estructura","Antes de usar JSON, comprueba tipos y claves obligatorias. Una API puede devolver errores de negocio con HTTP 200.",60,"python-requests"],
  ["limpieza","Limpieza y valores ausentes","La limpieza convierte tipos, trata ausencias y elimina duplicados conforme a reglas de negocio.",70,"python-requests"],
  ["exportacion","Exportar CSV, JSON, Excel y SQL","El resultado limpio puede persistirse mediante to_csv, to_json, to_excel o to_sql, según el destino.",80,"python-requests"],
]);
group("analisis-de-datos/requests/extraccion-etl",[
  ["definicion","Extracción de datos y ETL","ETL extrae registros de una fuente, los transforma y los carga en un destino. Requests cubre principalmente la extracción HTTP.",10,"python-requests"],
  ["incremental","Extracción completa e incremental","Una extracción completa recorre toda la fuente; una incremental solicita datos nuevos o actualizados desde un punto de control.",20,"python-requests"],
  ["checkpoints","Watermarks y checkpoints","Un watermark identifica el último punto confirmado; un checkpoint permite reanudar la extracción tras un fallo.",30,"python-requests"],
  ["batch","Batch processing y deduplicación","Procesar por lotes acota el tamaño de cada operación. Una clave estable permite detectar o actualizar registros repetidos.",40,"python-requests"],
  ["schema-drift","Schema drift y calidad","Schema drift es un cambio en campos o tipos respecto al contrato. Las comprobaciones de calidad detectan diferencias antes de cargar datos.",50,"python-requests"],
  ["etag","Caché y ETag","ETag identifica una versión de una representación. If-None-Match permite comprobar si la copia local sigue vigente.",60,"python-requests"],
  ["last-modified","Last-Modified","Last-Modified indica cuándo se modificó una representación; If-Modified-Since permite una consulta condicional basada en esa fecha.",70,"python-requests"],
  ["automatizacion","Automatización y tareas periódicas","Requests puede integrarse en scripts programados mediante cron, Task Scheduler u otro orquestador. No incluye un planificador.",80,"python-requests"],
]);
group("analisis-de-datos/requests/otros-tipos-api",[
  ["definicion","Otros tipos de API","Requests transporta mensajes HTTP independientemente de si la API usa REST, GraphQL, SOAP u otro contrato.",10,"python-requests"],
  ["openapi-versionado","OpenAPI, Swagger y versionado","OpenAPI describe rutas, métodos, parámetros, autenticación y esquemas. Las versiones pueden expresarse en ruta, encabezado u otra convención.",20,"python-requests"],
  ["graphql","GraphQL","GraphQL suele recibir una consulta y variables en un cuerpo JSON. Puede devolver errores de aplicación junto con HTTP 200.",30,"python-requests"],
  ["soap-xml","SOAP y XML","SOAP usa mensajes XML con una envoltura y reglas definidas por el servicio. Requests puede transmitirlos como bytes.",40,"python-requests"],
  ["webhooks","Webhooks","Un webhook envía notificaciones HTTP a un receptor. Requests puede enviar una notificación, pero no es un servidor que escuche webhooks.",50,"python-requests"],
]);
group("analisis-de-datos/requests/concurrencia",[
  ["definicion","Concurrencia","Requests es síncrono y bloquea el hilo que realiza la petición. Para solicitudes independientes pueden usarse hilos, con límites de concurrencia.",10,"python-requests"],
  ["thread-pool","ThreadPoolExecutor","ThreadPoolExecutor ejecuta tareas independientes en varios hilos. Limita trabajadores y conserva el manejo de excepciones.",20,"python-requests"],
  ["limites-cliente","Límites y elección de cliente","El número de trabajadores controla concurrencia, no peticiones por segundo. Para asyncio nativo se puede usar HTTPX o aiohttp en lugar de Requests.",30,"python-requests"],
]);
group("analisis-de-datos/scipy/entorno",[
  ["definicion","SciPy y entorno","SciPy amplía NumPy con algoritmos científicos y estadísticos. Se importa el submódulo que contiene la operación necesaria.",10,"python-scipy"],
  ["importacion","Importación y submódulos","Importa el módulo o la función concreta que vas a utilizar.",20,"python-scipy"],
  ["axis","Arreglos y axis","`axis` indica la dimensión sobre la que se reduce un arreglo.",30,"python-scipy"],
  ["nan-policy","Valores faltantes y nan_policy","Muchas funciones permiten propagar, omitir o rechazar NaN.",40,"python-scipy"],
  ["resultados","Resultados y atributos","Varias funciones devuelven objetos con campos nombrados en lugar de un número suelto.",50,"python-scipy"],
  ["rng","Reproducibilidad y rng","Un generador aleatorio con semilla permite repetir simulaciones en un entorno fijo.",60,"python-scipy"],
]);
group("analisis-de-datos/scipy/estadistica-descriptiva",[
  ["definicion","Estadística descriptiva","Resume el centro, la dispersión y la forma de los datos. SciPy complementa las operaciones básicas de NumPy.",10,"python-scipy"],
  ["centro","Media, mediana y moda","La media usa todos los valores; la mediana es el centro ordenado y la moda el valor más frecuente.",20,"python-scipy"],
  ["dispersion","Varianza y desviación estándar","La varianza mide dispersión cuadrática y la desviación estándar vuelve a las unidades originales.",30,"python-scipy"],
  ["gmean","Media geométrica","Promedia factores multiplicativos positivos; es útil para crecimiento compuesto.",40,"python-scipy"],
  ["hmean","Media armónica","Promedia tasas positivas cuando la cantidad base de cada tramo es igual.",50,"python-scipy"],
  ["sem","Error estándar","Estima la variabilidad de la media muestral entre muestras independientes.",60,"python-scipy"],
  ["skew","Asimetría","Mide el desequilibrio de las colas de una distribución.",70,"python-scipy"],
  ["kurtosis","Curtosis","Mide el cuarto momento estandarizado, relacionado con el peso de las colas.",80,"python-scipy"],
  ["moment","Momentos","Calcula momentos centrales de un orden indicado.",90,"python-scipy"],
  ["variation","Coeficiente de variación","Divide la desviación estándar entre la media para comparar dispersión relativa.",100,"python-scipy"],
]);
group("analisis-de-datos/scipy/robusta",[
  ["definicion","Cuantiles, outliers y estadística robusta","Los cuantiles localizan posiciones y las medidas robustas reducen la influencia de valores extremos. Un outlier es una observación inusual, no necesariamente errónea.",10,"python-scipy"],
  ["percentiles","Percentiles","Un percentil devuelve el valor en una posición porcentual de la distribución ordenada.",20,"python-scipy"],
  ["percentileofscore","Rango percentil","Indica qué porcentaje de observaciones queda por debajo o a la altura de un valor según el criterio elegido.",30,"python-scipy"],
  ["iqr","IQR y límites de Tukey","El rango Q3-Q1 permite definir límites exploratorios Q1-1.5 IQR y Q3+1.5 IQR.",40,"python-scipy"],
  ["zscore","Puntuación Z","Expresa cuántas desviaciones estándar separan un dato de la media.",50,"python-scipy"],
  ["mad","Desviación absoluta mediana","MAD es la mediana de las distancias absolutas a la mediana.",60,"python-scipy"],
  ["trim-mean","Media recortada","Elimina una proporción de cada extremo antes de calcular la media.",70,"python-scipy"],
  ["winsorize","Winsorización","Sustituye los extremos por valores límite sin eliminar registros.",80,"python-scipy"],
  ["rankdata","Ranking de datos","Asigna posiciones a valores ordenados con una regla de empates.",90,"python-scipy"],
]);
group("analisis-de-datos/scipy/transformaciones",[
  ["definicion","Transformaciones y frecuencias","Transformar valores o resumirlos por intervalos ayuda a estudiar distribuciones y patrones.",10,"python-scipy"],
  ["boxcox","Box-Cox","Transforma datos estrictamente positivos mediante una potencia que puede estimarse de la muestra.",20,"python-scipy"],
  ["yeojohnson","Yeo-Johnson","Transformación de potencia que admite cero y valores negativos.",30,"python-scipy"],
  ["ecdf","Distribución acumulada empírica","Estima la fracción de datos menores o iguales que un valor sin asumir una distribución teórica.",40,"python-scipy"],
  ["binned-statistic","Estadísticas por intervalos","Agrupa una variable numérica en intervalos y calcula una estadística de otra variable.",50,"python-scipy"],
  ["entropy","Entropía","Mide incertidumbre de una distribución de probabilidades; con base 2 se expresa en bits.",60,"python-scipy"],
  ["circmean","Media circular","Promedia valores que se repiten cíclicamente, como horas o ángulos.",70,"python-scipy"],
]);
group("analisis-de-datos/scipy/distribuciones",[
  ["definicion","Distribuciones de probabilidad","Una distribución modela qué valores puede tomar una variable aleatoria y con qué probabilidades. Las discretas asignan masa; las continuas asignan densidad.",10,"python-scipy"],
  ["norm","Normal","Distribución continua simétrica parametrizada por media loc y desviación scale.",20,"python-scipy"],
  ["binom","Binomial","Modela éxitos en n ensayos independientes con probabilidad p constante.",30,"python-scipy"],
  ["poisson","Poisson","Modela conteos de eventos con una tasa media mu por intervalo, bajo supuestos de independencia y tasa constante.",40,"python-scipy"],
  ["uniform","Uniforme","Modelo continuo de densidad constante en un intervalo.",50,"python-scipy"],
  ["expon","Exponencial","Modela tiempos entre eventos de un proceso de Poisson homogéneo.",60,"python-scipy"],
  ["t","t de Student","Distribución simétrica con colas más pesadas que la normal para pocos grados de libertad.",70,"python-scipy"],
  ["chi2","Chi-cuadrado","Distribución no negativa usada en pruebas de conteos y varianzas.",80,"python-scipy"],
  ["f","Distribución F","Modela cocientes de varianzas escaladas bajo supuestos normales; aparece en ANOVA.",90,"python-scipy"],
  ["beta","Beta","Distribución continua entre cero y uno útil para modelar proporciones.",100,"python-scipy"],
]);
group("analisis-de-datos/scipy/metodos-distribuciones",[
  ["definicion","Métodos de distribuciones","Los objetos de distribución ofrecen métodos para consultar probabilidades, cuantiles, generar muestras y ajustar parámetros.",10,"python-scipy"],
  ["pdf-pmf","PDF y PMF","pdf devuelve densidad continua; pmf devuelve probabilidad de un valor discreto.",20,"python-scipy"],
  ["cdf","CDF","Calcula P(X <= x).",30,"python-scipy"],
  ["sf","SF","Calcula la probabilidad estrictamente superior al umbral.",40,"python-scipy"],
  ["ppf","PPF","Devuelve un cuantil a partir de una probabilidad acumulada.",50,"python-scipy"],
  ["rvs","RVS","Genera observaciones de una distribución con los parámetros indicados.",60,"python-scipy"],
  ["fit","FIT","Estima parámetros de una distribución a partir de datos observados.",70,"python-scipy"],
  ["interval","INTERVAL","Devuelve el intervalo central de probabilidad de una distribución.",80,"python-scipy"],
]);
group("analisis-de-datos/scipy/inferencia",[
  ["definicion","Inferencia estadística","La inferencia usa muestras para estimar parámetros poblacionales o evaluar hipótesis bajo ciertos supuestos.",10,"python-scipy"],
  ["hipotesis","Hipótesis nula y alternativa","H0 es la afirmación de referencia; H1 es la alternativa que se contrasta.",20,"python-scipy"],
  ["pvalue","P-value y significancia","El p-value mide, suponiendo H0 y el modelo, la probabilidad de un resultado al menos tan extremo como el observado según la prueba.",30,"python-scipy"],
  ["alternative","Pruebas unilaterales y bilaterales","alternative fija si se busca diferencia en ambas direcciones o solo en una.",40,"python-scipy"],
  ["grados-libertad","Grados de libertad","Los grados de libertad reflejan cuánta información independiente queda para estimar variabilidad tras las restricciones del modelo.",50,"python-scipy"],
  ["errores","Errores tipo I y II","Tipo I: rechazar H0 siendo verdadera. Tipo II: no rechazarla siendo falsa.",60,"python-scipy"],
  ["intervalo-confianza","Intervalo de confianza de la media","Un intervalo de confianza cuantifica incertidumbre sobre un parámetro mediante un procedimiento con cobertura a largo plazo.",70,"python-scipy"],
  ["t-interval","Intervalo t manual","Para una media normal con desviación desconocida, se combina la media, el error estándar y la distribución t.",80,"python-scipy"],
  ["efecto","Tamaño del efecto","Mide la magnitud de una diferencia; puede expresarse en unidades originales o en desviaciones estándar.",90,"python-scipy"],
  ["power","Potencia y tamaño muestral","La potencia es la probabilidad de rechazar H0 bajo una alternativa especificada. Se estima para tamaños y efectos supuestos.",100,"python-scipy"],
]);
group("analisis-de-datos/scipy/supuestos",[
  ["definicion","Normalidad y varianzas","Las pruebas de normalidad y homogeneidad de varianzas aportan evidencia sobre supuestos de algunos métodos. No sustituyen la inspección del diseño ni de gráficos.",10,"python-scipy"],
  ["shapiro","Shapiro-Wilk","Contrasta normalidad de una muestra.",20,"python-scipy"],
  ["normaltest","D’Agostino-Pearson","Combina información de asimetría y curtosis para contrastar normalidad.",30,"python-scipy"],
  ["anderson","Anderson-Darling","Contrasta el ajuste a una distribución y da especial peso a las colas.",40,"python-scipy"],
  ["probplot","Q-Q plot y probplot","Compara cuantiles observados con cuantiles teóricos; una relación aproximadamente lineal sugiere compatibilidad con el modelo.",50,"python-scipy"],
  ["levene","Levene","Contrasta igualdad de varianzas entre grupos independientes. Con center='median' es más robusta ante desviaciones de normalidad.",60,"python-scipy"],
  ["bartlett","Bartlett","Contrasta igualdad de varianzas y es sensible a desviaciones de normalidad.",70,"python-scipy"],
  ["fligner","Fligner-Killeen","Contrasta igualdad de varianzas mediante rangos y es robusta frente a no normalidad.",80,"python-scipy"],
]);
group("analisis-de-datos/scipy/pruebas-t",[
  ["definicion","Pruebas t","Las pruebas t contrastan medias o medias de diferencias. Se elige entre una muestra, grupos independientes y observaciones emparejadas.",10,"python-scipy"],
  ["ttest-1samp","t de una muestra","Contrasta la media poblacional con un valor de referencia.",20,"python-scipy"],
  ["ttest-ind","t independiente de Student","Compara medias de dos grupos independientes suponiendo varianzas poblacionales iguales.",30,"python-scipy"],
  ["welch","t de Welch","Compara medias independientes sin asumir varianzas iguales.",40,"python-scipy"],
  ["ttest-rel","t emparejada","Contrasta si la media de las diferencias de pares es cero.",50,"python-scipy"],
]);
group("analisis-de-datos/scipy/anova",[
  ["definicion","ANOVA y comparaciones posteriores","ANOVA compara medias de tres o más grupos. Un rechazo indica que no todas las medias son iguales, pero no identifica qué pares difieren.",10,"python-scipy"],
  ["anova-welch","ANOVA de Welch","Contrasta medias de varios grupos independientes sin exigir varianzas iguales.",20,"python-scipy"],
  ["tukey-hsd","Tukey HSD","Compara todos los pares de medias controlando el error familiar bajo sus supuestos.",30,"python-scipy"],
  ["dunnett","Dunnett","Compara varios tratamientos con un control compartido ajustando las comparaciones.",40,"python-scipy"],
]);
group("analisis-de-datos/scipy/conteos-proporciones",[
  ["definicion","Pruebas para conteos y proporciones","Estas pruebas evalúan frecuencias observadas, asociaciones entre categorías o proporciones frente a una hipótesis.",10,"python-scipy"],
  ["chi2-contingency","Chi-cuadrado de independencia","Contrasta si dos variables categóricas son independientes con una tabla de conteos.",20,"python-scipy"],
  ["chisquare","Chi-cuadrado de bondad de ajuste","Compara frecuencias observadas con frecuencias esperadas de un modelo.",30,"python-scipy"],
  ["fisher-exact","Prueba exacta de Fisher","Contrasta asociación en una tabla 2x2 mediante probabilidades exactas bajo H0.",40,"python-scipy"],
  ["binomtest","Prueba binomial","Contrasta la probabilidad de éxito de una muestra frente a una proporción objetivo.",50,"python-scipy"],
  ["proporcion-ic","Intervalo de proporción","Estima incertidumbre de una proporción binomial con un intervalo.",60,"python-scipy"],
]);
group("analisis-de-datos/scipy/no-parametricas",[
  ["definicion","Pruebas no paramétricas","Las pruebas no paramétricas no exigen una forma normal específica, pero tienen otros supuestos sobre independencia, simetría o distribución según el método.",10,"python-scipy"],
  ["mannwhitneyu","Mann-Whitney U","Compara rangos de dos muestras independientes.",20,"python-scipy"],
  ["wilcoxon","Wilcoxon","Contrasta si las diferencias emparejadas tienen distribución simétrica centrada en cero.",30,"python-scipy"],
  ["kruskal","Kruskal-Wallis","Compara rangos de dos o más grupos independientes.",40,"python-scipy"],
  ["kstest","Kolmogorov-Smirnov de una muestra","Compara la CDF empírica con una distribución continua completamente especificada.",50,"python-scipy"],
  ["ks-2samp","Kolmogorov-Smirnov de dos muestras","Compara la mayor distancia entre las CDF empíricas de dos muestras independientes continuas.",60,"python-scipy"],
  ["friedmanchisquare","Friedman","Compara tratamientos repetidos en los mismos bloques o sujetos mediante rangos.",70,"python-scipy"],
  ["median-test","Prueba de mediana","Compara la proporción de observaciones por encima y debajo de la mediana común entre muestras independientes.",80,"python-scipy"],
  ["brunnermunzel","Brunner-Munzel","Contrasta si la probabilidad de que un valor de un grupo supere al otro, contando medio empate, es 0.5.",90,"python-scipy"],
  ["quantile-test","Prueba de cuantiles","Contrasta si un valor de referencia corresponde al cuantil poblacional indicado.",100,"python-scipy"],
]);
group("analisis-de-datos/scipy/correlacion",[
  ["definicion","Correlación","La correlación mide asociación entre variables emparejadas. Pearson mide asociación lineal y las correlaciones de rangos captan asociaciones monótonas.",10,"python-scipy"],
  ["pearsonr","Pearson","Mide dirección e intensidad de la relación lineal.",20,"python-scipy"],
  ["spearmanr","Spearman","Mide correlación de los rangos y detecta relaciones monótonas.",30,"python-scipy"],
  ["kendalltau","Kendall","Mide concordancia entre pares ordenados, teniendo en cuenta empates según la variante.",40,"python-scipy"],
]);
group("analisis-de-datos/scipy/regresion",[
  ["definicion","Regresión lineal simple","Ajusta una recta y = intercept + slope*x a pares de observaciones minimizando los residuos cuadrados en y.",10,"python-scipy"],
  ["coeficientes","Pendiente e intercepto","slope es la variación estimada de y por unidad de x; intercept es el valor estimado cuando x=0.",20,"python-scipy"],
  ["r-cuadrado","R cuadrado","En regresión lineal simple con intercepto, rvalue al cuadrado mide la fracción de variación explicada por la recta.",30,"python-scipy"],
  ["significancia-regresion","P-value y errores estándar","linregress devuelve el p-value para pendiente cero y errores estándar de los coeficientes.",40,"python-scipy"],
  ["residuos","Residuos","Un residuo es el valor observado menos el predicho por el modelo.",50,"python-scipy"],
]);
group("analisis-de-datos/scipy/remuestreo",[
  ["definicion","Remuestreo y simulación","El remuestreo aproxima incertidumbre o distribuciones de referencia mediante muestras repetidas. El método debe respetar la estructura de los datos.",10,"python-scipy"],
  ["bootstrap","Bootstrap","Remuestrea con reemplazo para aproximar la distribución de una estadística.",20,"python-scipy"],
  ["permutation-test","Permutaciones","Reasigna observaciones según una hipótesis de intercambiabilidad para construir una distribución nula.",30,"python-scipy"],
  ["monte-carlo-test","Monte Carlo","Simula muestras bajo un modelo nulo y compara la estadística observada con las simuladas.",40,"python-scipy"],
  ["gaussian-kde","Estimación de densidad KDE","Estima una densidad continua suavizando observaciones con núcleos gaussianos.",50,"python-scipy"],
]);
group("analisis-de-datos/scipy/comparaciones-multiples",[
  ["definicion","Comparaciones múltiples","Cuando se realizan muchos contrastes aumenta el riesgo de descubrimientos falsos. Se deben definir las familias de pruebas y ajustar según el objetivo.",10,"python-scipy"],
  ["fdr","Benjamini-Hochberg y Benjamini-Yekutieli","BH controla FDR bajo independencia o ciertas dependencias positivas; BY lo hace bajo dependencias más generales, con mayor conservadurismo.",20,"python-scipy"],
  ["bonferroni","Bonferroni","Controla la probabilidad de al menos un falso positivo en una familia multiplicando p-values por el número de contrastes, con límite uno.",30,"python-scipy"],
  ["combine-pvalues","Combinar p-values","Combina evidencia de pruebas independientes sobre una hipótesis global, según los supuestos del método elegido.",40,"python-scipy"],
]);
group("analisis-de-datos/scipy/contingencia",[
  ["definicion","Tablas de contingencia y medidas de asociación","Las tablas de contingencia cuentan combinaciones de categorías y permiten calcular asociación o comparar riesgos entre grupos.",10,"python-scipy"],
  ["crosstab","Tabla cruzada","Cuenta cada combinación de valores de dos o más variables categóricas.",20,"python-scipy"],
  ["expected-freq","Frecuencias esperadas","Calcula conteos esperados si las variables de una tabla fueran independientes.",30,"python-scipy"],
  ["relative-risk","Riesgo relativo","Divide el riesgo del grupo expuesto entre el riesgo del control.",40,"python-scipy"],
  ["odds-ratio","Odds ratio","Compara odds de éxito entre grupos; odds es p/(1-p).",50,"python-scipy"],
  ["cramer","V de Cramér","Mide intensidad de asociación entre categorías a partir del chi-cuadrado normalizado.",60,"python-scipy"],
  ["tschuprow","Coeficiente de Tschuprow","Normaliza chi-cuadrado considerando dimensiones de la tabla.",70,"python-scipy"],
]);
group("analisis-de-datos/scipy/ab-testing",[
  ["definicion","A/B testing y decisiones de negocio","Un experimento A/B compara variantes asignadas de forma aleatoria. Debe definir unidad experimental, métrica, efecto mínimo y criterio de decisión antes del análisis.",10,"python-scipy"],
  ["lift","Métricas de conversión y lift","El cambio absoluto resta tasas; el lift relativo divide el cambio por la tasa de control.",20,"python-scipy"],
  ["ab-proporciones","Contrastar conversiones A/B","Una tabla 2x2 permite contrastar igualdad de proporciones de grupos independientes.",30,"python-scipy"],
  ["ab-continuas","Comparar una métrica continua","Welch contrasta medias de grupos independientes; el intervalo de diferencia ayuda a evaluar el tamaño de efecto.",40,"python-scipy"],
  ["significancia-practica","Significancia práctica","Una diferencia estadísticamente detectable puede ser demasiado pequeña para justificar una decisión de negocio.",50,"python-scipy"],
  ["planificacion","Planificación y monitoreo","Define tamaño de muestra, duración y métricas antes de comenzar; mirar repetidamente un p-value y detener al alcanzar significancia aumenta falsos positivos.",60,"python-scipy"],
]);
group("analisis-de-datos/scipy/optimizacion",[
  ["definicion","Optimización numérica","Busca valores que minimizan una función objetivo o satisfacen restricciones. Para maximizar puede minimizarse el negativo de la función.",10,"python-scipy"],
  ["minimize","minimize","Minimiza una función escalar de una o más variables, con límites o restricciones según el método.",20,"python-scipy"],
  ["linprog","linprog","Resuelve optimización lineal con restricciones lineales y límites.",30,"python-scipy"],
  ["root","root","Busca raíces de una función o sistema, es decir, puntos donde su valor es cero.",40,"python-scipy"],
  ["curve-fit","curve_fit","Ajusta parámetros de una función a datos mediante mínimos cuadrados no lineales.",50,"python-scipy"],
  ["least-squares","least_squares","Minimiza suma de cuadrados de residuos; permite límites y pérdidas robustas.",60,"python-scipy"],
]);
group("analisis-de-datos/scipy/interpolacion",[
  ["definicion","Interpolación","Estima valores entre puntos conocidos usando una función construida a partir de ellos. No equivale a pronosticar fuera del dominio.",10,"python-scipy"],
  ["cubic-spline","CubicSpline","Construye polinomios cúbicos por tramos con continuidad de derivadas hasta orden dos.",20,"python-scipy"],
  ["pchip","PchipInterpolator","Interpola por tramos preservando la forma monótona de los datos cuando corresponde.",30,"python-scipy"],
  ["regular-grid","RegularGridInterpolator","Interpola valores sobre una cuadrícula rectilínea multidimensional.",40,"python-scipy"],
]);
group("analisis-de-datos/scipy/algebra-lineal",[
  ["definicion","Álgebra lineal","Opera con matrices y vectores para resolver sistemas, descomponer matrices y estimar parámetros.",10,"python-scipy"],
  ["solve","solve","Resuelve Ax=b para una matriz cuadrada no singular.",20,"python-scipy"],
  ["inv-det","inv y det","inv obtiene la inversa de una matriz no singular; det calcula su determinante.",30,"python-scipy"],
  ["eig","eig","Obtiene autovalores y autovectores de una matriz cuadrada.",40,"python-scipy"],
  ["svd","SVD","Descompone una matriz como U @ diag(s) @ Vh.",50,"python-scipy"],
  ["lstsq","lstsq","Resuelve mínimos cuadrados para sistemas posiblemente sobredeterminados.",60,"python-scipy"],
]);
group("analisis-de-datos/scipy/distancias",[
  ["definicion","Distancias y búsqueda espacial","Las distancias cuantifican diferencia entre vectores; una métrica adecuada depende de escala, unidades y objetivo.",10,"python-scipy"],
  ["metricas","Euclidiana y Manhattan","Euclidiana mide distancia recta; Manhattan suma diferencias absolutas por dimensión.",20,"python-scipy"],
  ["cosine","Distancia coseno","Mide uno menos la similitud coseno, basada en orientación de vectores no nulos.",30,"python-scipy"],
  ["cdist-pdist","cdist y pdist","cdist calcula distancias entre dos conjuntos; pdist calcula pares dentro de un conjunto.",40,"python-scipy"],
  ["kdtree","KDTree","Organiza puntos para buscar vecinos cercanos de forma eficiente.",50,"python-scipy"],
]);
group("analisis-de-datos/scipy/clustering",[
  ["definicion","Clustering","Agrupa observaciones según similitud sin etiquetas previas. El resultado depende de las variables, escala, distancia y método.",10,"python-scipy"],
  ["linkage","linkage","Construye una jerarquía de fusiones de grupos.",20,"python-scipy"],
  ["dendrogram","Dendrograma","Representa la jerarquía de fusiones y sus alturas.",30,"python-scipy"],
  ["fcluster","fcluster","Corta una jerarquía en grupos planos según un criterio de distancia o número máximo de grupos.",40,"python-scipy"],
  ["kmeans","kmeans","Estima centroides que representan grupos de puntos; requiere elegir k o centroides iniciales.",50,"python-scipy"],
]);
group("analisis-de-datos/scipy/sparse",[
  ["definicion","Matrices dispersas","Almacenan únicamente elementos no nulos y metadatos de posición, útiles cuando casi todos los valores son cero.",10,"python-scipy"],
  ["csr","CSR","Formato comprimido por filas, eficiente para operaciones orientadas a filas y productos matriz-vector.",20,"python-scipy"],
  ["csc","CSC","Formato comprimido por columnas, adecuado para acceso por columnas.",30,"python-scipy"],
  ["coo","COO","Representa valores mediante coordenadas fila-columna y facilita construir matrices a partir de eventos.",40,"python-scipy"],
]);
group("analisis-de-datos/scipy/signal",[
  ["definicion","Procesamiento de señales","Analiza secuencias medidas en el tiempo para suavizar ruido, detectar patrones o aplicar filtros.",10,"python-scipy"],
  ["find-peaks","find_peaks","Encuentra máximos locales y permite filtrar por altura, prominencia y distancia.",20,"python-scipy"],
  ["savgol-filter","Savitzky-Golay","Suaviza una serie mediante ajustes polinómicos locales.",30,"python-scipy"],
  ["butter","Filtros Butterworth","Diseña filtros de frecuencia; las secciones de segundo orden permiten aplicación numéricamente estable.",40,"python-scipy"],
]);
group("analisis-de-datos/scipy/fft",[
  ["definicion","Transformadas de Fourier","Descompone una señal en componentes de frecuencia. Es útil para identificar periodicidades en datos regularmente muestreados.",10,"python-scipy"],
  ["fft-ifft","FFT e IFFT","fft transforma a frecuencia; ifft reconstruye la señal temporal a partir de coeficientes complejos.",20,"python-scipy"],
  ["rfft","Espectro de señal real","rfft conserva las frecuencias no negativas de una señal real; rfftfreq proporciona sus etiquetas.",30,"python-scipy"],
]);
group("analisis-de-datos/scipy/integracion",[
  ["definicion","Integración y ecuaciones diferenciales","Aproxima áreas bajo curvas y soluciones de modelos dinámicos continuos.",10,"python-scipy"],
  ["quad","quad","Integra una función escalar entre límites y estima el error numérico.",20,"python-scipy"],
  ["trapezoid","trapezoid","Aproxima la integral de valores observados usando trapecios entre puntos.",30,"python-scipy"],
  ["solve-ivp","solve_ivp","Resuelve un problema de valor inicial para una ecuación diferencial ordinaria.",40,"python-scipy"],
]);
group("analisis-de-datos/scipy/ndimage",[
  ["definicion","Procesamiento multidimensional","Aplica filtros y operaciones geométricas a arreglos multidimensionales, como imágenes o mapas de intensidad.",10,"python-scipy"],
  ["gaussian-filter","gaussian_filter","Suaviza un arreglo con un núcleo gaussiano de desviación sigma.",20,"python-scipy"],
  ["label","label","Etiqueta componentes conectados de elementos no nulos.",30,"python-scipy"],
]);
group("analisis-de-datos/scipy/io",[
  ["definicion","Archivos científicos","Lee y escribe formatos científicos, como MATLAB MAT y Matrix Market. Para CSV y Excel suelen usarse otras bibliotecas.",10,"python-scipy"],
  ["mat","MATLAB MAT","savemat escribe variables y loadmat recupera un diccionario de datos.",20,"python-scipy"],
  ["matrix-market","Matrix Market","mmwrite y mmread intercambian matrices densas o dispersas en formato Matrix Market.",30,"python-scipy"],
]);
group("analisis-de-datos/scipy/special",[
  ["definicion","Funciones matemáticas especiales","Incluye funciones matemáticas usadas en probabilidad, modelos numéricos y transformaciones.",10,"python-scipy"],
  ["expit-logit","expit y logit","expit transforma log-odds en probabilidad; logit es su inversa en (0,1).",20,"python-scipy"],
  ["gamma","Gamma y log-gamma","Gamma extiende el factorial: gamma(n)=(n-1)! para enteros positivos. gammaln calcula log del valor absoluto de gamma.",30,"python-scipy"],
]);
group("analisis-de-datos/scipy/constants",[
  ["definicion","Constantes y conversiones","Proporciona constantes matemáticas, físicas y factores de unidades definidos en SI.",10,"python-scipy"],
  ["constantes-fisicas","Constantes físicas","Expone valores físicos y, para physical_constants, unidades e incertidumbres.",20,"python-scipy"],
  ["conversion-unidades","Factores de conversión","Incluye factores para unidades como kilómetro, hora y milla.",30,"python-scipy"],
]);
group("analisis-de-datos/scipy/odr",[
  ["definicion","Regresión por distancia ortogonal","ODR ajusta modelos considerando errores en las variables explicativas y de respuesta. Es un método especializado, distinto de mínimos cuadrados ordinarios.",10,"python-scipy"],
]);
group("analisis-de-datos/seaborn/introduccion",[
  ["definicion","Introducción y entorno","Seaborn es una biblioteca de visualización estadística de Python que utiliza Matplotlib y se integra con pandas.",10,"python-seaborn"],
  ["importacion-y-version","Importación y versión","El alias `sns` permite llamar las funciones de Seaborn; la versión determina qué parámetros existen.",20,"python-seaborn"],
  ["datasets-de-ejemplo","Datasets de ejemplo","`load_dataset()` descarga conjuntos de datos de ejemplo de Seaborn.",30,"python-seaborn"],
  ["figure-y-axes","Figure y Axes","Una Figure es el contenedor completo; un Axes es la zona donde se dibuja un gráfico.",40,"python-seaborn"],
  ["axes-level-y-figure-level","Axes-level y figure-level","Las funciones axes-level devuelven un Axes; las figure-level gestionan su propia figura y suelen devolver un objeto de cuadrícula.",50,"python-seaborn"],
]);
group("analisis-de-datos/seaborn/estructura-de-datos",[
  ["definicion","Estructura de datos","Seaborn puede recibir DataFrames, vectores y otras estructuras; `data` identifica la fuente de los datos.",10,"python-seaborn"],
  ["long-form","Long-form","En formato largo, cada fila es una observación y cada columna una variable.",20,"python-seaborn"],
  ["wide-form","Wide-form","En formato ancho, las series pueden ocupar columnas distintas.",30,"python-seaborn"],
  ["melt","melt","`melt()` de pandas convierte columnas de medidas en filas con una etiqueta de variable.",40,"python-seaborn"],
  ["pivot-y-pivot-table","pivot y pivot_table","`pivot()` reorganiza valores con claves únicas; `pivot_table()` puede agregar combinaciones repetidas.",50,"python-seaborn"],
  ["groupby","groupby","`groupby()` de pandas permite preparar métricas antes de dibujar.",60,"python-seaborn"],
  ["datos-faltantes-y-categorias","Datos faltantes y categorías","Conviene revisar nulos, tipos y categorías antes de graficar; las funciones pueden omitir observaciones incompletas.",70,"python-seaborn"],
]);
group("analisis-de-datos/seaborn/variables-visuales",[
  ["definicion","Variables visuales","Una variable visual representa una columna mediante posición, color, tamaño o forma.",10,"python-seaborn"],
  ["hue","hue","`hue` asigna colores a grupos o valores numéricos.",20,"python-seaborn"],
  ["size-y-sizes","size y sizes","`size` asigna tamaño a una variable; `sizes` controla el intervalo de tamaños.",30,"python-seaborn"],
  ["style-y-markers","style y markers","`style` diferencia grupos mediante formas o estilos de línea.",40,"python-seaborn"],
  ["escalas-semanticas","Escalas semánticas","`hue_norm` y `size_norm` fijan el rango de referencia para variables numéricas.",50,"python-seaborn"],
]);
group("analisis-de-datos/seaborn/graficos-relacionales",[
  ["definicion","Gráficos relacionales","Los gráficos relacionales ayudan a estudiar cómo se relacionan variables cuantitativas o cómo cambian a lo largo del tiempo.",10,"python-seaborn"],
  ["scatterplot","scatterplot","Representa pares de valores como puntos.",20,"python-seaborn"],
  ["lineplot","lineplot","Conecta valores según un orden, y por defecto estima la media de valores repetidos en X para cada grupo.",30,"python-seaborn"],
  ["orden-y-sort","Orden y sort","`lineplot` ordena los valores de X por defecto; `sort=False` conserva el orden de entrada dentro de las series.",40,"python-seaborn"],
  ["units","units","`units` permite dibujar una trayectoria por unidad de muestreo sin agregar líneas entre unidades.",50,"python-seaborn"],
  ["relplot","relplot","Interfaz figure-level para dispersión y líneas con facetas.",60,"python-seaborn"],
]);
group("analisis-de-datos/seaborn/estimacion-y-error",[
  ["definicion","Estimación y barras de error","Algunos gráficos calculan un resumen estadístico y un intervalo automáticamente.",10,"python-seaborn"],
  ["estimator","estimator","Determina la función que resume las observaciones de un grupo.",20,"python-seaborn"],
  ["errorbar-y-none","errorbar y None","`errorbar` indica el método de intervalo; `None` lo desactiva.",30,"python-seaborn"],
  ["desviacion-estandar-y-error-estandar","Desviación estándar y error estándar","`sd` representa dispersión de observaciones; `se` representa incertidumbre de la media mediante su error estándar.",40,"python-seaborn"],
  ["intervalo-percentil","Intervalo percentil","`errorbar=(\"pi\", 90)` muestra el intervalo central de los datos entre percentiles 5 y 95.",50,"python-seaborn"],
  ["intervalo-de-confianza-y-bootstrap","Intervalo de confianza y bootstrap","`ci` estima incertidumbre del estadístico mediante remuestreo con reemplazo; `n_boot` controla las réplicas y `seed` permite repetirlas.",60,"python-seaborn"],
  ["weights","weights","En funciones compatibles, `weights` pondera la media para que observaciones con distinto volumen tengan diferente influencia.",70,"python-seaborn"],
]);
group("analisis-de-datos/seaborn/histogramas",[
  ["definicion","Histogramas","Un histograma agrupa datos numéricos en intervalos y representa su frecuencia o densidad.",10,"python-seaborn"],
  ["bins-y-binwidth","bins y binwidth","`bins` establece los intervalos o su número; `binwidth` establece su anchura.",20,"python-seaborn"],
  ["stat","stat","Controla si la altura representa conteo, frecuencia, probabilidad, porcentaje o densidad.",30,"python-seaborn"],
  ["histograma-con-kde","Histograma con KDE","`kde=True` añade una curva suavizada de distribución.",40,"python-seaborn"],
  ["multiple","multiple","Controla si los histogramas de varios grupos se superponen, apilan, separan o rellenan proporcionalmente.",50,"python-seaborn"],
  ["common-bins-y-common-norm","common_bins y common_norm","`common_bins` comparte bordes de intervalos; `common_norm` decide si se normaliza conjuntamente o por grupo.",60,"python-seaborn"],
  ["histograma-acumulado","Histograma acumulado","`cumulative=True` acumula frecuencias a lo largo de los intervalos.",70,"python-seaborn"],
]);
group("analisis-de-datos/seaborn/densidad-y-acumulada",[
  ["definicion","Densidad y distribución acumulada","KDE estima una distribución continua; ECDF muestra la proporción observada hasta cada valor.",10,"python-seaborn"],
  ["kdeplot-y-bw-adjust","kdeplot y bw_adjust","`bw_adjust` multiplica el ancho de banda seleccionado por el método `bw_method`.",20,"python-seaborn"],
  ["cut-y-clip","cut y clip","`cut` limita la extensión de la rejilla respecto a los datos; `clip` impone límites de evaluación.",30,"python-seaborn"],
  ["kde-bivariada-y-levels","KDE bivariada y levels","Una KDE bivariada estima densidad en dos dimensiones; `levels` controla niveles de contorno.",40,"python-seaborn"],
  ["ecdfplot","ecdfplot","La función de distribución acumulada empírica muestra la fracción de observaciones menor o igual a X.",50,"python-seaborn"],
  ["rugplot","rugplot","Añade marcas pequeñas en las posiciones de las observaciones.",60,"python-seaborn"],
  ["displot","displot","Interfaz figure-level para histogramas, KDE y ECDF.",70,"python-seaborn"],
]);
group("analisis-de-datos/seaborn/barras-y-conteos",[
  ["definicion","Barras y conteos","Los gráficos de barras comparan estimaciones o recuentos por categoría.",10,"python-seaborn"],
  ["barplot","barplot","Muestra una estimación numérica por categoría mediante barras.",20,"python-seaborn"],
  ["countplot","countplot","Cuenta observaciones por categoría sin necesitar una columna numérica.",30,"python-seaborn"],
  ["conteos-relativos","Conteos relativos","`stat=\"percent\"` en countplot muestra porcentajes respecto al total representado.",40,"python-seaborn"],
  ["pointplot","pointplot","Representa estimaciones como puntos, con intervalos opcionales y líneas que facilitan comparar grupos.",50,"python-seaborn"],
  ["barras-horizontales-y-orden","Barras horizontales y orden","El intercambio de `x` e `y` cambia la orientación; `order` fija el orden de categorías.",60,"python-seaborn"],
]);
group("analisis-de-datos/seaborn/distribuciones-categoricas",[
  ["definicion","Distribuciones categóricas","Estos gráficos muestran la distribución de una medida para cada categoría, en vez de resumirla solo por la media.",10,"python-seaborn"],
  ["boxplot","boxplot","La caja va de Q1 a Q3; la línea interior es la mediana. Los bigotes alcanzan los valores observados dentro del umbral definido.",20,"python-seaborn"],
  ["whis-showfliers-y-showmeans","whis, showfliers y showmeans","`whis` ajusta el criterio de los bigotes; `showfliers` y `showmeans` controlan puntos extremos y media.",30,"python-seaborn"],
  ["violinplot","violinplot","Representa densidades suavizadas por categoría; el ancho refleja densidad estimada.",40,"python-seaborn"],
  ["stripplot","stripplot","Muestra observaciones individuales y permite desplazarlas con `jitter`.",50,"python-seaborn"],
  ["swarmplot","swarmplot","Coloca puntos sin superposición mediante desplazamiento a lo largo del eje categórico.",60,"python-seaborn"],
  ["boxenplot","boxenplot","Representa varios cuantiles mediante cajas anidadas para describir mejor las colas.",70,"python-seaborn"],
  ["catplot","catplot","Interfaz figure-level para los gráficos categóricos.",80,"python-seaborn"],
]);
group("analisis-de-datos/seaborn/parametros-categoricos",[
  ["definicion","Parámetros categóricos","Las funciones categóricas permiten controlar el orden, la separación y la representación de los grupos.",10,"python-seaborn"],
  ["order-y-hue-order","order y hue_order","`order` organiza las categorías del eje; `hue_order` organiza los niveles de color.",20,"python-seaborn"],
  ["width-dodge-y-gap","width, dodge y gap","`width` controla el ancho; `dodge` desplaza grupos; `gap` deja espacio entre elementos desplazados en funciones compatibles.",30,"python-seaborn"],
  ["fill-y-split","fill y split","`fill` controla el relleno de figuras compatibles; `split` divide el violín por hue.",40,"python-seaborn"],
  ["native-scale-y-formatter","native_scale y formatter","`native_scale=True` preserva distancias reales en ejes numéricos o de fecha; `formatter` transforma valores usados para agrupar y etiquetar categorías.",50,"python-seaborn"],
  ["orient","orient","`orient` indica la orientación o el eje categórico de funciones compatibles.",60,"python-seaborn"],
  ["formatter","formatter","`formatter` convierte valores en etiquetas categóricas y también interviene en la agrupación.",70,"python-seaborn"],
]);
group("analisis-de-datos/seaborn/mapas-de-calor",[
  ["definicion","Mapas de calor y correlación","Un mapa de calor representa una matriz de valores mediante colores.",10,"python-seaborn"],
  ["correlacion-con-corr","Correlación con corr","`corr()` de pandas calcula la asociación entre columnas numéricas; Pearson mide asociación lineal y Spearman asociación de rangos.",20,"python-seaborn"],
  ["annot-y-fmt","annot y fmt","`annot` muestra valores dentro de las celdas; `fmt` determina su formato.",30,"python-seaborn"],
  ["cmap-center-vmin-y-vmax","cmap, center, vmin y vmax","`cmap` elige la escala de color; `center` fija un punto central y `vmin` y `vmax` fijan los extremos.",40,"python-seaborn"],
  ["mask","mask","`mask` oculta las celdas donde su valor es verdadero.",50,"python-seaborn"],
  ["linewidths-square-y-colorbar","linewidths, square y colorbar","`linewidths` separa celdas, `square` iguala su forma y `cbar` controla la barra de color.",60,"python-seaborn"],
  ["clustermap","clustermap","Agrupa filas y columnas según similitud y las reordena mediante clustering jerárquico.",70,"python-seaborn"],
]);
group("analisis-de-datos/seaborn/relaciones-multiples",[
  ["definicion","Relaciones conjuntas y múltiples","Las vistas conjuntas y matrices de gráficos muestran varias distribuciones y relaciones sin tener que dibujarlas una por una.",10,"python-seaborn"],
  ["jointplot","jointplot","Combina un gráfico bivariado con gráficos marginales.",20,"python-seaborn"],
  ["pairplot","pairplot","Genera gráficos para combinaciones de variables numéricas.",30,"python-seaborn"],
  ["corner-y-diag-kind","corner y diag_kind","`corner=True` elimina la mitad redundante; `diag_kind` define las distribuciones de la diagonal.",40,"python-seaborn"],
]);
group("analisis-de-datos/seaborn/regresion",[
  ["definicion","Regresión","Las funciones de regresión de Seaborn visualizan una relación ajustada entre variables.",10,"python-seaborn"],
  ["regplot-y-ci","regplot y ci","`regplot` muestra observaciones, ajuste y, si se solicita, intervalo de confianza mediante `ci`.",20,"python-seaborn"],
  ["regresion-polinomica","Regresión polinómica","`order` indica el grado del polinomio que se ajusta.",30,"python-seaborn"],
  ["logistic-lowess-y-robust","logistic, lowess y robust","Las opciones activan respectivamente regresión logística, suavizado local o ajuste robusto frente a valores extremos.",40,"python-seaborn"],
  ["suavizado-local-y-ajuste-robusto","Suavizado local y ajuste robusto","LOWESS explora relaciones no lineales sin imponer un polinomio global; el ajuste robusto reduce la influencia de observaciones extremas.",50,"python-seaborn"],
  ["ajuste-robusto","Ajuste robusto","`robust=True` usa un modelo resistente a ciertos valores extremos.",60,"python-seaborn"],
  ["x-bins","x_bins","`x_bins` agrupa X para mostrar estimaciones de Y por intervalos; el ajuste sigue usando los datos originales.",70,"python-seaborn"],
  ["lmplot","lmplot","Interfaz figure-level que permite ajustar una regresión por grupo o faceta.",80,"python-seaborn"],
  ["residplot","residplot","Grafica los residuos de un ajuste, es decir, valor observado menos valor ajustado.",90,"python-seaborn"],
]);
group("analisis-de-datos/seaborn/temas-y-estilos",[
  ["definicion","Temas, estilos y contexto","Los temas de Seaborn ajustan parámetros globales de Matplotlib para unificar la apariencia de los gráficos.",10,"python-seaborn"],
  ["set-style-y-axes-style","set_style y axes_style","`set_style` cambia la apariencia de los ejes; `axes_style` puede usarse como contexto temporal.",20,"python-seaborn"],
  ["set-context-y-plotting-context","set_context y plotting_context","Cambian tamaños de líneas, texto y otros elementos según el medio de presentación.",30,"python-seaborn"],
  ["rc-y-font-scale","rc y font_scale","`rc` permite ajustar parámetros concretos de Matplotlib; `font_scale` modifica la escala de texto.",40,"python-seaborn"],
  ["despine","despine","Quita bordes de los ejes, por defecto superior y derecho.",50,"python-seaborn"],
]);
group("analisis-de-datos/seaborn/paletas-y-colores",[
  ["definicion","Paletas y colores","Las paletas asignan colores a valores categóricos o numéricos.",10,"python-seaborn"],
  ["set-palette-y-color-palette","set_palette y color_palette","`set_palette` modifica la paleta activa; `color_palette` devuelve colores o un mapa de color según la opción.",20,"python-seaborn"],
  ["paletas-cualitativas-y-accesibilidad","Paletas cualitativas y accesibilidad","Las paletas cualitativas distinguen categorías sin indicar magnitud.",30,"python-seaborn"],
  ["paletas-secuenciales-y-divergentes","Paletas secuenciales y divergentes","Una secuencial representa magnitud creciente; una divergente representa dos direcciones respecto a un centro.",40,"python-seaborn"],
  ["light-palette-y-dark-palette","light_palette y dark_palette","Crean gradientes desde un color claro u oscuro hasta el color elegido.",50,"python-seaborn"],
  ["diverging-palette-y-blend-palette","diverging_palette y blend_palette","`diverging_palette` construye un gradiente de dos tonos; `blend_palette` interpola una lista de colores.",60,"python-seaborn"],
  ["paletas-explicitas","Paletas explícitas","Un diccionario permite asignar un color estable a cada categoría.",70,"python-seaborn"],
  ["blend-palette","blend_palette","`blend_palette` interpola colores de una lista para generar una paleta o mapa de color.",80,"python-seaborn"],
]);
group("analisis-de-datos/seaborn/personalizacion",[
  ["definicion","Personalización con Matplotlib","Seaborn devuelve objetos que se pueden ajustar con Matplotlib para controlar títulos, etiquetas, escalas y detalles.",10,"python-seaborn"],
  ["tamano-y-subplots","Tamaño y subplots","`plt.figure(figsize=...)` configura una figura; `plt.subplots()` crea figura y uno o más Axes.",20,"python-seaborn"],
  ["titulos-y-etiquetas","Títulos y etiquetas","`set_title`, `set_xlabel` y `set_ylabel` cambian los textos; las funciones `plt.title`, `plt.xlabel` y `plt.ylabel` actúan sobre el Axes actual.",30,"python-seaborn"],
  ["limites-y-escalas","Límites y escalas","`set_xlim` y `set_ylim` cambian el rango visible; `set_xscale` y `set_yscale` cambian la escala.",40,"python-seaborn"],
  ["log-scale","log_scale","Varias funciones de Seaborn aceptan `log_scale` para configurar escalas antes o durante el cálculo estadístico.",50,"python-seaborn"],
  ["rotacion-de-etiquetas","Rotación de etiquetas","`tick_params` o `plt.xticks(rotation=...)` permiten girar etiquetas de los ejes.",60,"python-seaborn"],
  ["anotaciones","Anotaciones","`annotate` añade texto asociado a una coordenada; `bar_label` etiqueta las barras.",70,"python-seaborn"],
  ["leyendas-y-move-legend","Leyendas y move_legend","`legend` controla la presencia de la leyenda; `move_legend` vuelve a crearla en otra posición.",80,"python-seaborn"],
  ["alpha-color-marker-y-linewidth","alpha, color, marker y linewidth","Estos parámetros controlan transparencia, color fijo, símbolos y grosor de líneas o bordes.",90,"python-seaborn"],
  ["superposicion-de-graficos","Superposición de gráficos","Varias funciones axes-level pueden dibujar sobre el mismo Axes.",100,"python-seaborn"],
  ["mostrar-y-exportar","Mostrar y exportar","`plt.show()` muestra figuras; `savefig()` exporta imágenes o documentos vectoriales.",110,"python-seaborn"],
  ["anotacion-de-puntos","Anotación de puntos","`ax.annotate()` sitúa texto asociado a una coordenada, con un desplazamiento opcional.",120,"python-seaborn"],
]);
group("analisis-de-datos/seaborn/facetas-y-cuadriculas",[
  ["definicion","Facetas y cuadrículas","Las facetas dividen datos en paneles según categorías para comparar patrones con la misma estructura.",10,"python-seaborn"],
  ["row-col-y-col-wrap","row, col y col_wrap","`row` separa por filas, `col` por columnas y `col_wrap` distribuye una serie de columnas en varias filas.",20,"python-seaborn"],
  ["height-y-aspect","height y aspect","`height` es la altura en pulgadas de cada panel; `aspect` es ancho dividido entre altura.",30,"python-seaborn"],
  ["sharex-y-sharey","sharex y sharey","Controlan si los paneles comparten escalas de eje.",40,"python-seaborn"],
  ["facetgrid-y-map","FacetGrid y map","`FacetGrid` crea la cuadrícula; `map` aplica una función pasando vectores por panel.",50,"python-seaborn"],
  ["map-dataframe","map_dataframe","Pasa a la función el DataFrame de cada faceta mediante `data`.",60,"python-seaborn"],
  ["personalizacion-de-grids","Personalización de grids","Los objetos de cuadrícula permiten definir títulos, etiquetas y acceder a sus Axes.",70,"python-seaborn"],
  ["pairgrid","PairGrid","Permite elegir una función diferente para la diagonal y para cada triángulo de una matriz de relaciones.",80,"python-seaborn"],
  ["jointgrid","JointGrid","Permite configurar por separado el gráfico conjunto y las distribuciones marginales.",90,"python-seaborn"],
]);
group("analisis-de-datos/seaborn/estadistica-descriptiva",[
  ["definicion","Estadística descriptiva para visualizar","La estadística descriptiva resume el centro, dispersión y forma de los datos; Seaborn visualiza estas características.",10,"python-seaborn"],
  ["media-mediana-y-moda","Media, mediana y moda","La media promedia valores, la mediana divide los datos ordenados y la moda identifica los más frecuentes.",20,"python-seaborn"],
  ["varianza-y-desviacion-estandar","Varianza y desviación estándar","Miden dispersión; la varianza usa unidades al cuadrado y la desviación estándar vuelve a las unidades originales.",30,"python-seaborn"],
  ["cuartiles-percentiles-e-iqr","Cuartiles, percentiles e IQR","Los cuartiles son percentiles 25, 50 y 75; IQR es Q3 menos Q1.",40,"python-seaborn"],
  ["outliers","Outliers","Un criterio descriptivo frecuente marca valores fuera de Q1−1.5×IQR y Q3+1.5×IQR.",50,"python-seaborn"],
  ["frecuencia-y-asimetria","Frecuencia y asimetría","La frecuencia describe cuántas observaciones hay; la asimetría describe el desequilibrio entre las colas de la distribución.",60,"python-seaborn"],
  ["correlacion-y-causalidad","Correlación y causalidad","La correlación mide asociación; una asociación puede surgir por confusión, selección o coincidencia.",70,"python-seaborn"],
]);
group("analisis-de-datos/seaborn/objects-plot",[
  ["definicion","Objects API: Plot y capas","`seaborn.objects` ofrece una interfaz declarativa: se define qué variables representar, qué marcas usar y qué transformaciones aplicar.",10,"python-seaborn"],
  ["plot-y-propiedades","Plot y propiedades","`Plot` asigna variables a propiedades como `x`, `y`, `color` y `pointsize`.",20,"python-seaborn"],
  ["add-y-capas","add y capas","`add()` añade una marca con cero o más transformaciones; varias llamadas superponen capas.",30,"python-seaborn"],
  ["marcas-dot-dots-line-y-path","Marcas Dot, Dots, Line y Path","`Dot` y `Dots` representan puntos; `Line` conecta según el orden de orientación y `Path` conserva el orden de entrada.",40,"python-seaborn"],
  ["bar-bars-y-area","Bar, Bars y Area","Bar y Bars representan magnitudes desde una base; Area rellena el espacio entre la base y la curva.",50,"python-seaborn"],
  ["text-dash-range-y-band","Text, Dash, Range y Band","Text muestra etiquetas; Dash representa segmentos orientados; Range y Band representan intervalos con líneas o relleno.",60,"python-seaborn"],
  ["marcas-de-texto","Marcas de texto","`Text` utiliza la propiedad `text` para colocar etiquetas en coordenadas de datos.",70,"python-seaborn"],
  ["barras-de-histograma-y-marcas-de-intervalo","Barras de histograma y marcas de intervalo","`Bars` es una marca eficiente para histogramas; `Band` representa un intervalo relleno.",80,"python-seaborn"],
]);
group("analisis-de-datos/seaborn/objects-estadistica",[
  ["definicion","Objects API: transformaciones estadísticas","Las transformaciones estadísticas de Objects convierten observaciones en resúmenes antes de dibujarlas.",10,"python-seaborn"],
  ["agg-y-est","Agg y Est","Agg produce un estadístico por grupo; Est añade un intervalo asociado al estadístico.",20,"python-seaborn"],
  ["hist-y-count","Hist y Count","Hist agrupa una medida en intervalos; Count cuenta observaciones dentro de grupos.",30,"python-seaborn"],
  ["hist-y-kde","Hist y KDE","Hist estima frecuencias por intervalos; KDE estima densidad suave.",40,"python-seaborn"],
  ["perc","Perc","`Perc` reemplaza observaciones por percentiles de los grupos.",50,"python-seaborn"],
  ["polyfit","PolyFit","`PolyFit` ajusta un polinomio y genera valores predichos para representarlo.",60,"python-seaborn"],
]);
group("analisis-de-datos/seaborn/objects-posicion-y-escalas",[
  ["definicion","Objects API: posición y escalas","Las transformaciones de posición modifican dónde se dibujan las marcas; las escalas traducen valores a propiedades gráficas.",10,"python-seaborn"],
  ["dodge-y-stack","Dodge y Stack","Dodge separa marcas que coinciden en posición; Stack las apila.",20,"python-seaborn"],
  ["jitter-y-shift","Jitter y Shift","Jitter introduce desplazamiento aleatorio controlado; Shift aplica un desplazamiento fijo.",30,"python-seaborn"],
  ["norm","Norm","Norm divide valores agregados por una referencia, por defecto su suma, dentro de los grupos definidos.",40,"python-seaborn"],
  ["scale-y-tipos-de-escala","scale y tipos de escala","`Nominal` representa categorías, `Continuous` valores numéricos, `Temporal` fechas y `Boolean` valores lógicos.",50,"python-seaborn"],
  ["label-limit-y-theme","label, limit y theme","Estos métodos cambian etiquetas, límites visibles y parámetros de apariencia en la interfaz Objects.",60,"python-seaborn"],
  ["shift","Shift","`Shift` mueve marcas una distancia fija en unidades de la escala correspondiente.",70,"python-seaborn"],
  ["escalas-continuas","Escalas continuas","`Continuous` permite especificar transformaciones y rangos para escalas numéricas.",80,"python-seaborn"],
]);
group("analisis-de-datos/seaborn/objects-composicion",[
  ["definicion","Objects API: composición y exportación","Objects puede dividir gráficos en facetas, construir pares de variables y controlar el diseño.",10,"python-seaborn"],
  ["facet-y-layout","facet y layout","`facet` especifica variables para filas o columnas; `layout` ajusta el tamaño de la figura y su disposición.",20,"python-seaborn"],
  ["pair","pair","`pair()` crea combinaciones de variables en los ejes.",30,"python-seaborn"],
  ["show-save-y-on","show, save y on","`show()` muestra el gráfico; `save()` lo exporta; `on()` dirige el dibujo a un objeto de Matplotlib compatible.",40,"python-seaborn"],
]);
group("analisis-de-datos/seaborn/analisis-exploratorio",[
  ["definicion","Análisis exploratorio y comunicación","El análisis exploratorio (EDA) combina resúmenes y gráficos para detectar patrones, valores faltantes y posibles errores antes de extraer conclusiones.",10,"python-seaborn"],
  ["elegir-el-grafico-adecuado","Elegir el gráfico adecuado","Usa líneas para evolución, barras para comparaciones, histogramas o cajas para distribuciones y dispersión para relaciones.",20,"python-seaborn"],
  ["kpis-y-tasas","KPIs y tasas","Un KPI debe tener numerador, denominador, periodo y unidad definidos.",30,"python-seaborn"],
  ["comparacion-temporal","Comparación temporal","Una comparación temporal exige fechas ordenadas y una agregación consistente.",40,"python-seaborn"],
  ["segmentacion","Segmentación","Segmentar consiste en comparar subconjuntos de negocio sin perder el contexto de las métricas.",50,"python-seaborn"],
  ["visualizacion-no-enganosa","Visualización no engañosa","Ejes truncados, intervalos inconsistentes y agregaciones incorrectas pueden distorsionar la interpretación.",60,"python-seaborn"],
  ["comunicar-conclusiones","Comunicar conclusiones","Una visualización de negocio debe indicar qué se observó, en qué periodo y con qué limitaciones.",70,"python-seaborn"],
]);
group("analisis-de-datos/seaborn/compatibilidad",[
  ["definicion","Compatibilidad entre versiones","La API de Seaborn cambia entre versiones, por lo que una función o parámetro puede estar disponible o desaconsejado según el entorno.",10,"python-seaborn"],
  ["ci-y-errorbar","ci y errorbar","Desde 0.12 las funciones de estimación como barplot y lineplot utilizan `errorbar` en lugar de `ci`; regplot conserva `ci`.",20,"python-seaborn"],
  ["distplot-y-sus-reemplazos","distplot y sus reemplazos","`distplot()` está obsoleto; histplot, kdeplot y displot son las alternativas actuales.",30,"python-seaborn"],
  ["cambios-categoricos-en-0-13","Cambios categóricos en 0.13","La versión 0.13 introdujo cambios en color, escalas y opciones categóricas; desde 0.13.2 algunas funciones admiten weights.",40,"python-seaborn"],
]);
group("analisis-de-datos/snowflake/arquitectura",[
  ["definicion","Arquitectura","Snowflake separa los datos persistentes, el cómputo y los servicios de control para que puedan administrarse independientemente.",10,false],
  ["storage","Storage","El almacenamiento conserva los datos de las tablas estándar en un formato columnar administrado por Snowflake.",20,false],
  ["compute-y-cloud-services","Compute y Cloud Services","Compute aporta CPU y memoria para procesar; Cloud Services coordina autenticación, catálogo, optimización y otros servicios.",30,false],
  ["organizacion-y-nube","Organización y nube","Una organización agrupa cuentas; cada cuenta pertenece a una región y plataforma cloud (AWS, Azure o Google Cloud).",40,false],
  ["micro-partitions","Micro-partitions","Snowflake divide automáticamente los datos de tablas estándar en unidades físicas columnares con metadatos.",50,false],
]);
group("analisis-de-datos/snowflake/contexto-y-snowsight",[
  ["definicion","Contexto y Snowsight","Una sesión conserva el rol, warehouse, base y esquema que se usan al resolver nombres y ejecutar operaciones.",10,false],
  ["database-y-schema","Database y Schema","Una base contiene esquemas; un esquema contiene objetos como tablas y vistas.",20,false],
  ["use-role-y-use-warehouse","USE ROLE y USE WAREHOUSE","USE cambia el rol o warehouse activo y también permite seleccionar base y esquema.",30,false],
  ["identificadores-y-mayusculas","Identificadores y mayúsculas","Los nombres sin comillas dobles se normalizan a mayúsculas; entre comillas conservan su escritura por defecto.",40,false],
  ["snowsight-y-worksheets","Snowsight y Worksheets","Snowsight permite explorar objetos, ejecutar SQL y revisar resultados e historial.",50,false],
  ["notebooks","Notebooks","Los notebooks combinan celdas SQL, Python y texto para análisis reproducible.",60,false],
]);
group("analisis-de-datos/snowflake/virtual-warehouses",[
  ["definicion","Virtual Warehouses","Un virtual warehouse es un recurso de cómputo independiente que ejecuta consultas, cargas y DML.",10,false],
  ["sizing-y-scale-up","Sizing y scale up","Aumentar el tamaño asigna más recursos a cada clúster para cargas que lo necesitan.",20,false],
  ["auto-suspend-y-auto-resume","Auto-suspend y auto-resume","La suspensión automática detiene el cómputo tras inactividad; la reanudación automática lo activa cuando una operación lo requiere.",30,false],
  ["scale-out-y-multi-cluster","Scale out y multi-cluster","Un warehouse multi-cluster puede añadir clústeres para atender consultas concurrentes.",40,false],
  ["suspender-y-reanudar","Suspender y reanudar","SUSPEND y RESUME permiten controlar manualmente el estado del warehouse.",50,false],
]);
group("analisis-de-datos/snowflake/select-y-filtros",[
  ["definicion","SELECT y filtros","SELECT elige columnas o expresiones; FROM indica la fuente, WHERE filtra filas.",10,false],
  ["alias-y-comentarios","Alias y comentarios","AS asigna un nombre al resultado; los comentarios -- y /* */ documentan consultas.",20,false],
  ["select-exclude-replace-y-rename","SELECT EXCLUDE, REPLACE y RENAME","Snowflake amplía SELECT * para excluir, sustituir expresiones o renombrar columnas del resultado.",30,false],
  ["operadores-and-or-not","Operadores AND, OR, NOT","Los operadores lógicos combinan condiciones; AND tiene precedencia sobre OR.",40,false],
  ["in-y-between","IN y BETWEEN","IN compara con una lista; BETWEEN incluye ambos límites.",50,false],
  ["like-ilike-y-patrones","LIKE, ILIKE y patrones","LIKE compara patrones sensibles a mayúsculas; ILIKE ignora esa diferencia. % representa cero o más caracteres y _ uno.",60,false],
  ["order-by-limit-y-offset","ORDER BY, LIMIT y OFFSET","ORDER BY ordena el resultado; LIMIT limita filas y OFFSET omite las primeras.",70,false],
  ["distinct","DISTINCT","DISTINCT elimina combinaciones de valores repetidas del resultado.",80,false],
]);
group("analisis-de-datos/snowflake/null-y-condicionales",[
  ["definicion","NULL y condicionales","NULL representa un valor ausente o desconocido; una condición puede ser TRUE, FALSE o UNKNOWN.",10,false],
  ["is-not-null-e-igualdad-segura","IS NOT NULL e igualdad segura","IS NOT NULL descarta ausentes; IS NOT DISTINCT FROM compara también dos NULL como iguales.",20,false],
  ["coalesce-nvl-y-nullif","COALESCE, NVL y NULLIF","COALESCE elige el primer valor no nulo, NVL ofrece dos alternativas y NULLIF devuelve NULL si dos valores son iguales.",30,false],
  ["case-e-iff","CASE e IFF","CASE elige entre varias condiciones; IFF(condición, valor_si_true, otro) resuelve dos ramas.",40,false],
]);
group("analisis-de-datos/snowflake/tipos-y-conversiones",[
  ["definicion","Tipos y conversiones","Los tipos definen cómo se almacenan e interpretan valores; convertir explícitamente evita ambigüedades.",10,false],
  ["number-float-varchar-boolean","NUMBER, FLOAT, VARCHAR, BOOLEAN","NUMBER representa números de precisión fija, FLOAT aproximados, VARCHAR texto y BOOLEAN valores lógicos.",20,false],
  ["cast-y-try-cast","CAST, :: y TRY_CAST","CAST y :: convierten tipos; TRY_CAST devuelve NULL para conversiones admitidas que fallan.",30,false],
  ["date-y-timestamp","DATE y TIMESTAMP","DATE representa un día; TIMESTAMP_NTZ no guarda zona, LTZ usa zona de sesión al mostrar y TZ conserva un offset.",40,false],
]);
group("analisis-de-datos/snowflake/funciones-de-texto-y-numeros",[
  ["definicion","Funciones de texto y números","Las funciones escalares calculan un valor por fila, sin agrupar el resultado.",10,false],
  ["upper-lower-length-y-trim","UPPER, LOWER, LENGTH y TRIM","Cambian capitalización, miden caracteres y eliminan espacios de los extremos.",20,false],
  ["substring-replace-y-concat","SUBSTRING, REPLACE y CONCAT","SUBSTRING extrae parte del texto, REPLACE sustituye apariciones y CONCAT une cadenas.",30,false],
  ["split-y-regexp","SPLIT y REGEXP","SPLIT devuelve un ARRAY; REGEXP_LIKE prueba una expresión regular y REGEXP_REPLACE transforma coincidencias.",40,false],
  ["round-abs-ceil-floor-y-mod","ROUND, ABS, CEIL, FLOOR y MOD","Redondean, obtienen magnitud, techo, piso y residuo.",50,false],
]);
group("analisis-de-datos/snowflake/fechas-y-series-temporales",[
  ["definicion","Fechas y series temporales","Las funciones de fechas extraen componentes, agrupan periodos y calculan diferencias.",10,false],
  ["year-month-y-extract","YEAR, MONTH y EXTRACT","Extraen componentes de una fecha; EXTRACT permite elegir la unidad.",20,false],
  ["dateadd-datediff-y-current-date","DATEADD, DATEDIFF y CURRENT_DATE","DATEADD desplaza una fecha; DATEDIFF mide la diferencia en la unidad elegida; CURRENT_DATE usa la zona de sesión.",30,false],
  ["date-trunc-time-slice-y-to-char","DATE_TRUNC, TIME_SLICE y TO_CHAR","DATE_TRUNC baja a una unidad; TIME_SLICE asigna intervalos regulares; TO_CHAR formatea texto.",40,false],
  ["rangos-de-fechas","Rangos de fechas","Los filtros semiabiertos incluyen el comienzo y excluyen el inicio del periodo siguiente.",50,false],
]);
group("analisis-de-datos/snowflake/agregacion-y-group-by",[
  ["definicion","Agregación y GROUP BY","Una agregación reduce varias filas a un valor; GROUP BY define grupos sobre los que se calcula.",10,false],
  ["count-y-count-distinct","COUNT y COUNT DISTINCT","COUNT(*) cuenta filas, COUNT(columna) cuenta valores no nulos y COUNT(DISTINCT columna) cuenta distintos no nulos.",20,false],
  ["sum-avg-min-y-max","SUM, AVG, MIN y MAX","Suman, promedian y encuentran extremos, ignorando NULL.",30,false],
  ["count-if-y-agregacion-condicional","COUNT_IF y agregación condicional","COUNT_IF cuenta condiciones verdaderas; SUM de CASE permite construir métricas condicionadas.",40,false],
  ["listagg","LISTAGG","LISTAGG concatena valores en un grupo como texto y WITHIN GROUP fija el orden.",50,false],
  ["having-y-group-by-all","HAVING y GROUP BY ALL","HAVING filtra grupos; GROUP BY ALL agrupa por las expresiones no agregadas del SELECT.",60,false],
  ["rollup-cube-y-grouping-sets","ROLLUP, CUBE y GROUPING SETS","Generan subtotales por distintas combinaciones de dimensiones; GROUPING identifica columnas agregadas a un nivel superior.",70,false],
  ["median-percentiles-y-aproximaciones","MEDIAN, percentiles y aproximaciones","MEDIAN obtiene el centro; PERCENTILE_CONT interpola un percentil; APPROX_COUNT_DISTINCT estima cardinalidad.",80,false],
]);
group("analisis-de-datos/snowflake/join-y-cardinalidad",[
  ["definicion","JOIN y cardinalidad","JOIN combina filas según una condición; el número de coincidencias determina cuántas filas genera.",10,false],
  ["inner-join-on-y-using","INNER JOIN, ON y USING","INNER JOIN devuelve coincidencias; USING simplifica la igualdad cuando las columnas tienen el mismo nombre.",20,false],
  ["left-right-y-full-outer-join","LEFT, RIGHT y FULL OUTER JOIN","Los joins externos conservan filas sin coincidencia del lado elegido (o de ambos lados en FULL).",30,false],
  ["anti-join-y-semi-join","Anti join y semi join","Un anti join busca filas sin coincidencia; un semi join comprueba existencia sin multiplicar filas.",40,false],
  ["filtros-en-on-y-where","Filtros en ON y WHERE","En un LEFT JOIN un filtro en ON limita coincidencias sin eliminar la fila izquierda; en WHERE puede eliminarla.",50,false],
  ["cross-join-y-self-join","CROSS JOIN y self join","CROSS JOIN combina cada fila con todas las de la otra fuente; self join une una tabla consigo misma mediante alias.",60,false],
  ["join-multiple-y-granularidad","JOIN múltiple y granularidad","Cada join puede cambiar la granularidad: pedido, línea o cliente.",70,false],
  ["asof-join","ASOF JOIN","Busca la fila temporal más cercana de la derecha que satisface la dirección definida en MATCH_CONDITION.",80,false],
]);
group("analisis-de-datos/snowflake/subconsultas-conjuntos-y-cte",[
  ["definicion","Subconsultas, conjuntos y CTE","Una consulta puede consumir el resultado de otra mediante subconsultas, CTE o tablas derivadas.",10,false],
  ["subconsulta-escalar-y-correlacionada","Subconsulta escalar y correlacionada","Una escalar devuelve un único valor; una correlacionada depende de la fila exterior.",20,false],
  ["in-exists-any-y-all","IN, EXISTS, ANY y ALL","IN verifica pertenencia, EXISTS existencia, ANY/SOME al menos una comparación y ALL todas las comparaciones.",30,false],
  ["cte-y-multiples-with","CTE y múltiples WITH","WITH define resultados con nombre para una sola sentencia; los CTE posteriores pueden leer los anteriores.",40,false],
  ["cte-recursivo-y-connect-by","CTE recursivo y CONNECT BY","Un CTE recursivo usa un término inicial y otro que consume la iteración anterior; CONNECT BY permite recorrer jerarquías.",50,false],
  ["union-union-all-y-by-name","UNION, UNION ALL y BY NAME","UNION elimina duplicados; UNION ALL los conserva; BY NAME alinea columnas por nombre en Snowflake.",60,false],
  ["intersect-y-except","INTERSECT y EXCEPT","INTERSECT conserva filas compartidas; EXCEPT (MINUS) conserva las de la izquierda que no están a la derecha.",70,false],
]);
group("analisis-de-datos/snowflake/funciones-de-ventana-y-qualify",[
  ["definicion","Funciones de ventana y QUALIFY","Una ventana calcula sobre filas relacionadas sin colapsarlas como GROUP BY.",10,false],
  ["partition-by-y-order-by","PARTITION BY y ORDER BY","PARTITION BY separa ventanas; ORDER BY establece el orden del cálculo dentro de cada una.",20,false],
  ["row-number-rank-y-dense-rank","ROW_NUMBER, RANK y DENSE_RANK","ROW_NUMBER da posiciones únicas; RANK comparte puestos con saltos; DENSE_RANK comparte puestos sin saltos.",30,false],
  ["lag-lead-y-first-value","LAG, LEAD y FIRST_VALUE","LAG/LEAD leen filas anteriores/siguientes; FIRST_VALUE obtiene el primer valor del marco.",40,false],
  ["last-value-y-marcos-rows-range","LAST_VALUE y marcos ROWS/RANGE","ROWS cuenta filas físicas de la ventana; RANGE agrupa por valores del orden; LAST_VALUE lee el último valor del marco.",50,false],
  ["promedio-movil","Promedio móvil","Un marco acotado aplica una agregación a las últimas filas o a un intervalo.",60,false],
  ["ntile-percent-rank-y-cume-dist","NTILE, PERCENT_RANK y CUME_DIST","NTILE divide filas en cubetas; PERCENT_RANK mide posición relativa y CUME_DIST proporción acumulada de filas.",70,false],
  ["qualify","QUALIFY","QUALIFY filtra después de calcular las funciones de ventana, sin requerir un CTE adicional.",80,false],
  ["ratio-to-report","RATIO_TO_REPORT","Calcula el valor de una fila dividido por la suma de su partición.",90,false],
]);
group("analisis-de-datos/snowflake/transformaciones-y-utilidades-sql",[
  ["definicion","Transformaciones y utilidades SQL","Las transformaciones reorganizan resultados, generan filas o reutilizan salidas sin cambiar necesariamente tablas fuente.",10,false],
  ["pivot","PIVOT","PIVOT convierte valores de una dimensión en columnas mediante una agregación.",20,false],
  ["unpivot","UNPIVOT","UNPIVOT transforma columnas en filas de atributo y valor; por defecto excluye NULL.",30,false],
  ["tablesample","TABLESAMPLE","SAMPLE/TABLESAMPLE obtiene una muestra por filas o bloques según el método.",40,false],
  ["result-scan-y-last-query-id","RESULT_SCAN y LAST_QUERY_ID","RESULT_SCAN permite consultar un resultado previo autorizado, normalmente hasta 24 horas después.",50,false],
  ["match-recognize","MATCH_RECOGNIZE","Busca patrones de secuencias de filas con PARTITION BY, ORDER BY, PATTERN y DEFINE.",60,false],
  ["orden-logico-y-fisico","Orden lógico y físico","FROM/JOIN, WHERE, GROUP BY, HAVING, ventanas, QUALIFY, DISTINCT, ORDER BY y LIMIT describen el procesamiento lógico; el optimizador decide el plan real.",70,false],
]);
group("analisis-de-datos/snowflake/objetos-y-ddl",[
  ["definicion","Objetos y DDL","DDL define objetos de la base de datos; CREATE, ALTER y DROP cambian su estructura.",10,false],
  ["create-alter-drop-y-truncate","CREATE, ALTER, DROP y TRUNCATE","CREATE crea objetos, ALTER modifica estructura, DROP elimina el objeto y TRUNCATE vacía sus filas.",20,false],
  ["permanent-temporary-y-transient","Permanent, Temporary y Transient","Las permanentes persisten y tienen protección de recuperación; las temporales viven en la sesión y las transient persisten sin Fail-safe.",30,false],
  ["primary-key-foreign-key-y-unique","PRIMARY KEY, FOREIGN KEY y UNIQUE","En tablas estándar PK, FK y UNIQUE describen relaciones pero no se comprueban automáticamente; las tablas hybrid sí aplican esas restricciones.",40,false],
  ["not-null-default-y-check","NOT NULL, DEFAULT y CHECK","NOT NULL impide ausentes, DEFAULT asigna un valor omitido y CHECK impone condiciones en tablas estándar compatibles con la funcionalidad actual.",50,false],
  ["sequences-nextval-e-identity","Sequences, NEXTVAL e IDENTITY","Las secuencias y las columnas IDENTITY/AUTOINCREMENT generan identificadores numéricos.",60,false],
  ["show-describe-y-get-ddl","SHOW, DESCRIBE y GET_DDL","SHOW lista objetos visibles, DESCRIBE muestra estructura y GET_DDL devuelve SQL de definición.",70,false],
]);
group("analisis-de-datos/snowflake/dml-y-transacciones",[
  ["definicion","DML y transacciones","DML modifica filas; INSERT agrega, UPDATE cambia, DELETE elimina y MERGE combina operaciones según coincidencia.",10,false],
  ["insert-update-y-delete","INSERT, UPDATE y DELETE","INSERT agrega filas; UPDATE y DELETE actúan sobre las filas que cumplen WHERE.",20,false],
  ["merge-y-upsert","MERGE y upsert","MERGE modifica o inserta registros según una clave de coincidencia; también puede eliminar con una rama adecuada.",30,false],
  ["begin-commit-y-rollback","BEGIN, COMMIT y ROLLBACK","BEGIN inicia una transacción explícita; COMMIT confirma sus cambios y ROLLBACK los deshace.",40,false],
  ["autocommit-y-aislamiento","AUTOCOMMIT y aislamiento","AUTOCOMMIT confirma sentencias fuera de una transacción explícita por defecto; Snowflake emplea READ COMMITTED en tablas estándar.",50,false],
]);
group("analisis-de-datos/snowflake/vistas-y-tablas-especializadas",[
  ["definicion","Vistas y tablas especializadas","Una vista almacena una definición de consulta y una tabla almacena datos; hay variantes para necesidades de acceso, frescura y compatibilidad.",10,false],
  ["secure-views","Secure Views","Una secure view reduce la exposición de su definición y de ciertos detalles internos ante consumidores no propietarios.",20,false],
  ["materialized-views","Materialized Views","Una vista materializada mantiene resultados persistidos para consultas compatibles y requiere mantenimiento automático.",30,false],
  ["external-tables","External Tables","Una external table expone archivos externos mediante metadatos, sin cargar las filas a una tabla estándar de Snowflake.",40,false],
  ["hybrid-tables-e-indices","Hybrid Tables e índices","Hybrid Tables están orientadas a cargas operativas de baja latencia y aplican PK/FK/UNIQUE; admiten índices secundarios.",50,false],
  ["iceberg-external-volumes-y-catalogo","Iceberg, External Volumes y catálogo","Iceberg es un formato abierto de tablas; un external volume autoriza almacenamiento de nube y una catalog integration conecta catálogos compatibles cuando procede.",60,false],
  ["delta-direct","Delta Direct","Permite consultar datos Delta Lake mediante las opciones de interoperabilidad de Snowflake compatibles con ese formato.",70,false],
]);
group("analisis-de-datos/snowflake/time-travel-y-clonacion",[
  ["definicion","Time Travel y clonación","Time Travel permite consultar estados históricos y restaurar objetos dentro de su retención configurada.",10,false],
  ["at-y-before","AT y BEFORE","AT consulta un instante histórico; BEFORE recupera el estado anterior a un punto o sentencia.",20,false],
  ["undrop","UNDROP","UNDROP recupera objetos eliminados durante el periodo de Time Travel.",30,false],
  ["zero-copy-cloning","Zero-copy Cloning","CLONE crea una copia lógica de un objeto compatible compartiendo inicialmente almacenamiento, hasta que las modificaciones divergen.",40,false],
  ["fail-safe","Fail-safe","Fail-safe ofrece recuperación gestionada por Snowflake después de Time Travel para datos elegibles de tablas permanentes.",50,false],
]);
group("analisis-de-datos/snowflake/variables-y-snowflake-scripting",[
  ["definicion","Variables y Snowflake Scripting","Las variables permiten reutilizar valores y Snowflake Scripting añade bloques procedimentales al SQL.",10,false],
  ["identifier-y-sql-dinamico","IDENTIFIER y SQL dinámico","IDENTIFIER interpreta una variable como nombre de objeto; EXECUTE IMMEDIATE ejecuta una sentencia construida o almacenada.",20,false],
  ["bloques-variables-y-if","Bloques, variables y IF","Un bloque SQL Scripting declara variables, ejecuta sentencias y puede devolver un valor.",30,false],
  ["bucles-cursores-y-excepciones","Bucles, cursores y excepciones","FOR permite recorrer intervalos o resultados; un cursor recorre filas; EXCEPTION maneja errores previstos.",40,false],
  ["execute-immediate-y-binds","EXECUTE IMMEDIATE y binds","USING suministra parámetros a SQL dinámico sin interpolarlos como texto.",50,false],
]);
group("analisis-de-datos/snowflake/stages-y-formatos-de-archivos",[
  ["definicion","Stages y formatos de archivos","Un stage es una ubicación de archivos para importar, exportar o procesar datos.",10,false],
  ["user-table-y-named-stage","User, Table y Named Stage","@~ identifica el stage del usuario, @%tabla el de una tabla y @nombre un stage con objeto propio.",20,false],
  ["external-stage-y-storage-integration","External Stage y Storage Integration","Una storage integration permite a Snowflake acceder a ubicaciones cloud autorizadas sin guardar claves de nube en SQL de cada stage.",30,false],
  ["file-format-para-csv","FILE FORMAT para CSV","Un file format define cómo interpretar archivos; CSV necesita delimitador, encabezado y reglas para vacíos.",40,false],
  ["json-parquet-avro-orc-y-xml","JSON, Parquet, Avro, ORC y XML","Los formatos estructurados o semiestructurados requieren opciones de lectura específicas; Parquet conserva tipos y almacena por columnas.",50,false],
  ["put-get-list-y-remove","PUT, GET, LIST y REMOVE","PUT sube archivos a stages internos; GET descarga; LIST enumera y REMOVE elimina archivos del stage.",60,false],
]);
group("analisis-de-datos/snowflake/copy-into-y-calidad-de-carga",[
  ["definicion","COPY INTO y calidad de carga","COPY INTO tabla importa archivos desde un stage; COPY INTO ubicación exporta resultados a archivos.",10,false],
  ["consultar-archivos-y-metadatos","Consultar archivos y metadatos","Las columnas $1, $2... representan campos del archivo; METADATA$FILENAME y METADATA$FILE_ROW_NUMBER identifican su origen.",20,false],
  ["validation-mode-y-on-error","VALIDATION_MODE y ON_ERROR","VALIDATION_MODE comprueba archivos sin cargar; ON_ERROR decide qué hacer ante errores durante la carga.",30,false],
  ["transformar-durante-copy","Transformar durante COPY","COPY puede seleccionar campos y aplicar transformaciones compatibles antes de insertar.",40,false],
  ["infer-schema-y-schema-evolution","INFER_SCHEMA y Schema Evolution","INFER_SCHEMA detecta columnas y tipos de archivos compatibles; Schema Evolution permite incorporar ciertos cambios de estructura en cargas configuradas.",50,false],
  ["historial-e-idempotencia-de-copy","Historial e idempotencia de COPY","Snowflake registra archivos cargados y puede evitar su recarga; esa protección tiene límites temporales y depende del destino.",60,false],
  ["unloading-y-exportacion","Unloading y exportación","COPY INTO @stage escribe datos de una tabla o consulta en archivos de salida.",70,false],
]);
group("analisis-de-datos/snowflake/datos-semiestructurados",[
  ["definicion","Datos semiestructurados","VARIANT conserva valores de estructura flexible, incluidos objetos y arreglos, sin exigir una columna física por atributo.",10,false],
  ["parse-json-object-y-array","PARSE_JSON, OBJECT y ARRAY","PARSE_JSON interpreta texto JSON; OBJECT_CONSTRUCT y ARRAY_CONSTRUCT crean estructuras a partir de expresiones SQL.",20,false],
  ["rutas-y-tipos","Rutas y tipos","Los operadores : y [] navegan propiedades y arreglos; los nombres JSON distinguen mayúsculas.",30,false],
  ["null-sql-y-null-json","NULL SQL y null JSON","NULL SQL representa ausencia; JSON null es un valor dentro de VARIANT y puede detectarse con IS_NULL_VALUE.",40,false],
  ["lateral-y-flatten","LATERAL y FLATTEN","FLATTEN convierte un arreglo u objeto en filas; LATERAL permite usar columnas de la fila izquierda como entrada.",50,false],
]);
group("analisis-de-datos/snowflake/snowpipe-y-streaming",[
  ["definicion","Snowpipe y streaming","Snowpipe carga archivos de forma continua; Snowpipe Streaming ingiere filas directamente sin exigir archivos intermedios.",10,false],
  ["pipes-y-auto-ingest","Pipes y AUTO_INGEST","Un pipe define un COPY; AUTO_INGEST permite dispararlo con notificaciones cloud configuradas.",20,false],
  ["snowpipe-streaming-y-kafka","Snowpipe Streaming y Kafka","Streaming ingiere filas con SDK/API compatibles; el conector Kafka facilita enviar eventos de topics a Snowflake.",30,false],
  ["notification-integrations-y-monitorizacion","Notification Integrations y monitorización","Una integración de notificación conecta servicios de mensajería o notificaciones soportados; el historial y estado permiten detectar retrasos.",40,false],
]);
group("analisis-de-datos/snowflake/streams-y-cdc",[
  ["definicion","Streams y CDC","Un stream expone cambios desde un offset de una tabla u objeto compatible, facilitando procesamiento incremental (CDC).",10,false],
  ["standard-y-append-only-streams","Standard y Append-only Streams","Standard captura el delta neto de inserciones y eliminaciones, incluidas actualizaciones; append-only captura inserciones de tablas compatibles.",20,false],
  ["consumir-cambios-y-offsets","Consumir cambios y offsets","Insertar desde el stream a una tabla en una transacción confirmada avanza su offset.",30,false],
  ["staleness-y-recuperacion","Staleness y recuperación","Un stream puede quedar obsoleto si no se consume antes de perderse la historia necesaria de su fuente.",40,false],
]);
group("analisis-de-datos/snowflake/tasks-y-orquestacion",[
  ["definicion","Tasks y orquestación","Una task ejecuta SQL o procedimientos con un horario, un disparador o dependencias de otras tasks.",10,false],
  ["schedule-cron-y-ejecucion-manual","SCHEDULE, CRON y ejecución manual","SCHEDULE admite intervalos o CRON con zona horaria; EXECUTE TASK inicia una ejecución bajo demanda.",20,false],
  ["triggered-tasks-y-system-stream-has-data","Triggered Tasks y SYSTEM$STREAM_HAS_DATA","Una triggered task puede ejecutar trabajo cuando un stream contiene cambios, evitando sondeos continuos en la consulta de negocio.",30,false],
  ["task-graphs-y-dependencias","Task Graphs y dependencias","AFTER define dependencias en un grafo de tasks; una raíz coordina la ejecución de sus descendientes.",40,false],
  ["serverless-errores-y-limpieza","Serverless, errores y limpieza","Una task serverless usa cómputo administrado; las tasks también admiten configuraciones de reintento, timeout y suspensión tras fallos.",50,false],
]);
group("analisis-de-datos/snowflake/dynamic-tables",[
  ["definicion","Dynamic Tables","Una dynamic table mantiene resultados de una consulta con una meta de frescura y un warehouse de refresco.",10,false],
  ["target-lag-y-downstream","TARGET_LAG y DOWNSTREAM","TARGET_LAG expresa una meta de atraso respecto a datos fuente; DOWNSTREAM delega el momento de refresco a consumidores dependientes.",20,false],
  ["refresh-mode-e-historial","REFRESH_MODE e historial","INCREMENTAL procesa cambios compatibles; FULL recalcula el conjunto; AUTO selecciona un modo soportado al crear el objeto. Otros modos dependen de la versión.",30,false],
  ["elegir-dynamic-tables-streams-o-tasks","Elegir Dynamic Tables, Streams o Tasks","Dynamic Tables sirven para resultados declarativos; Streams y Tasks permiten controlar cambios, procedimientos, MERGE y efectos laterales.",40,false],
]);
group("analisis-de-datos/snowflake/elt-y-modelado-analitico",[
  ["definicion","ELT y modelado analítico","ELT carga datos primero y los transforma dentro de Snowflake; ETL transforma antes de cargar.",10,false],
  ["hechos-dimensiones-y-granularidad","Hechos, dimensiones y granularidad","Una tabla de hechos contiene eventos o medidas; una dimensión aporta atributos de negocio para filtrar o agrupar.",20,false],
  ["star-schema-y-snowflake-schema","Star Schema y Snowflake Schema","El esquema estrella conecta hechos con dimensiones relativamente desnormalizadas; snowflake schema normaliza dimensiones en tablas adicionales.",30,false],
  ["scd-tipo-1","SCD tipo 1","Una Slowly Changing Dimension tipo 1 sobrescribe atributos y conserva solo el estado actual.",40,false],
  ["scd-tipo-2","SCD tipo 2","SCD2 conserva versiones de atributos mediante fechas de vigencia y una clave de versión o equivalente.",50,false],
  ["incrementales-backfills-e-idempotencia","Incrementales, backfills e idempotencia","Una carga incremental procesa datos nuevos o modificados; un backfill reprocesa periodos anteriores.",60,false],
  ["deduplicacion-y-validaciones","Deduplicación y validaciones","La calidad de datos comprueba unicidad, campos obligatorios, relaciones, valores permitidos y consistencia de métricas.",70,false],
  ["data-metric-functions","Data Metric Functions","Las DMF son funciones de métricas de calidad que pueden ejecutarse o asociarse a objetos compatibles con programación y expectativas.",80,false],
]);
group("analisis-de-datos/snowflake/metricas-de-negocio",[
  ["definicion","Métricas de negocio","El análisis transforma preguntas de negocio en medidas, dimensiones, filtros, periodo y granularidad definidos.",10,false],
  ["cohortes-y-retencion","Cohortes y retención","Una cohorte agrupa entidades por fecha de inicio; retención mide cuántas vuelven a estar activas en un periodo posterior.",20,false],
  ["funnels-y-conversion","Funnels y conversión","Un funnel mide cuántas entidades alcanzan pasos definidos, normalmente en orden y dentro de un periodo.",30,false],
  ["comparacion-entre-periodos","Comparación entre periodos","Una métrica por periodo puede compararse con la anterior mediante LAG; el crecimiento se divide entre el periodo base.",40,false],
]);
group("analisis-de-datos/snowflake/rendimiento-y-diagnostico",[
  ["definicion","Rendimiento y diagnóstico","Optimizar implica identificar el trabajo costoso y reducir lecturas, movimiento de datos o esperas sin cambiar el resultado.",10,false],
  ["query-history-y-query-profile","Query History y Query Profile","Query History muestra ejecuciones; Query Profile desglosa operadores y estadísticas de la ejecución real.",20,false],
  ["pruning-y-filtros","Pruning y filtros","El optimizador puede descartar micro-partitions con metadatos incompatibles con un filtro.",30,false],
  ["clustering-keys-y-automatic-clustering","Clustering Keys y Automatic Clustering","Una clave de clustering ayuda a mantener proximidad física de datos con valores relacionados; el mantenimiento automático puede reorganizarlos.",40,false],
  ["caches","Cachés","Snowflake puede reutilizar resultados persistidos y datos locales del warehouse; Cloud Services también mantiene metadatos.",50,false],
  ["search-optimization-y-query-acceleration","Search Optimization y Query Acceleration","Search Optimization acelera patrones selectivos elegibles con estructuras administradas; Query Acceleration aporta cómputo adicional a partes elegibles de consultas.",60,false],
  ["spilling-y-query-queuing","Spilling y Query Queuing","Spilling ocurre cuando datos intermedios desbordan memoria a almacenamiento; queuing indica espera por recursos u otros factores.",70,false],
  ["query-insights-query-hash-y-estadisticas","Query Insights, Query Hash y estadísticas","Query Insights señala patrones diagnosticables; los hashes agrupan consultas similares y las estadísticas describen operadores ejecutados.",80,false],
]);
group("analisis-de-datos/snowflake/costos-y-monitoreo",[
  ["definicion","Costos y monitoreo","El costo combina cómputo medido en créditos, almacenamiento y otros servicios o transferencias según modalidad.",10,false],
  ["resource-monitors","Resource Monitors","Un resource monitor vigila créditos de warehouses y permite notificar o suspender según umbrales.",20,false],
  ["budgets","Budgets","Budgets permiten vigilar gasto y previsiones de recursos y servicios admitidos, incluidos determinados serverless.",30,false],
  ["account-usage-e-information-schema","ACCOUNT_USAGE e INFORMATION_SCHEMA","ACCOUNT_USAGE ofrece historial y metadatos a escala de cuenta con latencia; INFORMATION_SCHEMA describe objetos de una base y funciones de historial de alcance específico.",40,false],
  ["alerts-event-tables-y-observabilidad","Alerts, Event Tables y observabilidad","Alerts ejecutan acciones ante condiciones; Event Tables recopilan telemetría de código instrumentado, como logs, trazas y métricas.",50,false],
  ["limites-timeouts-y-parametros","Límites, timeouts y parámetros","Los parámetros de cuenta, usuario, sesión u objeto controlan comportamientos y ciertos límites.",60,false],
]);
group("analisis-de-datos/snowflake/roles-y-privilegios",[
  ["definicion","Roles y privilegios","El control de acceso de Snowflake combina roles y propiedad de objetos; los privilegios se conceden según una jerarquía.",10,false],
  ["roles-del-sistema","Roles del sistema","ACCOUNTADMIN concentra administración superior; SYSADMIN administra objetos/warehouses; SECURITYADMIN gestiona concesiones; USERADMIN administra usuarios/roles; PUBLIC se concede a todos.",20,false],
  ["grant-revoke-y-jerarquia","GRANT, REVOKE y jerarquía","GRANT concede privilegios o roles; REVOKE los retira. Un rol superior hereda privilegios de roles concedidos a él.",30,false],
  ["future-grants-y-ownership","Future Grants y OWNERSHIP","Future Grants aplican permisos a objetos que se creen posteriormente; OWNERSHIP controla el objeto y su transferencia.",40,false],
  ["database-roles-y-managed-access-schemas","Database Roles y Managed Access Schemas","Un database role agrupa privilegios dentro de una base; un managed access schema centraliza decisiones de concesión en el propietario del esquema o rol autorizado.",50,false],
]);
group("analisis-de-datos/snowflake/autenticacion-y-redes",[
  ["definicion","Autenticación y redes","La autenticación verifica la identidad; el control de acceso decide qué puede hacer y la red limita desde dónde puede conectarse.",10,false],
  ["mfa-y-sso","MFA y SSO","MFA añade un factor de verificación; SSO delega autenticación a un proveedor de identidad mediante configuración federada.",20,false],
  ["oauth-y-key-pair-authentication","OAuth y Key-pair Authentication","OAuth usa tokens autorizados; key-pair autentica mediante un par criptográfico y una clave pública registrada.",30,false],
  ["network-policies-y-conectividad-privada","Network Policies y conectividad privada","Las network policies restringen orígenes de conexión; la conectividad privada permite tráfico mediante enlaces cloud compatibles (como PrivateLink).",40,false],
  ["external-access-integrations-y-secrets","External Access Integrations y Secrets","Las integraciones de acceso externo autorizan destinos de red para código ejecutado en Snowflake; Secrets almacenan valores sensibles gestionados.",50,false],
]);
group("analisis-de-datos/snowflake/gobernanza-y-auditoria",[
  ["definicion","Gobernanza y auditoría","La gobernanza define qué datos son sensibles, quién puede verlos, cómo se transforman y cómo se controla su uso.",10,false],
  ["masking-policies","Masking Policies","Una masking policy transforma valores de una columna según el contexto de acceso.",20,false],
  ["row-access-policies","Row Access Policies","Una row access policy decide qué filas son visibles mediante una expresión booleana evaluada al consultar.",30,false],
  ["tags-clasificacion-y-lineage","Tags, clasificación y lineage","Los tags etiquetan objetos; la clasificación identifica datos sensibles y lineage rastrea dependencias y flujos.",40,false],
  ["aggregation-projection-y-join-policies","Aggregation, Projection y Join Policies","Estas políticas limitan, respectivamente, la extracción de grupos demasiado pequeños, la proyección de columnas y el uso de joins según condiciones definidas.",50,false],
  ["access-history-y-login-history","Access History y Login History","Access History permite investigar acceso y cambios a objetos; Login History muestra intentos de autenticación.",60,false],
]);
group("analisis-de-datos/snowflake/comparticion-y-recuperacion-ante-desastres",[
  ["definicion","Compartición y recuperación ante desastres","Snowflake puede compartir objetos autorizados sin exportar copias tradicionales y replicar recursos compatibles entre cuentas.",10,false],
  ["secure-data-sharing-y-reader-accounts","Secure Data Sharing y Reader Accounts","Un share concede acceso a objetos al consumidor; una reader account permite acceso a consumidores sin su propia cuenta Snowflake bajo condiciones del proveedor.",20,false],
  ["marketplace-listings-y-auto-fulfillment","Marketplace, Listings y Auto-Fulfillment","Listings publican productos de datos a consumidores; auto-fulfillment puede entregar productos entre regiones/clouds soportadas.",30,false],
  ["data-clean-rooms","Data Clean Rooms","Un clean room permite colaboración analítica con controles sobre consultas, datos y resultados entre participantes.",40,false],
  ["replication-failover-y-disaster-recovery","Replication, Failover y Disaster Recovery","Los replication/failover groups replican objetos compatibles y permiten promover secundarios cuando corresponde; DR define objetivos de pérdida (RPO) y recuperación (RTO).",50,false],
]);
group("analisis-de-datos/snowflake/python-connector",[
  ["definicion","Python Connector","snowflake-connector-python conecta Python con una cuenta y ejecuta SQL mediante la API DB-API.",10,false],
  ["execute-parametros-y-executemany","execute, parámetros y executemany","execute ejecuta una sentencia; los parámetros separan valores de la sintaxis; executemany aplica una operación a múltiples conjuntos de valores.",20,false],
  ["fetchone-fetchmany-y-fetchall","fetchone, fetchmany y fetchall","fetchone recupera una fila, fetchmany un lote y fetchall todas las filas restantes.",30,false],
  ["pandas-fetch-pandas-all-y-batches","Pandas: fetch_pandas_all y batches","El conector puede convertir resultados a pandas mediante fetch_pandas_all o iterar DataFrames con fetch_pandas_batches.",40,false],
  ["write-pandas","write_pandas","write_pandas carga un DataFrame pandas en una tabla Snowflake usando archivos y carga administrada por el conector.",50,false],
]);
group("analisis-de-datos/snowflake/snowpark-python",[
  ["definicion","Snowpark Python","Snowpark ofrece DataFrames y expresiones que se traducen en operaciones ejecutadas en Snowflake.",10,false],
  ["session-sql-y-session-table","session.sql y session.table","session.sql construye un DataFrame desde una consulta; session.table lo construye desde una tabla o vista.",20,false],
  ["select-filter-y-order-by","select, filter y order_by","Estas operaciones proyectan, filtran y ordenan un DataFrame Snowpark mediante expresiones de columna.",30,false],
  ["group-by-y-agg","group_by y agg","group_by forma grupos y agg aplica agregaciones usando funciones Snowpark.",40,false],
  ["join-y-granularidad","join y granularidad","join combina DataFrames por claves o expresiones; sus cardinalidades son las mismas que en SQL.",50,false],
  ["lazy-evaluation-pushdown-y-acciones","Lazy Evaluation, Pushdown y acciones","Snowpark compone un plan lazy y envía operaciones compatibles al servidor (pushdown); collect, count, show y to_pandas materializan resultados de distintas formas.",60,false],
  ["save-as-table-y-modos-de-escritura","save_as_table y modos de escritura","DataFrame.write.save_as_table persiste resultados en Snowflake; mode determina si reemplaza, agrega o rechaza la existencia del destino.",70,false],
]);
group("analisis-de-datos/snowflake/udf-udtf-y-procedimientos",[
  ["definicion","UDF, UDTF y procedimientos","Una UDF devuelve un valor por llamada, una UDTF devuelve filas y un stored procedure encapsula operaciones ejecutables con CALL.",10,false],
  ["python-udf","Python UDF","Una UDF Python ejecuta una función handler dentro de un runtime admitido por Snowflake.",20,false],
  ["udtf","UDTF","Una función de tabla devuelve un conjunto de filas y se consulta mediante TABLE; puede implementarse en SQL o lenguajes soportados como Python.",30,false],
  ["stored-procedures-y-derechos","Stored Procedures y derechos","Un procedimiento puede ejecutar SQL y lógica procedimental; EXECUTE AS OWNER o CALLER define el contexto de derechos.",40,false],
  ["python-stored-procedures","Python Stored Procedures","Un procedimiento Python usa un handler que recibe una sesión Snowpark y puede consultar o modificar objetos autorizados.",50,false],
]);
group("analisis-de-datos/snowflake/integracion-y-herramientas-de-desarrollo",[
  ["definicion","Integración y herramientas de desarrollo","Snowflake admite clientes SQL, controladores, APIs y herramientas de ingeniería que operan sobre la misma cuenta y permisos.",10,false],
  ["snowflake-cli-y-snowsql","Snowflake CLI y SnowSQL","Snowflake CLI permite ejecutar SQL y administrar proyectos desde terminal; SnowSQL es otro cliente SQL de Snowflake.",20,false],
  ["jdbc-odbc-y-sqlalchemy","JDBC, ODBC y SQLAlchemy","JDBC/ODBC permiten acceso desde Java, BI u otros clientes; SQLAlchemy usa un dialecto Snowflake sobre el conector Python.",30,false],
  ["sql-api-rest-apis-y-python-apis","SQL API, REST APIs y Python APIs","SQL API recibe sentencias mediante HTTP; las REST/Python APIs de recursos permiten administrar objetos y servicios soportados.",40,false],
  ["dbt","dbt","dbt transforma datos mediante modelos SQL, dependencias y tests; Snowflake ejecuta las consultas compiladas.",50,false],
  ["airflow","Airflow","Airflow orquesta tareas y dependencias; puede ejecutar SQL de Snowflake mediante providers y conexiones configuradas.",60,false],
  ["openflow","Openflow","Openflow integra fuentes, conectores y flujos de datos administrados según despliegue y conectores disponibles.",70,false],
  ["git-ci-cd-y-migraciones","Git, CI/CD y migraciones","Git conserva versiones; CI/CD prueba y despliega cambios; una migración aplica cambios de esquema de forma controlada.",80,false],
  ["terraform-e-infraestructura-como-codigo","Terraform e infraestructura como código","Terraform representa recursos de infraestructura declarativamente y compara estado deseado con estado real mediante un provider.",90,false],
]);
group("analisis-de-datos/snowflake/bi-y-capa-semantica",[
  ["definicion","BI y capa semántica","BI convierte datos en informes y dashboards; una capa semántica centraliza definiciones de entidades y métricas para mantener coherencia.",10,false],
  ["semantic-views","Semantic Views","Una semantic view describe entidades lógicas, relaciones, dimensiones, hechos y métricas de negocio sobre tablas de Snowflake.",20,false],
  ["power-bi-tableau-y-looker","Power BI, Tableau y Looker","Los conectores BI ejecutan consultas o importan datos según su modalidad; algunos permiten modelos semánticos propios.",30,false],
  ["snowsight-dashboards-y-streamlit","Snowsight dashboards y Streamlit","Snowsight ofrece visualizaciones de consultas según interfaz; Streamlit in Snowflake permite construir aplicaciones Python interactivas dentro de la plataforma.",40,false],
]);
group("analisis-de-datos/snowflake/snowpark-ml-y-cortex-ai",[
  ["definicion","Snowpark ML y Cortex AI","Snowpark ML ofrece herramientas de machine learning; Cortex ofrece servicios y funciones de IA para texto, búsqueda y análisis.",10,false],
  ["snowpark-ml-feature-store-y-model-registry","Snowpark ML, Feature Store y Model Registry","Snowpark ML permite desarrollar modelos; Feature Store organiza variables reutilizables y Model Registry registra versiones y metadatos de modelos.",20,false],
  ["cortex-ai-functions","Cortex AI Functions","Las funciones AI procesan contenido con modelos administrados, por ejemplo generación o clasificación de texto.",30,false],
  ["cortex-analyst","Cortex Analyst","Cortex Analyst traduce preguntas de negocio a SQL usando definiciones semánticas y metadatos.",40,false],
  ["cortex-search","Cortex Search","Cortex Search indexa contenido textual para recuperación relevante por consulta y admite filtros de atributos según configuración.",50,false],
]);
group("analisis-de-datos/snowflake/aplicaciones-y-servicios-especializados",[
  ["definicion","Aplicaciones y servicios especializados","La plataforma ofrece mecanismos para distribuir aplicaciones, ejecutar contenedores y trabajar con distintos tipos de cargas además del SQL analítico.",10,false],
  ["native-apps","Native Apps","Native Apps permite empaquetar lógica y datos autorizados para instalar una aplicación en cuentas consumidoras.",20,false],
  ["snowpark-container-services","Snowpark Container Services","Permite ejecutar imágenes de contenedor y servicios en compute pools administrados por Snowflake.",30,false],
  ["ediciones-regiones-y-disponibilidad","Ediciones, regiones y disponibilidad","La edición de cuenta y la región condicionan funcionalidades, retención, seguridad, rendimiento y servicios especializados.",40,false],
]);
group("analisis-de-datos/sqlalchemy/sqlalchemy-arquitectura",[
  ["definicion","SQLAlchemy y su arquitectura","SQLAlchemy conecta Python con bases relacionales mediante un motor y un dialecto. Core construye o ejecuta SQL; ORM representa filas como objetos.",10,"python-sqlalchemy"],
  ["instalacion","Instalación","Instala SQLAlchemy 2.0 y las dependencias adicionales solo cuando las necesites.",20,"python-sqlalchemy"],
  ["core-frente-a-orm","Core frente a ORM","Core usa Table y expresiones; ORM usa clases mapeadas y Session. Ambos comparten el motor de expresiones SQL.",30,"python-sqlalchemy"],
  ["dbapi-dialecto-y-driver","DBAPI, dialecto y driver","DBAPI es la interfaz del controlador Python; el dialecto adapta SQL y tipos al motor.",40,"python-sqlalchemy"],
  ["api-2-0-y-codigo-legado","API 2.0 y código legado","La API 2.0 ejecuta mediante Connection o Session y usa select() moderno. Query sigue existiendo como API heredada del ORM.",50,"python-sqlalchemy"],
]);
group("analisis-de-datos/sqlalchemy/engine",[
  ["definicion","Engine y configuración","Engine es la entrada reutilizable a una base: administra dialecto y pool de conexiones. create_engine() normalmente no conecta hasta el primer uso.",10,"python-sqlalchemy"],
  ["url-de-conexion","URL de conexión","La URL indica dialecto, driver y destino. SQLite puede usar un archivo o memoria.",20,"python-sqlalchemy"],
  ["url-create","URL.create()","Construye la URL con argumentos separados, sin escapar manualmente contraseñas con símbolos.",30,"python-sqlalchemy"],
  ["drivers-por-motor","Drivers por motor","El dialecto y el driver se seleccionan con el prefijo de la URL. SQL Server puede requerir un controlador ODBC instalado en el sistema.",40,"python-sqlalchemy"],
  ["credenciales-y-variables-de-entorno","Credenciales y variables de entorno","Lee secretos fuera del código y pásalos a URL.create().",50,"python-sqlalchemy"],
  ["connect-args-creator-y-tls","connect_args, creator y TLS","connect_args pasa argumentos al driver; creator puede suministrar una conexión DBAPI personalizada. TLS depende del driver.",60,"python-sqlalchemy"],
  ["echo-logging-y-hide-parameters","echo, logging y hide_parameters","echo registra SQL emitido; hide_parameters oculta parámetros en ciertos logs y errores.",70,"python-sqlalchemy"],
  ["dispose","dispose()","Libera las conexiones inactivas del pool y lo reemplaza. No cancela automáticamente conexiones ya prestadas.",80,"python-sqlalchemy"],
]);
group("analisis-de-datos/sqlalchemy/connection",[
  ["definicion","Connection y SQL textual","Connection es una conexión prestada por el Engine que permite ejecutar sentencias y controlar transacciones.",10,"python-sqlalchemy"],
  ["connect-y-close","connect() y close()","connect() obtiene una conexión; close() la devuelve al pool y revierte una transacción pendiente.",20,"python-sqlalchemy"],
  ["text-y-execute","text() y execute()","text() convierte una cadena SQL en una sentencia ejecutable de SQLAlchemy.",30,"python-sqlalchemy"],
  ["exec-driver-sql","exec_driver_sql()","Envía SQL directamente al driver, sin la compilación habitual de expresiones.",40,"python-sqlalchemy"],
  ["raw-connection","raw_connection()","Expone una conexión DBAPI proxificada para APIs específicas del driver.",50,"python-sqlalchemy"],
  ["execution-options","execution_options()","Configura opciones de ejecución, como streaming o aislamiento, en el nivel que corresponda.",60,"python-sqlalchemy"],
]);
group("analisis-de-datos/sqlalchemy/parametros",[
  ["definicion","Parámetros y seguridad","Los parámetros separan el SQL de los valores y permiten que el driver los trate como datos.",10,"python-sqlalchemy"],
  ["bindparam","bindparam()","Crea un parámetro reutilizable en una expresión de Core o textual.",20,"python-sqlalchemy"],
  ["bindparams-y-columns","bindparams() y columns()","bindparams() define parámetros de text(); columns() declara columnas y tipos del resultado textual.",30,"python-sqlalchemy"],
  ["expanding-true","expanding=True","Expande un parámetro que contiene una lista para una condición IN.",40,"python-sqlalchemy"],
  ["sql-injection-e-identificadores","SQL injection e identificadores","Los parámetros protegen valores, no nombres de tablas ni columnas. Elige identificadores desde una lista permitida.",50,"python-sqlalchemy"],
  ["identificadores-dinamicos-permitidos","Identificadores dinámicos permitidos","Un mapa de columnas válidas permite construir consultas dinámicas sin interpolar SQL.",60,"python-sqlalchemy"],
]);
group("analisis-de-datos/sqlalchemy/resultados",[
  ["definicion","Result, Row y recuperación","execute() devuelve un Result que permite leer filas, columnas o valores escalares. Consume los datos mientras la conexión esté disponible.",10,"python-sqlalchemy"],
  ["all-y-fetchall","all() y fetchall()","Recuperan las filas restantes como una secuencia. Una lectura completa consume el resultado.",20,"python-sqlalchemy"],
  ["fetchone-y-fetchmany","fetchone() y fetchmany()","fetchone() obtiene la siguiente fila; fetchmany(n) lee hasta n filas.",30,"python-sqlalchemy"],
  ["first","first()","Devuelve la primera fila o None y cierra el resultado. No añade LIMIT al SQL automáticamente.",40,"python-sqlalchemy"],
  ["one-y-one-or-none","one() y one_or_none()","one() exige exactamente una fila; one_or_none() permite cero o una. Más de una provoca MultipleResultsFound.",50,"python-sqlalchemy"],
  ["scalar-y-scalars","scalar() y scalars()","scalar() toma la primera columna de la primera fila; scalars() produce un flujo de valores de una columna.",60,"python-sqlalchemy"],
  ["scalar-one-y-scalar-one-or-none","scalar_one() y scalar_one_or_none()","Exigen un único valor o permiten que no exista ninguna fila, respectivamente.",70,"python-sqlalchemy"],
  ["row-mappings-y-mapping","Row, mappings() y _mapping","Row tiene acceso posicional y por atributo; mappings() entrega RowMapping con acceso por clave.",80,"python-sqlalchemy"],
  ["keys-columns-y-unique","keys(), columns() y unique()","keys() enumera nombres; columns() restringe columnas del resultado; unique() filtra duplicados en Python.",90,"python-sqlalchemy"],
  ["partitions-iteracion-y-close","partitions(), iteración y close()","partitions(n) divide el resultado en lotes; close() libera el cursor.",100,"python-sqlalchemy"],
  ["rowcount-y-claves-insertadas","rowcount y claves insertadas","rowcount suele indicar filas coincidentes para UPDATE/DELETE, si el driver lo soporta. inserted_primary_key informa la clave de un INSERT individual sin RETURNING.",110,"python-sqlalchemy"],
]);
group("analisis-de-datos/sqlalchemy/transacciones",[
  ["definicion","Transacciones","Una transacción agrupa operaciones que se confirman juntas o se revierten. SQLAlchemy 2.0 inicia una transacción al ejecutar la primera sentencia.",10,"python-sqlalchemy"],
  ["autobegin-y-begin","Autobegin y begin()","La primera ejecución activa autobegin. begin() permite delimitar explícitamente una transacción antes de ejecutar.",20,"python-sqlalchemy"],
  ["commit-y-rollback","commit() y rollback()","Con connect() puedes confirmar o revertir explícitamente los cambios.",30,"python-sqlalchemy"],
  ["engine-begin-y-excepciones","engine.begin() y excepciones","El contexto confirma si termina normalmente y revierte si se propaga una excepción.",40,"python-sqlalchemy"],
  ["begin-nested-y-savepoints","begin_nested() y savepoints","Un savepoint permite deshacer una parte de una transacción sin cancelar la exterior.",50,"python-sqlalchemy"],
  ["aislamiento-y-autocommit","Aislamiento y AUTOCOMMIT","El aislamiento controla la visibilidad de cambios concurrentes; AUTOCOMMIT es una opción DBAPI separada del autobegin lógico.",60,"python-sqlalchemy"],
]);
group("analisis-de-datos/sqlalchemy/errores",[
  ["definicion","Errores y recuperación","SQLAlchemy agrupa excepciones propias y del driver en sqlalchemy.exc. Captura la clase que corresponda y revierte antes de continuar una transacción fallida.",10,"python-sqlalchemy"],
  ["dbapierror-y-diagnostico","DBAPIError y diagnóstico","DBAPIError conserva la excepción original del driver en orig; StatementError expone statement y params cuando corresponden.",20,"python-sqlalchemy"],
  ["integrityerror-dataerror-y-programmingerror","IntegrityError, DataError y ProgrammingError","IntegrityError indica restricciones; DataError suele indicar valores inválidos y ProgrammingError errores de programación SQL. La clasificación exacta depende del driver.",30,"python-sqlalchemy"],
  ["operationalerror-timeouterror-y-disconnectionerror","OperationalError, TimeoutError y DisconnectionError","OperationalError suele envolver fallos operativos del driver; TimeoutError puede venir del pool; DisconnectionError se usa en gestión de conexiones.",40,"python-sqlalchemy"],
  ["noresultfound-y-multipleresultsfound","NoResultFound y MultipleResultsFound","one() y scalar_one() fallan si no hay exactamente un resultado.",50,"python-sqlalchemy"],
  ["statementerror-e-invalidrequesterror","StatementError e InvalidRequestError","StatementError informa errores durante preparación o ejecución de una sentencia; InvalidRequestError indica uso inválido de la API.",60,"python-sqlalchemy"],
]);
group("analisis-de-datos/sqlalchemy/metadatos",[
  ["definicion","MetaData, Table y Column","MetaData agrupa definiciones de tablas; Table representa una tabla y Column una columna. Definirlas en Python no crea las tablas por sí solo.",10,"python-sqlalchemy"],
  ["table-y-column","Table y Column","Table recibe nombre, metadatos y columnas. Los tipos describen cómo representar datos.",20,"python-sqlalchemy"],
  ["create-all-y-drop-all","create_all() y drop_all()","create_all() crea tablas ausentes en orden de dependencias; drop_all() elimina las tablas del metadata.",30,"python-sqlalchemy"],
  ["schema-y-naming-convention","schema y naming_convention","schema indica el espacio de nombres de la tabla; naming_convention genera nombres estables para restricciones.",40,"python-sqlalchemy"],
  ["ddl-explicito-y-alter-table","DDL explícito y ALTER TABLE","CreateTable y DropTable representan DDL. Para cambios de esquema usa SQL del dialecto o Alembic.",50,"python-sqlalchemy"],
]);
group("analisis-de-datos/sqlalchemy/tipos",[
  ["definicion","Tipos de datos y conversiones","Los tipos de SQLAlchemy describen columnas y convierten valores entre Python y la base. Algunos son portables; otros son específicos de un dialecto.",10,"python-sqlalchemy"],
  ["integer-biginteger-float-y-numeric","Integer, BigInteger, Float y Numeric","Integer y sus variantes son enteros; Float aproxima; Numeric permite precisión y escala decimal.",20,"python-sqlalchemy"],
  ["string-text-char-y-unicode","String, Text, CHAR y Unicode","String puede limitar longitud; Text permite texto largo; CHAR expresa longitud fija; Unicode y UnicodeText documentan texto Unicode.",30,"python-sqlalchemy"],
  ["date-datetime-time-y-interval","Date, DateTime, Time y Interval","Los tipos temporales representan fechas, instantes, horas y duraciones. DateTime(timezone=True) solicita soporte de zona horaria.",40,"python-sqlalchemy"],
  ["boolean-enum-largebinary-y-uuid","Boolean, Enum, LargeBinary y Uuid","Boolean expresa verdadero/falso; Enum restringe opciones según configuración; LargeBinary representa bytes; Uuid permite UUID portables.",50,"python-sqlalchemy"],
  ["json-y-array","JSON y ARRAY","JSON representa datos estructurados; ARRAY tiene soporte principalmente en PostgreSQL dentro de los dialectos incluidos.",60,"python-sqlalchemy"],
  ["cast-y-type-coerce","cast() y type_coerce()","cast() emite CAST en SQL; type_coerce() cambia la interpretación de tipo sin emitir CAST.",70,"python-sqlalchemy"],
  ["with-variant-y-tipos-por-dialecto","with_variant() y tipos por dialecto","with_variant() selecciona una variante de tipo para un dialecto determinado.",80,"python-sqlalchemy"],
]);
group("analisis-de-datos/sqlalchemy/restricciones",[
  ["definicion","Restricciones, defaults e índices","Las restricciones protegen integridad: claves, unicidad, nulos y condiciones. Los índices ayudan a localizar filas y pueden imponer unicidad.",10,"python-sqlalchemy"],
  ["primary-key-unique-y-not-null","PRIMARY KEY, UNIQUE y NOT NULL","primary_key identifica filas; unique evita duplicados; nullable=False impide NULL.",20,"python-sqlalchemy"],
  ["foreignkey-claves-compuestas-y-cascade","ForeignKey, claves compuestas y CASCADE","ForeignKey enlaza una columna; ForeignKeyConstraint permite enlazar varias. ondelete y onupdate describen acciones de la base.",30,"python-sqlalchemy"],
  ["checkconstraint-y-uniqueconstraint","CheckConstraint y UniqueConstraint","CheckConstraint valida condiciones; UniqueConstraint declara unicidad de una o varias columnas.",40,"python-sqlalchemy"],
  ["default-server-default-y-onupdate","default, server_default y onupdate","default y onupdate se aplican al emitir DML desde SQLAlchemy; server_default forma parte del DDL. server_onupdate describe valores generados por el servidor.",50,"python-sqlalchemy"],
  ["identity-sequence-y-autoincrement","Identity, Sequence y autoincrement","Configuran generación de claves según el dialecto. Una PK entera en SQLite suele generar el ID si se omite.",60,"python-sqlalchemy"],
  ["computed","Computed()","Declara una columna generada por la base a partir de una expresión.",70,"python-sqlalchemy"],
  ["index-e-indices-compuestos","Index() e índices compuestos","Index declara un índice de una o varias columnas; unique=True impone unicidad.",80,"python-sqlalchemy"],
]);
group("analisis-de-datos/sqlalchemy/reflection",[
  ["definicion","Reflection e Inspector","Reflection reconstruye definiciones de tablas existentes desde la base. inspect() permite consultar metadatos sin definir modelos.",10,"python-sqlalchemy"],
  ["autoload-with","autoload_with","Carga una sola tabla usando su nombre y el Engine.",20,"python-sqlalchemy"],
  ["metadata-reflect","metadata.reflect()","Refleja varias tablas de la base en un MetaData.",30,"python-sqlalchemy"],
  ["get-columns-y-get-foreign-keys","get_columns() y get_foreign_keys()","Inspector devuelve descripciones de columnas y relaciones.",40,"python-sqlalchemy"],
  ["vistas-e-indices","Vistas e índices","get_view_names(), get_view_definition() y get_indexes() permiten explorar objetos existentes.",50,"python-sqlalchemy"],
  ["reflection-parcial-y-extend-existing","Reflection parcial y extend_existing","include_columns limita las columnas que se reflejan; extend_existing permite actualizar una definición ya registrada.",60,"python-sqlalchemy"],
]);
group("analisis-de-datos/sqlalchemy/select",[
  ["definicion","select() y expresiones","select() construye una sentencia SELECT sin ejecutarla. Pasa columnas o tablas y después ejecuta mediante Connection.",10,"python-sqlalchemy"],
  ["columnas-concretas-y-c","Columnas concretas y .c","La colección .c contiene las columnas de Table. Selecciona solo las que necesitas.",20,"python-sqlalchemy"],
  ["select-from","select_from()","Determina el origen FROM explícitamente. Es útil si solo seleccionas una expresión o si necesitas controlar el join.",30,"python-sqlalchemy"],
  ["label-y-alias","label() y alias()","label() nombra una columna calculada; alias() da otro nombre a una tabla o subconsulta.",40,"python-sqlalchemy"],
  ["literal-literal-column-y-column","literal(), literal_column() y column()","literal() representa un valor parametrizado; literal_column() representa SQL escrito literalmente; column() crea una referencia de columna sin tabla.",50,"python-sqlalchemy"],
  ["true-false-y-null","true(), false() y null()","Estas funciones crean constantes SQL booleanas y NULL.",60,"python-sqlalchemy"],
  ["add-columns-y-with-only-columns","add_columns() y with_only_columns()","add_columns() añade expresiones; with_only_columns() sustituye la selección. Devuelven otra sentencia.",70,"python-sqlalchemy"],
]);
group("analisis-de-datos/sqlalchemy/filtros",[
  ["definicion","Filtros y operadores","where() filtra filas con expresiones SQL construidas mediante columnas y operadores Python sobrecargados.",10,"python-sqlalchemy"],
  ["comparaciones-y-fechas","Comparaciones y fechas","==, !=, >, >=, < y <= construyen comparaciones. Para columnas Date usa objetos date.",20,"python-sqlalchemy"],
  ["and-or-y-not","and_(), or_() y not_()","Combinan condiciones lógicas; varias llamadas where() se combinan con AND.",30,"python-sqlalchemy"],
  ["operadores-y","Operadores &, | y ~","& representa AND, | representa OR y ~ negación. No uses and, or ni not de Python sobre expresiones SQL.",40,"python-sqlalchemy"],
  ["in-y-not-in","in_() y not_in()","in_() compara contra una lista o subconsulta; not_in() la niega.",50,"python-sqlalchemy"],
  ["between","between()","between(a,b) incluye ambos extremos. Usa ~ para negar la condición.",60,"python-sqlalchemy"],
  ["like-e-ilike","like() e ilike()","like() usa patrones % y _; ilike() pide comparación sin distinción de mayúsculas según el dialecto.",70,"python-sqlalchemy"],
  ["contains-startswith-y-endswith","contains(), startswith() y endswith()","Construyen patrones LIKE para contenido, prefijo y sufijo. autoescape=True trata % y _ de la entrada como caracteres literales.",80,"python-sqlalchemy"],
  ["tuple-any-y-all","tuple_(), any_() y all_()","tuple_() compara combinaciones de columnas; any_() y all_() construyen comparaciones cuantificadas según soporte del motor.",90,"python-sqlalchemy"],
]);
group("analisis-de-datos/sqlalchemy/null-condiciones",[
  ["definicion","NULL y condicionales","NULL representa ausencia de valor. Usa is_(None), is_not(None), coalesce(), nullif() y case() para consultas que lo contemplen.",10,"python-sqlalchemy"],
  ["is-e-is-not","is_() e is_not()","is_(None) genera IS NULL; is_not(None) genera IS NOT NULL. == None y != None también se traducen, pero la forma explícita es clara.",20,"python-sqlalchemy"],
  ["func-coalesce","func.coalesce()","Devuelve el primer argumento no NULL.",30,"python-sqlalchemy"],
  ["func-nullif","func.nullif()","Devuelve NULL si ambos valores son iguales; si no, devuelve el primero.",40,"python-sqlalchemy"],
  ["case","case()","Construye CASE WHEN con pares condición y resultado, más else_.",50,"python-sqlalchemy"],
]);
group("analisis-de-datos/sqlalchemy/orden-paginacion",[
  ["definicion","Ordenamiento, paginación y valores únicos","order_by() ordena; limit() limita filas y offset() omite filas iniciales. distinct() elimina filas duplicadas del resultado.",10,"python-sqlalchemy"],
  ["asc-desc-y-varios-criterios","asc(), desc() y varios criterios","asc() ordena ascendente; desc() descendente. Las columnas siguientes desempatan.",20,"python-sqlalchemy"],
  ["nulls-first-y-nulls-last","nulls_first() y nulls_last()","Solicitan posición explícita de NULL en el orden.",30,"python-sqlalchemy"],
  ["limit-y-offset","limit() y offset()","limit() define máximo de filas; offset() salta filas.",40,"python-sqlalchemy"],
  ["distinct","distinct()","Select.distinct() elimina duplicados de todas las columnas seleccionadas; distinct(columna) puede usarse dentro de agregados.",50,"python-sqlalchemy"],
]);
group("analisis-de-datos/sqlalchemy/joins",[
  ["definicion","JOINs y relaciones en Core","join() combina tablas mediante una condición ON. Puede inferirla a partir de una FK inequívoca.",10,"python-sqlalchemy"],
  ["join-con-condicion-explicita","join() con condición explícita","Pasa la tabla destino y la expresión que relaciona sus claves.",20,"python-sqlalchemy"],
  ["outerjoin-y-filtros-on","outerjoin() y filtros ON","outerjoin() crea LEFT OUTER JOIN; añade restricciones del lado derecho en ON si quieres preservar filas sin coincidencia.",30,"python-sqlalchemy"],
  ["right-join-y-full-outer-join","RIGHT JOIN y FULL OUTER JOIN","Core expresa RIGHT JOIN invirtiendo los lados de un LEFT JOIN. full=True solicita FULL OUTER JOIN.",40,"python-sqlalchemy"],
  ["anti-join","Anti join","Busca filas de la izquierda sin coincidencia, mediante LEFT JOIN y una clave derecha IS NULL o NOT EXISTS.",50,"python-sqlalchemy"],
  ["self-join-y-alias","Self join y alias()","Para cruzar una tabla consigo misma, usa alias distintos.",60,"python-sqlalchemy"],
  ["cross-join","CROSS JOIN","Un producto cartesiano combina todas las filas de dos orígenes. join(..., true()) expresa esa combinación explícitamente.",70,"python-sqlalchemy"],
  ["join-from-y-varias-tablas","join_from() y varias tablas","join_from() fija el origen de un JOIN; encadena joins para atravesar relaciones.",80,"python-sqlalchemy"],
]);
group("analisis-de-datos/sqlalchemy/funciones-sql",[
  ["definicion","Funciones SQL y operaciones","func construye llamadas a funciones de la base. SQLAlchemy genera la expresión, pero el motor decide si admite la función.",10,"python-sqlalchemy"],
  ["texto-upper-lower-trim-y-length","Texto: upper, lower, trim y length","Las funciones de texto limpian o normalizan valores en SQL.",20,"python-sqlalchemy"],
  ["texto-substr-replace-y-concatenacion","Texto: substr, replace y concatenación","substr() extrae texto en SQLite; replace() reemplaza ocurrencias. concat() o el operador + para columnas String construyen concatenación según dialecto.",30,"python-sqlalchemy"],
  ["numericas-round-abs-ceil-floor-y-mod","Numéricas: round, abs, ceil, floor y mod","func expresa funciones numéricas disponibles en el motor; % construye resto.",40,"python-sqlalchemy"],
  ["extract-y-funciones-de-fecha","extract() y funciones de fecha","extract() extrae partes de fechas de forma adaptada por el dialecto; func.current_date() solicita la fecha de la base.",50,"python-sqlalchemy"],
  ["diferencias-de-fechas-y-dialectos","Diferencias de fechas y dialectos","SQLite usa julianday() para diferencias en días; MySQL usa DATEDIFF; PostgreSQL permite restar fechas.",60,"python-sqlalchemy"],
]);
group("analisis-de-datos/sqlalchemy/agregaciones",[
  ["definicion","Agregaciones y GROUP BY","Las funciones de agregación reducen varias filas a un valor. group_by() calcula ese valor por cada combinación de claves.",10,"python-sqlalchemy"],
  ["count-y-count-distinct","count() y count(distinct())","count() cuenta filas; count(columna) cuenta valores no nulos; count(distinct(columna)) cuenta valores distintos no nulos.",20,"python-sqlalchemy"],
  ["sum-avg-min-y-max","sum(), avg(), min() y max()","Calculan suma, promedio y extremos de un grupo. Generalmente ignoran NULL.",30,"python-sqlalchemy"],
  ["group-by-con-varias-columnas","group_by() con varias columnas","Agrupa por la combinación de columnas seleccionadas.",40,"python-sqlalchemy"],
  ["having-y-where","having() y where()","where() filtra filas antes de agrupar; having() filtra grupos después del cálculo.",50,"python-sqlalchemy"],
  ["agregacion-condicional-y-porcentajes","Agregación condicional y porcentajes","case() dentro de sum() permite contar condiciones; filter() agrega FILTER WHERE donde el motor lo admite.",60,"python-sqlalchemy"],
  ["filter-en-agregados","filter() en agregados","func.count().filter(condición) limita solo las filas de esa agregación.",70,"python-sqlalchemy"],
  ["concatenacion-agregada","Concatenación agregada","aggregate_strings() genera una función de concatenación según el dialecto, como group_concat o string_agg.",80,"python-sqlalchemy"],
  ["rollup-cube-y-grouping-sets","rollup(), cube() y grouping_sets()","Generan subtotales y distintos niveles de agrupación en motores compatibles.",90,"python-sqlalchemy"],
]);
group("analisis-de-datos/sqlalchemy/subconsultas",[
  ["definicion","Subconsultas y EXISTS","Una subconsulta es una sentencia usada dentro de otra. subquery() crea un origen de filas y scalar_subquery() una expresión de un valor.",10,"python-sqlalchemy"],
  ["subquery-y-c","subquery() y .c","Una subquery con nombre puede usarse como tabla derivada y expone columnas en .c.",20,"python-sqlalchemy"],
  ["scalar-subquery-y-correlacion","scalar_subquery() y correlación","Una subconsulta escalar produce una columna y como máximo una fila; una correlacionada hace referencia a la fila exterior. correlate() y correlate_except() controlan qué orígenes se correlacionan.",30,"python-sqlalchemy"],
  ["in-con-subconsultas","IN con subconsultas","in_() admite directamente una sentencia select que devuelve una columna.",40,"python-sqlalchemy"],
  ["exists-y-not-exists","exists() y NOT EXISTS","exists() comprueba si una subconsulta devuelve alguna fila; ~exists la niega.",50,"python-sqlalchemy"],
  ["lateral","lateral()","LATERAL permite que un origen del FROM haga referencia a otro origen situado antes.",60,"python-sqlalchemy"],
]);
group("analisis-de-datos/sqlalchemy/cte",[
  ["definicion","CTE","cte() asigna un nombre a una consulta y la hace disponible mediante WITH dentro de una sentencia.",10,"python-sqlalchemy"],
  ["ctes-multiples","CTEs múltiples","Una sentencia puede referirse a varios CTE; uno puede usar otro.",20,"python-sqlalchemy"],
  ["cte-recursivo","CTE recursivo","recursive=True permite definir una parte inicial y otra que vuelve a consultar el CTE.",30,"python-sqlalchemy"],
]);
group("analisis-de-datos/sqlalchemy/conjuntos",[
  ["definicion","Operaciones de conjuntos","union(), union_all(), intersect() y except_() combinan consultas con el mismo número de columnas y tipos compatibles.",10,"python-sqlalchemy"],
  ["union-y-union-all","union() y union_all()","union() elimina duplicados; union_all() conserva todas las filas.",20,"python-sqlalchemy"],
  ["intersect-y-except","intersect() y except_()","intersect() conserva filas presentes en ambas consultas; except_() conserva las de la primera que no están en la segunda.",30,"python-sqlalchemy"],
  ["compoundselect-y-orden-final","CompoundSelect y orden final","Las operaciones de conjuntos generan un CompoundSelect; order_by se aplica al resultado combinado.",40,"python-sqlalchemy"],
]);
group("analisis-de-datos/sqlalchemy/ventanas",[
  ["definicion","Funciones de ventana","over() calcula sobre filas relacionadas sin reducirlas a una fila por grupo. partition_by separa grupos y order_by define su orden de cálculo.",10,"python-sqlalchemy"],
  ["partition-by","partition_by","Reinicia el cálculo para cada valor o combinación de valores.",20,"python-sqlalchemy"],
  ["row-number","row_number()","Numera filas consecutivamente dentro de cada partición. Añade un criterio único para resolver empates.",30,"python-sqlalchemy"],
  ["rank-y-dense-rank","rank() y dense_rank()","rank() deja saltos tras empates; dense_rank() no. Ambos asignan el mismo rango a valores empatados.",40,"python-sqlalchemy"],
  ["lag-y-lead","lag() y lead()","lag() lee un valor anterior; lead() uno posterior según el orden de ventana. Pueden recibir desplazamiento y valor por defecto.",50,"python-sqlalchemy"],
  ["rows-range-y-groups","ROWS, RANGE y GROUPS","El marco determina qué filas participan en cada cálculo de ventana. rows=(None,0) va desde la primera fila hasta la actual; range_ y groups usan valores o grupos de pares.",60,"python-sqlalchemy"],
  ["promedio-movil","Promedio móvil","Un marco ROWS limitado incluye un número de filas anteriores o posteriores.",70,"python-sqlalchemy"],
  ["first-value-last-value-y-ntile","first_value(), last_value() y ntile()","first_value y last_value toman extremos del marco; ntile divide filas ordenadas en grupos de tamaño parecido.",80,"python-sqlalchemy"],
  ["filtrar-resultados-de-ventana","Filtrar resultados de ventana","Las ventanas se evalúan después de WHERE; para filtrar un rango calculado, usa un CTE o subconsulta exterior.",90,"python-sqlalchemy"],
]);
group("analisis-de-datos/sqlalchemy/dml",[
  ["definicion","INSERT, UPDATE y DELETE","insert(), update() y delete() construyen cambios sobre tablas. Ejecuta en una transacción para decidir cuándo se guardan.",10,"python-sqlalchemy"],
  ["insert-multiple-y-executemany","INSERT múltiple y executemany","Una lista de diccionarios en execute() permite ejecutar DML con varios conjuntos de parámetros.",20,"python-sqlalchemy"],
  ["insert-from-select","insert().from_select()","INSERT FROM SELECT copia filas de una consulta directamente en la base.",30,"python-sqlalchemy"],
  ["update-where-values","update().where().values()","UPDATE cambia las filas que cumplen WHERE. values() determina qué columnas cambian.",40,"python-sqlalchemy"],
  ["delete-where","delete().where()","DELETE elimina las filas seleccionadas. Las claves foráneas pueden impedir una eliminación.",50,"python-sqlalchemy"],
  ["returning-y-return-defaults","returning() y return_defaults()","returning() solicita columnas de las filas modificadas; return_defaults() obtiene defaults generados según soporte.",60,"python-sqlalchemy"],
  ["upsert-en-sqlite-y-postgresql","Upsert en SQLite y PostgreSQL","El insert específico del dialecto proporciona on_conflict_do_update() y on_conflict_do_nothing().",70,"python-sqlalchemy"],
  ["upsert-en-mysql","Upsert en MySQL","El insert del dialecto MySQL ofrece on_duplicate_key_update() para actualizar ante conflicto con una clave única.",80,"python-sqlalchemy"],
]);
group("analisis-de-datos/sqlalchemy/consultas-dinamicas",[
  ["definicion","Consultas dinámicas y compilación","Las sentencias de Core son composables: métodos como where() devuelven una nueva sentencia. compile() permite inspeccionar su SQL.",10,"python-sqlalchemy"],
  ["compile-y-parametros","compile() y parámetros","compile() construye SQL para un dialecto y expone params.",20,"python-sqlalchemy"],
  ["literal-binds-y-depuracion","literal_binds y depuración","literal_binds intenta incrustar algunos valores en el SQL compilado para inspección.",30,"python-sqlalchemy"],
  ["lambda-stmt-y-cache-de-compilacion","lambda_stmt() y caché de compilación","lambda_stmt() ayuda a reutilizar construcciones SQL cuando el perfilado lo justifica. La caché de compilación no almacena resultados de consultas.",40,"python-sqlalchemy"],
]);
group("analisis-de-datos/sqlalchemy/pandas",[
  ["definicion","Pandas y SQLAlchemy","Pandas puede leer SQL y escribir DataFrames mediante un Engine o Connection. Es una integración de dos bibliotecas, no una API de SQLAlchemy.",10,"python-sqlalchemy"],
  ["read-sql-read-sql-query-y-read-sql-table","read_sql(), read_sql_query() y read_sql_table()","read_sql() admite consulta o nombre de tabla; las otras dos expresan cada intención explícitamente.",20,"python-sqlalchemy"],
  ["params-index-col-y-parse-dates","params, index_col y parse_dates","params transmite valores de filtro; index_col define el índice del DataFrame; parse_dates convierte columnas temporales.",30,"python-sqlalchemy"],
  ["dtype-dtype-backend-y-coerce-float","dtype, dtype_backend y coerce_float","dtype convierte tipos del DataFrame; dtype_backend elige representación nullable o pyarrow; coerce_float puede convertir Decimal a float.",40,"python-sqlalchemy"],
  ["chunksize-en-lectura","chunksize en lectura","chunksize devuelve un iterador de DataFrames de hasta ese número de filas.",50,"python-sqlalchemy"],
  ["to-sql-if-exists-e-index","to_sql(), if_exists e index","to_sql() escribe DataFrames; append agrega, fail rechaza tablas existentes y replace elimina y recrea la tabla.",60,"python-sqlalchemy"],
  ["dtype-schema-index-label-y-escritura-por-bloques","dtype, schema, index_label y escritura por bloques","dtype asigna tipos SQL; schema elige esquema; index_label nombra el índice si se guarda; chunksize limita lotes. method=\"multi\" reúne filas en INSERT cuando el motor lo admite.",70,"python-sqlalchemy"],
  ["to-sql-en-una-transaccion","to_sql() en una transacción","Al pasar una Connection que ya está en una transacción, Pandas no la confirma por su cuenta.",80,"python-sqlalchemy"],
]);
group("analisis-de-datos/sqlalchemy/orm-modelos",[
  ["definicion","ORM: modelos y mapeo","ORM mapea clases Python a tablas y atributos a columnas. Puedes declarar tablas nuevas o mapear las ya definidas en Core.",10,"python-sqlalchemy"],
  ["declarativebase-mapped-y-mapped-column","DeclarativeBase, Mapped y mapped_column()","DeclarativeBase crea la base de modelos; Mapped tipa atributos mapeados; mapped_column configura columnas.",20,"python-sqlalchemy"],
  ["tablename-table-y-table-args","__tablename__, __table__ y __table_args__","__tablename__ declara una tabla; __table__ reutiliza una Table existente; __table_args__ añade restricciones y opciones.",30,"python-sqlalchemy"],
  ["registry-y-mapeo-imperativo","registry() y mapeo imperativo","registry administra mappers. map_imperatively() enlaza una clase común con una Table.",40,"python-sqlalchemy"],
  ["mapped-as-dataclass","mapped_as_dataclass()","Integra modelos ORM con dataclasses, generando métodos como __init__ según configuración.",50,"python-sqlalchemy"],
]);
group("analisis-de-datos/sqlalchemy/session",[
  ["definicion","Session y consultas ORM","Session administra la transacción ORM y las entidades que carga o modifica. No es una conexión global ni debe compartirse entre tareas concurrentes.",10,"python-sqlalchemy"],
  ["sessionmaker-y-context-manager","sessionmaker() y context manager","sessionmaker() crea una fábrica de sesiones configuradas. Su begin() abre sesión y transacción.",20,"python-sqlalchemy"],
  ["execute-scalars-y-get","execute(), scalars() y get()","execute() devuelve Result; scalars() devuelve valores o entidades; get() busca por clave primaria.",30,"python-sqlalchemy"],
  ["select-y-filtros-orm","select() y filtros ORM","Usa atributos de clases mapeadas como expresiones SQL.",40,"python-sqlalchemy"],
  ["from-statement-y-sql-textual-orm","from_statement() y SQL textual ORM","from_statement() permite cargar entidades a partir de una sentencia completa compatible con el mapeo.",50,"python-sqlalchemy"],
  ["identity-map-y-unit-of-work","identity map y unit of work","La identity map mantiene una instancia por identidad dentro de una sesión. Unit of work ordena y emite los cambios pendientes al hacer flush.",60,"python-sqlalchemy"],
]);
group("analisis-de-datos/sqlalchemy/orm-persistencia",[
  ["definicion","ORM: persistencia y estados","add(), delete() y cambios de atributos registran operaciones; flush() las envía a la transacción y commit() las confirma.",10,"python-sqlalchemy"],
  ["add-y-add-all","add() y add_all()","add() registra una instancia; add_all() registra varias. El INSERT ocurre durante flush.",20,"python-sqlalchemy"],
  ["delete-y-actualizacion-por-atributos","delete() y actualización por atributos","delete() marca una entidad para eliminación; modificar atributos marca cambios.",30,"python-sqlalchemy"],
  ["flush-commit-y-rollback","flush(), commit() y rollback()","flush sincroniza cambios con la base dentro de la transacción; commit confirma; rollback revierte.",40,"python-sqlalchemy"],
  ["transient-pending-persistent-deleted-y-detached","Transient, pending, persistent, deleted y detached","inspect(objeto) permite consultar estados del ORM: nuevo, pendiente, persistente, eliminado y separado.",50,"python-sqlalchemy"],
  ["new-dirty-y-deleted","new, dirty y deleted","Las colecciones de Session muestran objetos nuevos, modificados y marcados para borrar.",60,"python-sqlalchemy"],
  ["refresh-expire-y-expire-all","refresh(), expire() y expire_all()","refresh() recarga inmediatamente; expire() invalida atributos para recargarlos al acceder.",70,"python-sqlalchemy"],
  ["merge-y-expunge","merge() y expunge()","merge() copia estado a una instancia administrada y devuelve esa instancia. expunge() separa un objeto de la sesión; expunge_all() separa todos.",80,"python-sqlalchemy"],
  ["autoflush-no-autoflush-y-expire-on-commit","autoflush, no_autoflush y expire_on_commit","autoflush envía cambios antes de ciertas consultas; no_autoflush lo suspende temporalmente. expire_on_commit controla expiración al confirmar.",90,"python-sqlalchemy"],
  ["dml-masivo-orm","DML masivo ORM","Session.execute() puede ejecutar INSERT, UPDATE y DELETE sobre modelos. Las estrategias de sincronización coordinan objetos cargados.",100,"python-sqlalchemy"],
]);
group("analisis-de-datos/sqlalchemy/orm-relaciones",[
  ["definicion","ORM: relaciones","relationship() permite navegar entre entidades relacionadas. back_populates conecta los dos lados de la relación en memoria.",10,"python-sqlalchemy"],
  ["one-to-many-y-many-to-one","One-to-many y many-to-one","Una colección Mapped[list[Pedido]] representa el lado uno a muchos; una referencia Mapped[Cliente] representa el lado muchos a uno.",20,"python-sqlalchemy"],
  ["one-to-one","One-to-one","Una relación escalar en ambos lados expresa uno a uno en ORM; una restricción UNIQUE en la FK garantiza la unicidad en la base.",30,"python-sqlalchemy"],
  ["many-to-many-y-secondary","Many-to-many y secondary","Una tabla de asociación contiene las claves de ambos lados. relationship(secondary=...) permite navegar sin mapearla como entidad.",40,"python-sqlalchemy"],
  ["join-con-relaciones-y-aliased","join() con relaciones y aliased()","ORM puede construir joins con atributos relationship. aliased() crea otro rol para una entidad.",50,"python-sqlalchemy"],
  ["any-y-has","any() y has()","any() comprueba coincidencias en relaciones de colección; has() en relaciones escalares. Generan EXISTS.",60,"python-sqlalchemy"],
  ["cascade-delete-orphan-y-passive-deletes","cascade, delete-orphan y passive_deletes","cascade decide qué operaciones ORM se propagan; delete-orphan elimina entidades dependientes retiradas de la relación apropiada. passive_deletes delega parte del trabajo en la base.",70,"python-sqlalchemy"],
  ["primaryjoin-y-secondaryjoin","primaryjoin y secondaryjoin","Permiten especificar condiciones de enlace cuando la inferencia por claves no basta.",80,"python-sqlalchemy"],
]);
group("analisis-de-datos/sqlalchemy/orm-carga",[
  ["definicion","ORM: carga de relaciones y rendimiento","Las estrategias de carga determinan cuándo y cómo se consultan relaciones. Lazy loading consulta al acceder; eager loading prepara datos de antemano.",10,"python-sqlalchemy"],
  ["lazy-loading-y-n-1","Lazy loading y N+1","N+1 ocurre al consultar una lista y disparar una consulta adicional por cada objeto al acceder a su relación.",20,"python-sqlalchemy"],
  ["selectinload","selectinload()","Carga relaciones mediante una consulta adicional que utiliza las claves de las entidades principales.",30,"python-sqlalchemy"],
  ["joinedload-y-unique","joinedload() y unique()","joinedload() carga mediante un JOIN adicional. Al cargar colecciones con joinedload, aplica unique() al resultado ORM.",40,"python-sqlalchemy"],
  ["subqueryload-y-contains-eager","subqueryload() y contains_eager()","subqueryload() carga desde una subconsulta; contains_eager() usa un JOIN escrito explícitamente para poblar una relación.",50,"python-sqlalchemy"],
  ["raiseload-load-only-defer-y-undefer","raiseload(), load_only(), defer() y undefer()","raiseload() evita cargas lazy accidentales de relaciones. load_only/defer/undefer controlan columnas cargadas.",60,"python-sqlalchemy"],
]);
group("analisis-de-datos/sqlalchemy/orm-avanzado",[
  ["definicion","ORM: atributos y patrones avanzados","Los atributos híbridos y los mapeos especializados amplían cómo se representan y consultan entidades. Son útiles cuando una aplicación requiere más que consultas relacionales directas.",10,"python-sqlalchemy"],
  ["hybrid-property","hybrid_property","Un atributo híbrido puede funcionar como cálculo Python en una instancia y como expresión SQL en una clase.",20,"python-sqlalchemy"],
  ["column-property","column_property()","Mapea una expresión SQL como atributo ORM que se carga junto a la entidad.",30,"python-sqlalchemy"],
  ["association-proxy","association_proxy","Expone atributos de entidades relacionadas mediante una propiedad intermediaria.",40,"python-sqlalchemy"],
  ["herencia-y-polimorfismo","Herencia y polimorfismo","El ORM admite single-table, joined-table y concrete-table inheritance. polymorphic_on selecciona el subtipo al leer.",50,"python-sqlalchemy"],
  ["version-id-col","version_id_col","Configura una versión de fila para detectar cambios concurrentes al hacer flush de entidades individuales.",60,"python-sqlalchemy"],
  ["validates","validates()","Un validador ORM intercepta asignaciones normales a atributos. No reemplaza restricciones de base.",70,"python-sqlalchemy"],
  ["automap-y-deferredreflection","Automap y DeferredReflection","Automap genera mapeos a partir de metadatos reflejados; DeferredReflection aplaza la reflexión de clases declaradas.",80,"python-sqlalchemy"],
]);
group("analisis-de-datos/sqlalchemy/pool",[
  ["definicion","Pool de conexiones y concurrencia","El pool reutiliza conexiones físicas para evitar abrir una por consulta. Un Engine puede compartirse; cada hilo o tarea debe manejar su propia Connection o Session.",10,"python-sqlalchemy"],
  ["queuepool-nullpool-y-staticpool","QueuePool, NullPool y StaticPool","QueuePool limita y reutiliza conexiones; NullPool abre y cierra en cada uso; StaticPool mantiene una conexión.",20,"python-sqlalchemy"],
  ["pool-size-max-overflow-y-pool-timeout","pool_size, max_overflow y pool_timeout","Limitan conexiones retenidas, conexiones adicionales y tiempo de espera con QueuePool.",30,"python-sqlalchemy"],
  ["pool-recycle-y-pool-pre-ping","pool_recycle y pool_pre_ping","pool_recycle reemplaza conexiones viejas al volver a prestarlas; pool_pre_ping comprueba disponibilidad al obtener una conexión.",40,"python-sqlalchemy"],
  ["invalidate-y-reconexion","invalidate() y reconexión","invalidate() descarta la conexión DBAPI subyacente. Si existe una transacción pendiente, revierte antes de reconectar.",50,"python-sqlalchemy"],
  ["hilos-procesos-y-sesiones","Hilos, procesos y sesiones","Engine y pool pueden reutilizarse en un proceso; Connection y Session no se comparten simultáneamente. Tras fork, evita reutilizar conexiones heredadas.",60,"python-sqlalchemy"],
]);
group("analisis-de-datos/sqlalchemy/rendimiento",[
  ["definicion","Rendimiento, eventos y extensiones","El rendimiento depende del SQL, índices, volumen de datos, driver y modo de carga. Mide antes de cambiar la arquitectura.",10,"python-sqlalchemy"],
  ["stream-results-y-yield-per","stream_results y yield_per","Solicitan resultados en streaming o lotes de filas cuando el driver lo permite. yield_per también establece un tamaño de buffer.",20,"python-sqlalchemy"],
  ["insertmanyvalues-y-cargas-masivas","insertmanyvalues y cargas masivas","SQLAlchemy puede optimizar múltiples INSERT según dialecto, driver y RETURNING. executemany y batching no son idénticos.",30,"python-sqlalchemy"],
  ["event-listen-y-listens-for","event.listen() y listens_for()","Registran callbacks para eventos de Engine, Pool, Session y otros objetos.",40,"python-sqlalchemy"],
  ["eventos-de-pool-y-sesion","Eventos de pool y sesión","connect, checkout y checkin se refieren a conexiones; before_flush y otros eventos permiten observar el ciclo ORM.",50,"python-sqlalchemy"],
  ["perfilado-y-tiempos","Perfilado y tiempos","before_cursor_execute y after_cursor_execute permiten medir ejecución en el driver; el tiempo total puede incluir carga y transformación.",60,"python-sqlalchemy"],
  ["typedecorator-y-userdefinedtype","TypeDecorator y UserDefinedType","TypeDecorator amplía conversiones bind/result de un tipo existente; UserDefinedType describe un tipo SQL propio.",70,"python-sqlalchemy"],
  ["multiples-engines-y-sharding","Múltiples engines y sharding","Se pueden dirigir operaciones a distintas bases con engines separados o binds de Session. Horizontal sharding distribuye filas de una entidad entre bases.",80,"python-sqlalchemy"],
]);
group("analisis-de-datos/sqlalchemy/asyncio",[
  ["definicion","SQLAlchemy asyncio","AsyncEngine y AsyncConnection permiten usar drivers asíncronos mediante await. Requieren un driver compatible con asyncio.",10,"python-sqlalchemy"],
  ["asyncsession-y-async-sessionmaker","AsyncSession y async_sessionmaker()","AsyncSession ofrece operaciones ORM asíncronas; async_sessionmaker crea sesiones configuradas.",20,"python-sqlalchemy"],
  ["run-sync-y-asyncresult","run_sync() y AsyncResult","run_sync() permite invocar APIs síncronas adaptadas, como create_all(); stream() devuelve AsyncResult para iterar asíncronamente.",30,"python-sqlalchemy"],
]);
group("analisis-de-datos/sqlalchemy/alembic",[
  ["definicion","Alembic y migraciones","Alembic es una biblioteca externa que versiona cambios del esquema. SQLAlchemy create_all() no reemplaza migraciones.",10,"python-sqlalchemy"],
  ["revision-y-autogenerate","revision y autogenerate","revision crea un script de migración; --autogenerate compara metadata con el esquema configurado y propone operaciones.",20,"python-sqlalchemy"],
  ["upgrade-downgrade-y-revision-history","upgrade(), downgrade() y revision history","upgrade aplica migraciones hasta la revisión indicada; downgrade revierte según el código definido.",30,"python-sqlalchemy"],
]);
group("analisis-de-datos/sqlalchemy/etl-pruebas",[
  ["definicion","ETL, calidad de datos y pruebas","Un flujo ETL extrae datos, los transforma y los carga en un destino. SQLAlchemy gestiona conexiones, SQL y transacciones durante el proceso.",10,"python-sqlalchemy"],
  ["carga-de-csv-excel-y-json","Carga de CSV, Excel y JSON","Pandas puede leer archivos y convertirlos en registros; SQLAlchemy inserta esos registros en tablas.",20,"python-sqlalchemy"],
  ["cargas-incrementales-y-watermark","Cargas incrementales y watermark","Una marca de avance identifica datos nuevos o modificados. Una fecha con empates necesita un segundo criterio estable.",30,"python-sqlalchemy"],
  ["deduplicacion-y-validacion","Deduplicación y validación","Comprueba unicidad, nulos, tipos y conteos antes de persistir resultados.",40,"python-sqlalchemy"],
  ["exportar-y-automatizar-reportes","Exportar y automatizar reportes","Separa extracción, cálculo y exportación; parametriza fechas y usa rutas controladas.",50,"python-sqlalchemy"],
  ["testing-con-sqlite-en-memoria-y-rollback","Testing con SQLite en memoria y rollback","Una base aislada y una transacción reversible permiten probar consultas y cambios sin tocar producción.",60,"python-sqlalchemy"],
]);
group("analisis-de-datos/sqlite3/conexion-a-sqlite",[
  ["definicion","Conexión a SQLite","`sqlite3` es la interfaz de Python para el motor SQLite, que trabaja directamente con archivos o memoria sin un servidor independiente.",10,"python-sqlite3"],
  ["connect","connect()","Abre un archivo existente o crea uno nuevo si no existe.",20,"python-sqlite3"],
  ["memory",":memory:","Crea una base privada en RAM para experimentos o pruebas.",30,"python-sqlite3"],
  ["connection-y-cursor","Connection y Cursor","Connection representa la sesión con la base; Cursor representa la ejecución y lectura de una consulta.",40,"python-sqlite3"],
  ["close-y-closing","close() y closing()","Cierran recursos aunque ocurra una excepción si se usa `closing` como administrador de contexto.",50,"python-sqlite3"],
  ["uri-y-modos-de-apertura","URI y modos de apertura","Con `uri=True`, SQLite interpreta rutas `file:` y parámetros como `mode`.",60,"python-sqlite3"],
  ["memoria-compartida","Memoria compartida","Una URI nombrada con `mode=memory&cache=shared` permite compartir una base en RAM entre conexiones del mismo proceso.",70,"python-sqlite3"],
]);
group("analisis-de-datos/sqlite3/ejecutar-sentencias",[
  ["definicion","Ejecutar sentencias","`execute()` ejecuta una sentencia SQL; devuelve un cursor desde el que leer los resultados.",10,"python-sqlite3"],
  ["execute-con-cursor","execute() con cursor","Un cursor explícito permite reutilizar el objeto para ejecutar consultas sucesivas.",20,"python-sqlite3"],
  ["executemany","executemany()","Repite una sentencia DML parametrizada para cada conjunto de valores de un iterable.",30,"python-sqlite3"],
  ["executescript","executescript()","Ejecuta un texto que contiene varias sentencias SQL separadas por punto y coma.",40,"python-sqlite3"],
  ["atajos-de-connection","Atajos de Connection","`Connection.execute`, `executemany` y `executescript` crean un cursor implícito.",50,"python-sqlite3"],
  ["complete-statement","complete_statement()","Comprueba si el texto parece una sentencia completa por terminadores y cadenas cerradas.",60,"python-sqlite3"],
]);
group("analisis-de-datos/sqlite3/parametros-sql",[
  ["definicion","Parámetros SQL","Los parámetros vinculan valores de Python a una sentencia SQL sin construir el texto SQL con esos valores.",10,"python-sqlite3"],
  ["placeholder","Placeholder ?","Cada `?` recibe un valor de la secuencia en el mismo orden.",20,"python-sqlite3"],
  ["placeholder-nombre","Placeholder :nombre","Los parámetros nombrados toman valores de un diccionario cuyas claves no llevan dos puntos.",30,"python-sqlite3"],
  ["in-dinamico","IN dinámico","Para una lista variable se genera un placeholder por elemento y se vinculan los valores por separado.",40,"python-sqlite3"],
  ["identificadores-dinamicos","Identificadores dinámicos","Los parámetros representan valores, no nombres de tablas, columnas ni palabras clave.",50,"python-sqlite3"],
  ["sql-injection","SQL injection","Concatenar entrada externa a SQL permite que el contenido cambie la consulta. Los parámetros mantienen la entrada como dato.",60,"python-sqlite3"],
]);
group("analisis-de-datos/sqlite3/recuperar-filas",[
  ["definicion","Recuperar filas","Un cursor conserva la posición de lectura de su resultado; los métodos fetch consumen filas.",10,"python-sqlite3"],
  ["fetchone","fetchone()","Recupera la próxima fila, o None cuando no quedan filas.",20,"python-sqlite3"],
  ["fetchmany-y-arraysize","fetchmany() y arraysize","`fetchmany(n)` recupera hasta n filas; si se omite n usa `cursor.arraysize`.",30,"python-sqlite3"],
  ["fetchall","fetchall()","Recupera todas las filas que quedan, no las ya consumidas.",40,"python-sqlite3"],
  ["iterar-un-cursor","Iterar un cursor","El cursor es iterable y entrega filas sucesivas sin construir una lista completa de resultados.",50,"python-sqlite3"],
  ["returning","RETURNING","SQLite permite devolver columnas de las filas modificadas por INSERT, UPDATE o DELETE.",60,"python-sqlite3"],
]);
group("analisis-de-datos/sqlite3/metadatos-de-cursor-y-conexion",[
  ["definicion","Metadatos de cursor y conexión","El cursor expone metadatos del resultado y de ciertas modificaciones; la conexión conserva información de sesión.",10,"python-sqlite3"],
  ["description","description","Es una secuencia de tuplas de siete elementos por columna; sqlite3 rellena el nombre y deja los otros campos en None.",20,"python-sqlite3"],
  ["rowcount","rowcount","Indica filas modificadas por INSERT, UPDATE, DELETE o REPLACE; para otras sentencias normalmente es -1.",30,"python-sqlite3"],
  ["lastrowid","lastrowid","Retiene el ROWID de la última inserción exitosa mediante execute con INSERT o REPLACE.",40,"python-sqlite3"],
  ["total-changes-y-cursor-connection","total_changes y cursor.connection","`total_changes` acumula cambios desde que se abrió la conexión; `cursor.connection` devuelve su conexión.",50,"python-sqlite3"],
]);
group("analisis-de-datos/sqlite3/crud-y-estructura",[
  ["definicion","CRUD y estructura","CRUD reúne crear registros, leerlos, actualizarlos y eliminarlos. SQLite usa SQL para estas operaciones; Python organiza valores y resultados.",10,"python-sqlite3"],
  ["create-table-y-create-index","CREATE TABLE y CREATE INDEX","CREATE TABLE define columnas y restricciones; CREATE INDEX crea una estructura que puede acelerar búsquedas.",20,"python-sqlite3"],
  ["insert-into","INSERT INTO","Inserta registros nuevos, preferiblemente con una lista explícita de columnas.",30,"python-sqlite3"],
  ["select","SELECT","Lee registros o resultados de consultas analíticas.",40,"python-sqlite3"],
  ["update","UPDATE","Cambia registros existentes según una condición.",50,"python-sqlite3"],
  ["delete","DELETE","Elimina filas seleccionadas, sujeto a restricciones y acciones referenciales.",60,"python-sqlite3"],
  ["alter-table-y-drop-table","ALTER TABLE y DROP TABLE","ALTER cambia la estructura; DROP elimina la tabla y sus datos.",70,"python-sqlite3"],
  ["on-conflict-y-upsert","ON CONFLICT y UPSERT","ON CONFLICT permite actualizar o ignorar una inserción que choca con una clave única.",80,"python-sqlite3"],
]);
group("analisis-de-datos/sqlite3/transacciones",[
  ["definicion","Transacciones","Una transacción agrupa cambios que se confirman juntos o se revierten.",10,"python-sqlite3"],
  ["commit","commit()","Confirma cambios pendientes.",20,"python-sqlite3"],
  ["rollback","rollback()","Descarta cambios no confirmados.",30,"python-sqlite3"],
  ["autocommit","autocommit","Controla el manejo de transacciones: False, True o LEGACY_TRANSACTION_CONTROL.",40,"python-sqlite3"],
  ["isolation-level","isolation_level","En modo legado controla el BEGIN implícito de DML: DEFERRED, IMMEDIATE, EXCLUSIVE o None.",50,"python-sqlite3"],
  ["begin-commit-y-rollback-sql","BEGIN, COMMIT y ROLLBACK SQL","Con autocommit=True se puede controlar una transacción mediante sentencias SQL.",60,"python-sqlite3"],
  ["in-transaction","in_transaction","Indica si SQLite está dentro de una transacción de bajo nivel.",70,"python-sqlite3"],
  ["with-connection","with Connection","Confirma al salir normalmente o revierte al salir con excepción si hay una transacción aplicable.",80,"python-sqlite3"],
  ["savepoint","SAVEPOINT","Permite revertir solo parte de una transacción.",90,"python-sqlite3"],
  ["lotes-atomicos","Lotes atómicos","executemany puede dejar cambios parciales si no hay una transacción apropiada.",100,"python-sqlite3"],
]);
group("analisis-de-datos/sqlite3/tipos-de-datos",[
  ["definicion","Tipos de datos","SQLite tiene cinco clases de almacenamiento que sqlite3 convierte a tipos Python.",10,"python-sqlite3"],
  ["afinidad-de-tipos","Afinidad de tipos","El tipo declarado orienta conversiones pero no impone siempre una clase de almacenamiento.",20,"python-sqlite3"],
  ["strict-tables","STRICT TABLES","Restringe los valores a tipos admitidos y rechaza conversiones incompatibles.",30,"python-sqlite3"],
  ["none-y-null","None y NULL","None se vincula como NULL; para buscar valores ausentes usa IS NULL.",40,"python-sqlite3"],
  ["fechas-y-horas","Fechas y horas","SQLite no tiene un tipo de almacenamiento específico para fechas; usa texto ISO, día juliano o timestamp Unix.",50,"python-sqlite3"],
  ["rowid-e-integer-primary-key","ROWID e INTEGER PRIMARY KEY","ROWID identifica filas de tablas ordinarias; INTEGER PRIMARY KEY suele ser su alias.",60,"python-sqlite3"],
  ["autoincrement","AUTOINCREMENT","Evita reutilizar ROWID previamente confirmados de esa tabla.",70,"python-sqlite3"],
  ["without-rowid","WITHOUT ROWID","Almacena una tabla según su clave primaria declarada, sin ROWID interno.",80,"python-sqlite3"],
]);
group("analisis-de-datos/sqlite3/representacion-de-resultados",[
  ["definicion","Representación de resultados","Una row factory transforma cada fila recuperada; por defecto es una tupla.",10,"python-sqlite3"],
  ["sqlite3-row-y-keys","sqlite3.Row y keys()","Row permite acceso por nombre sin distinguir mayúsculas, posición y keys().",20,"python-sqlite3"],
  ["row-factory-personalizada","row_factory personalizada","Una función recibe el cursor y la tupla de valores y devuelve la representación elegida.",30,"python-sqlite3"],
  ["namedtuple-y-dataclass","namedtuple y dataclass","Una factory puede devolver objetos con atributos.",40,"python-sqlite3"],
  ["connection-row-factory-y-cursor-row-factory","Connection.row_factory y Cursor.row_factory","El valor de la conexión se copia al crear el cursor.",50,"python-sqlite3"],
  ["text-factory","text_factory","Define cómo convertir los valores TEXT; por defecto es str.",60,"python-sqlite3"],
]);
group("analisis-de-datos/sqlite3/adaptadores-y-convertidores",[
  ["definicion","Adaptadores y convertidores","Los adaptadores transforman objetos Python para almacenarlos; los convertidores reconstruyen objetos al leer.",10,"python-sqlite3"],
  ["register-adapter","register_adapter()","Registra una función que transforma un tipo Python a un valor compatible con SQLite.",20,"python-sqlite3"],
  ["conform-y-prepareprotocol","__conform__() y PrepareProtocol","Un objeto puede adaptarse mediante __conform__ cuando se solicita PrepareProtocol.",30,"python-sqlite3"],
  ["register-converter","register_converter()","Registra una función que recibe bytes y devuelve un objeto Python.",40,"python-sqlite3"],
  ["parse-decltypes","PARSE_DECLTYPES","Busca convertidores según el tipo declarado de la columna.",50,"python-sqlite3"],
  ["parse-colnames","PARSE_COLNAMES","Busca convertidores en alias de la forma nombre [TIPO].",60,"python-sqlite3"],
]);
group("analisis-de-datos/sqlite3/errores-y-diagnostico",[
  ["definicion","Errores y diagnóstico","sqlite3 usa excepciones para distinguir errores de datos, SQL y uso de la API.",10,"python-sqlite3"],
  ["integrityerror","IntegrityError","Indica violaciones de restricciones como claves primarias, foráneas o CHECK.",20,"python-sqlite3"],
  ["operationalerror","OperationalError","Indica problemas operativos como tabla inexistente, SQL inválido o bloqueo.",30,"python-sqlite3"],
  ["programmingerror","ProgrammingError","Indica uso incorrecto de la API, como una cantidad incorrecta de parámetros.",40,"python-sqlite3"],
  ["jerarquia-db-api","Jerarquía DB-API","DatabaseError agrupa DataError, OperationalError, IntegrityError, InternalError, ProgrammingError y NotSupportedError; InterfaceError deriva de Error.",50,"python-sqlite3"],
  ["sqlite-errorcode-y-sqlite-errorname","sqlite_errorcode y sqlite_errorname","Las excepciones procedentes de SQLite pueden exponer un código numérico y un nombre simbólico.",60,"python-sqlite3"],
  ["try-except-y-finally","try, except y finally","finally garantiza ejecutar la liberación de recursos incluso tras un error.",70,"python-sqlite3"],
]);
group("analisis-de-datos/sqlite3/inspeccion-y-validacion-de-sqlite",[
  ["definicion","Inspección y validación de SQLite","sqlite_schema y PRAGMA permiten conocer estructura y configuración de una base.",10,"python-sqlite3"],
  ["pragma-table-info-y-table-list","PRAGMA table_info y table_list","table_info devuelve columnas y restricciones básicas; table_list enumera tablas y vistas.",20,"python-sqlite3"],
  ["pragma-foreign-keys","PRAGMA foreign_keys","Controla la comprobación de claves foráneas en la conexión.",30,"python-sqlite3"],
  ["pragma-foreign-key-list","PRAGMA foreign_key_list","Devuelve relaciones declaradas para una tabla.",40,"python-sqlite3"],
  ["pragma-integrity-check-y-foreign-key-check","PRAGMA integrity_check y foreign_key_check","integrity_check revisa consistencia interna; foreign_key_check busca violaciones referenciales.",50,"python-sqlite3"],
  ["pragma-index-list-e-index-info","PRAGMA index_list e index_info","Permiten consultar índices de una tabla y columnas de un índice.",60,"python-sqlite3"],
  ["attach-y-detach-database","ATTACH y DETACH DATABASE","ATTACH incorpora otra base bajo un nombre de esquema; DETACH la separa.",70,"python-sqlite3"],
]);
group("analisis-de-datos/sqlite3/integracion-con-pandas-y-archivos",[
  ["definicion","Integración con pandas y archivos","sqlite3 permite combinar SQL con herramientas de análisis y archivos para extraer, transformar y cargar datos (ETL).",10,"python-sqlite3"],
  ["read-sql-query-y-read-sql","read_sql_query() y read_sql()","pandas puede leer el resultado de SQL directamente como DataFrame a partir de una conexión sqlite3.",20,"python-sqlite3"],
  ["params-y-parse-dates","params y parse_dates","params pasa parámetros a SQL; parse_dates convierte columnas a fechas de pandas.",30,"python-sqlite3"],
  ["to-sql","to_sql()","Escribe un DataFrame en una tabla de SQLite.",40,"python-sqlite3"],
  ["if-exists-dtype-y-chunksize","if_exists, dtype y chunksize","if_exists controla si falla, añade o reemplaza; dtype especifica tipos y chunksize el tamaño del lote.",50,"python-sqlite3"],
  ["lectura-por-bloques","Lectura por bloques","read_sql_query con chunksize devuelve un iterador de DataFrames.",60,"python-sqlite3"],
  ["csv","CSV","csv permite convertir filas SQL en texto tabular e importar registros desde archivos.",70,"python-sqlite3"],
  ["importar-csv","Importar CSV","DictReader interpreta encabezados como claves; executemany carga los registros transformados.",80,"python-sqlite3"],
  ["json","JSON","json convierte registros Python compatibles en JSON y viceversa.",90,"python-sqlite3"],
  ["importar-json","Importar JSON","json.loads interpreta texto JSON como objetos Python; los valores se insertan con parámetros.",100,"python-sqlite3"],
  ["validar-conteos-y-duplicados","Validar conteos y duplicados","La validación compara resultados con reglas de negocio, no solo con la ausencia de errores.",110,"python-sqlite3"],
]);
group("analisis-de-datos/sqlite3/concurrencia-y-rendimiento",[
  ["definicion","Concurrencia y rendimiento","SQLite permite múltiples lectores pero serializa las escrituras; el rendimiento depende también de índices, transacciones y tamaño de resultados.",10,"python-sqlite3"],
  ["explain-query-plan","EXPLAIN QUERY PLAN","Muestra una descripción de cómo se accede a las tablas e índices.",20,"python-sqlite3"],
  ["pragma-journal-mode-y-wal","PRAGMA journal_mode y WAL","El modo WAL registra cambios en un archivo adicional y permite que lectores y escritor trabajen simultáneamente en más situaciones.",30,"python-sqlite3"],
  ["timeout-y-busy-timeout","timeout y busy_timeout","timeout indica segundos de espera ante ciertos bloqueos; PRAGMA busy_timeout usa milisegundos.",40,"python-sqlite3"],
  ["conexiones-independientes-y-bloqueos","Conexiones independientes y bloqueos","Conexiones a un mismo archivo compiten por el acceso de escritura.",50,"python-sqlite3"],
  ["check-same-thread-y-threadsafety","check_same_thread y threadsafety","Por defecto la conexión solo se usa en el hilo que la creó; threadsafety informa el nivel DB-API soportado por la compilación.",60,"python-sqlite3"],
  ["cached-statements","cached_statements","Configura cuántas sentencias preparadas puede conservar la conexión para reutilizarlas.",70,"python-sqlite3"],
  ["vacuum-analyze-y-pragma-optimize","VACUUM, ANALYZE y PRAGMA optimize","VACUUM reconstruye la base; ANALYZE recopila estadísticas; optimize ayuda a mantenerlas cuando es conveniente.",80,"python-sqlite3"],
]);
group("analisis-de-datos/sqlite3/copias-y-exportacion-de-bases",[
  ["definicion","Copias y exportación de bases","El módulo permite copiar una base completa o exportar su contenido a SQL o bytes.",10,"python-sqlite3"],
  ["backup","backup()","Copia una base SQLite a otra conexión, incluso si existen accesos concurrentes compatibles.",20,"python-sqlite3"],
  ["iterdump","iterdump()","Genera sentencias SQL que reconstruyen una base.",30,"python-sqlite3"],
  ["serialize-y-deserialize","serialize() y deserialize()","serialize obtiene una representación binaria de una base; deserialize carga esos bytes en una conexión.",40,"python-sqlite3"],
]);
group("analisis-de-datos/sqlite3/funciones-sql-personalizadas",[
  ["definicion","Funciones SQL personalizadas","SQLite puede ejecutar funciones Python registradas en una conexión para calcular valores dentro de SQL.",10,"python-sqlite3"],
  ["create-function","create_function()","Registra una función escalar SQL con nombre, número de argumentos y callable Python.",20,"python-sqlite3"],
  ["create-aggregate","create_aggregate()","Registra una agregación cuya clase implementa step y finalize.",30,"python-sqlite3"],
  ["create-window-function","create_window_function()","Registra una función agregada de ventana con step, inverse, value y finalize.",40,"python-sqlite3"],
  ["create-collation","create_collation()","Registra una comparación de texto personalizada para COLLATE.",50,"python-sqlite3"],
]);
group("analisis-de-datos/sqlite3/callbacks-y-control-de-ejecucion",[
  ["definicion","Callbacks y control de ejecución","Los callbacks son funciones Python que SQLite invoca durante determinadas operaciones.",10,"python-sqlite3"],
  ["set-trace-callback","set_trace_callback()","Recibe el texto de cada sentencia SQL ejecutada por el motor, incluidas algunas sentencias internas.",20,"python-sqlite3"],
  ["set-progress-handler","set_progress_handler()","Invoca un callback cada cierto número de instrucciones de la máquina virtual SQLite.",30,"python-sqlite3"],
  ["set-authorizer","set_authorizer()","Permite aceptar, denegar o ignorar acciones solicitadas por SQL.",40,"python-sqlite3"],
  ["interrupt","interrupt()","Solicita interrumpir operaciones SQL en ejecución desde otro hilo.",50,"python-sqlite3"],
  ["enable-callback-tracebacks","enable_callback_tracebacks()","Habilita la impresión de trazas de excepciones de callbacks que normalmente no se muestran completas.",60,"python-sqlite3"],
]);
group("analisis-de-datos/sqlite3/blob-y-acceso-binario",[
  ["definicion","BLOB y acceso binario","Un BLOB conserva bytes sin interpretarlos como texto. sqlite3 acepta bytes directamente.",10,"python-sqlite3"],
  ["blobopen-y-zeroblob","blobopen() y zeroblob()","Abre un BLOB existente para lectura y escritura incremental; zeroblob reserva un tamaño fijo.",20,"python-sqlite3"],
  ["read-write-seek-tell-y-close","read(), write(), seek(), tell() y close()","Blob se comporta como un archivo de tamaño fijo con posición de lectura y escritura.",30,"python-sqlite3"],
]);
group("analisis-de-datos/sqlite3/configuracion-y-extensiones",[
  ["definicion","Configuración y extensiones","La conexión expone límites y opciones de SQLite; algunas dependen de la versión y compilación.",10,"python-sqlite3"],
  ["getlimit-y-setlimit","getlimit() y setlimit()","Leen o modifican límites de recursos del motor, identificados por constantes SQLITE_LIMIT.",20,"python-sqlite3"],
  ["getconfig-y-setconfig","getconfig() y setconfig()","Consultan o modifican opciones booleanas SQLITE_DBCONFIG de la conexión.",30,"python-sqlite3"],
  ["extensiones-cargables","Extensiones cargables","enable_load_extension habilita o deshabilita la carga; load_extension carga una biblioteca SQLite nativa.",40,"python-sqlite3"],
  ["factory-de-conexion-y-cursor","factory de conexión y cursor","El parámetro factory permite usar subclases de Connection o Cursor para personalizar su comportamiento.",50,"python-sqlite3"],
]);
group("analisis-de-datos/sqlite3/compatibilidad-y-db-api-2-0",[
  ["definicion","Compatibilidad y DB-API 2.0","sqlite3 implementa la interfaz DB-API 2.0 de Python y se apoya en una versión concreta del motor SQLite.",10,"python-sqlite3"],
  ["apilevel-y-paramstyle","apilevel y paramstyle","apilevel identifica la versión de DB-API; paramstyle anuncia el estilo de parámetros declarado.",20,"python-sqlite3"],
  ["sqlite-version-y-sqlite-version-info","sqlite_version y sqlite_version_info","Informan la versión del motor como texto y tupla numérica.",30,"python-sqlite3"],
  ["setinputsizes-y-setoutputsize","setinputsizes() y setoutputsize()","Métodos requeridos por DB-API que no realizan ninguna operación en sqlite3.",40,"python-sqlite3"],
  ["cambios-entre-versiones","Cambios entre versiones","La disponibilidad de funciones depende de Python y del motor; algunas API antiguas se deprecian o eliminan.",50,"python-sqlite3"],
]);
group("analisis-de-datos/sqlite3/pruebas-y-flujos-reproducibles",[
  ["definicion","Pruebas y flujos reproducibles","Una base aislada permite probar consultas, escrituras y reglas de integridad sin tocar datos reales.",10,"python-sqlite3"],
  ["aislamiento-de-pruebas","Aislamiento de pruebas","Cada prueba abre su propia base para que las modificaciones no contaminen otras pruebas.",20,"python-sqlite3"],
  ["procesamiento-incremental-y-generadores","Procesamiento incremental y generadores","Combina iteración o fetchmany con executemany para procesar registros sin cargar todo en memoria.",30,"python-sqlite3"],
  ["cli-de-sqlite3","CLI de sqlite3","Python incluye una interfaz de línea de comandos para ejecutar SQL sin escribir un script Python.",40,"python-sqlite3"],
]);
group("analisis-de-datos/tableau/entorno-de-trabajo",[
  ["definicion","Entorno de trabajo","Un workbook contiene hojas de análisis, dashboards e historias. El espacio de trabajo permite conectar datos y construir vistas arrastrando campos.",10,false],
  ["data-source","Data Source","La pestaña Data Source muestra conexiones, modelo y vista previa de registros.",20,false],
  ["rows-y-columns","Rows y Columns","Los estantes determinan la estructura de la vista: filas y columnas, encabezados o ejes.",30,false],
  ["marks-card","Marks card","Controla tipo de marca y codificaciones visuales: Color, Size, Label/Text, Detail, Tooltip y Shape cuando aplica.",40,false],
  ["show-me","Show Me","Sugiere visualizaciones compatibles con los campos seleccionados.",50,false],
  ["analytics-pane","Analytics pane","Permite añadir referencias, distribuciones y modelos a una vista.",60,false],
]);
group("analisis-de-datos/tableau/conexiones",[
  ["definicion","Conexiones","Una fuente de datos conecta Tableau con archivos, bases o fuentes publicadas; puede consultar en vivo o usar una extracción.",10,false],
  ["excel-y-texto","Excel y archivos de texto","Los archivos locales permiten analizar hojas y CSV; la primera fila suele representar encabezados.",20,false],
  ["bases-de-datos-y-custom-sql","Bases de datos y Custom SQL","Un conector SQL consulta tablas o una consulta personalizada del motor remoto.",30,false],
  ["live","Live","Una conexión Live consulta la fuente cuando Tableau necesita datos, sujeta a caché y disponibilidad.",40,false],
  ["extract","Extract","Una extracción es una copia de datos optimizada para consultar con Hyper.",50,false],
  ["refresh-de-datos","Refresh de datos","Actualiza la conexión o vuelve a construir una extracción con datos de origen.",60,false],
]);
group("analisis-de-datos/tableau/campos",[
  ["definicion","Data pane y campos","El Data pane organiza campos y permite modificar su rol, tipo y propiedades sin modificar necesariamente el archivo de origen.",10,false],
  ["tipos-de-datos","Tipos de datos","String, Number, Date, Date & Time, Boolean y roles geográficos determinan operaciones disponibles.",20,false],
  ["dimensions-y-measures","Dimensions y Measures","Una dimensión separa las marcas en grupos; una medida representa valores que suelen agregarse.",30,false],
  ["discrete-y-continuous","Discrete y Continuous","Los campos discretos (azules) crean encabezados; los continuos (verdes) crean ejes.",40,false],
  ["measure-names-y-values","Measure Names y Measure Values","Campos generados que permiten mostrar varias medidas en una misma vista.",50,false],
  ["count-de-tabla","Count de tabla","Desde el modelo lógico de 2020.2, cada tabla tiene un campo generado de conteo de registros.",60,false],
  ["alias-y-propiedades","Alias y propiedades","Los alias cambian etiquetas de miembros discretos; las propiedades predeterminadas controlan formato y agregación inicial.",70,false],
  ["carpetas-y-campos-ocultos","Carpetas y campos ocultos","Organizan el panel y reducen campos visibles; ocultar no es una medida de seguridad.",80,false],
]);
group("analisis-de-datos/tableau/modelo-de-datos",[
  ["definicion","Modelo de datos","El modelo define cómo se combinan entidades y qué granularidad tiene cada una. Tableau distingue relaciones lógicas de joins físicos.",10,false],
  ["granularidad","Granularidad","El nivel de detalle de una tabla indica qué representa cada registro.",20,false],
  ["relationships","Relationships","Una relación mantiene tablas lógicas separadas; Tableau determina las combinaciones requeridas por la vista.",30,false],
  ["cardinalidad-e-integridad","Cardinalidad e integridad","Cardinalidad describe cuántas filas pueden corresponder a una clave; integridad referencial indica si hay coincidencias garantizadas.",40,false],
  ["capas-logica-y-fisica","Capas lógica y física","El lienzo lógico usa relaciones; abrir una tabla lógica revela su capa física de joins y unions.",50,false],
  ["joins","Joins","Un join combina columnas de filas compatibles mediante claves y un tipo explícito de unión.",60,false],
  ["tipos-de-join","Tipos de join","Inner conserva coincidencias; Left/Right conservan también el lado correspondiente; Full conserva ambos.",70,false],
  ["duplicacion-por-join","Duplicación por join","Un join a una tabla con varias filas por clave puede multiplicar valores agregados.",80,false],
  ["union","Union","Una unión apila filas de tablas compatibles, en lugar de añadir columnas.",90,false],
  ["data-blending","Data blending","Combina resultados agregados de fuentes independientes mediante campos de enlace en una hoja.",100,false],
  ["multi-fact-relationships","Multi-fact relationships","Desde 2024.2, el modelo permite varias tablas base de hechos conectadas por dimensiones compartidas.",110,false],
]);
group("analisis-de-datos/tableau/campos-calculados",[
  ["definicion","Campos calculados","Un campo calculado deriva valores mediante una expresión que utiliza campos, constantes y funciones.",10,false],
  ["calculo-por-fila-y-agregado","Cálculo por fila y agregado","Un cálculo por fila trabaja sobre registros; uno agregado trabaja sobre los valores agrupados en la vista.",20,false],
  ["operadores","Operadores","Permiten aritmética, comparación y lógica con AND, OR y NOT.",30,false],
  ["mezcla-de-agregados","Mezcla de agregados","Tableau rechaza expresiones que mezclan componentes agregados y no agregados en el mismo nivel cuando no son compatibles.",40,false],
  ["conversion-de-tipos","Conversión de tipos","STR, INT, FLOAT, DATE y DATETIME convierten valores entre tipos compatibles.",50,false],
]);
group("analisis-de-datos/tableau/agregaciones",[
  ["definicion","Agregaciones","Una agregación resume las filas en cada marca de la vista. La dimensión presente determina el grupo.",10,false],
  ["sum-y-avg","SUM y AVG","SUM suma valores y AVG obtiene la media aritmética de valores no nulos.",20,false],
  ["count-y-countd","COUNT y COUNTD","COUNT cuenta valores no nulos; COUNTD cuenta valores distintos no nulos.",30,false],
  ["min-y-max","MIN y MAX","Devuelven el valor menor o mayor de un conjunto.",40,false],
  ["median-y-dispersion","MEDIAN y dispersión","MEDIAN devuelve la mediana; STDEV y VAR estiman dispersión muestral, con variantes poblacionales.",50,false],
  ["attr","ATTR","Devuelve un único valor si los valores no nulos de la marca coinciden; muestra asterisco si difieren.",60,false],
  ["desagregar-medidas","Desagregar medidas","Analysis > Aggregate Measures controla si se agregan las medidas en la vista.",70,false],
]);
group("analisis-de-datos/tableau/nulos-y-logica",[
  ["definicion","Nulos y lógica","Las funciones lógicas permiten clasificar registros, tratar faltantes y crear indicadores.",10,false],
  ["if-y-elseif","IF y ELSEIF","Evalúan condiciones en orden; ELSE define la alternativa cuando ninguna se cumple.",20,false],
  ["case","CASE","Compara una expresión con valores concretos mediante WHEN y THEN.",30,false],
  ["ifnull-y-zn","IFNULL y ZN","IFNULL sustituye un nulo por un valor compatible; ZN devuelve cero si un número es nulo.",40,false],
  ["iif","IIF","IIF elige una expresión para verdadero, falso y opcionalmente desconocido.",50,false],
]);
group("analisis-de-datos/tableau/funciones-de-texto",[
  ["definicion","Funciones de texto","Las funciones de texto limpian, extraen y combinan cadenas para analizarlas o etiquetarlas.",10,false],
  ["upper-lower-y-trim","UPPER, LOWER y TRIM","Cambian mayúsculas/minúsculas o eliminan espacios de extremos.",20,false],
  ["left-right-y-mid","LEFT, RIGHT y MID","Extraen caracteres del inicio, final o una posición; MID comienza a contar en 1.",30,false],
  ["contains-startswith-y-endswith","CONTAINS, STARTSWITH y ENDSWITH","Comprueban si un texto contiene, empieza o termina con un patrón.",40,false],
  ["split-y-replace","SPLIT y REPLACE","SPLIT separa un token por delimitador; REPLACE sustituye coincidencias de texto.",50,false],
  ["len-y-concatenacion","LEN y concatenación","LEN cuenta caracteres; + concatena cadenas en Tableau.",60,false],
]);
group("analisis-de-datos/tableau/funciones-numericas",[
  ["definicion","Funciones numéricas","Transforman valores numéricos para redondear, calcular magnitudes y construir métricas.",10,false],
  ["round-ceiling-y-floor","ROUND, CEILING y FLOOR","ROUND redondea a cierta precisión; CEILING y FLOOR aproximan hacia arriba y abajo respectivamente.",20,false],
  ["abs-y-division-protegida","ABS y división protegida","ABS elimina el signo; una división debe tratar explícitamente un denominador cero.",30,false],
]);
group("analisis-de-datos/tableau/fechas",[
  ["definicion","Fechas","Las fechas permiten agrupar eventos en periodos, comparar tiempos y construir series cronológicas.",10,false],
  ["date-parts-y-date-values","Date parts y date values","Una parte de fecha extrae componentes; un valor truncado representa un periodo concreto.",20,false],
  ["datepart-y-datename","DATEPART y DATENAME","DATEPART devuelve una parte numérica; DATENAME devuelve su nombre textual.",30,false],
  ["datetrunc","DATETRUNC","Lleva la fecha al inicio del periodo elegido.",40,false],
  ["datediff-y-dateadd","DATEDIFF y DATEADD","DATEDIFF calcula diferencias en unidades de fecha; DATEADD desplaza fechas.",50,false],
  ["today-y-now","TODAY y NOW","Devuelven fecha actual y fecha-hora actual respectivamente.",60,false],
  ["dateparse-y-makedate","DATEPARSE y MAKEDATE","DATEPARSE interpreta texto con un patrón; MAKEDATE construye una fecha a partir de año, mes y día.",70,false],
  ["calendario-fiscal","Calendario fiscal","Configurar el inicio del año fiscal cambia determinados niveles de fecha utilizados en la vista.",80,false],
]);
group("analisis-de-datos/tableau/filtros-y-ordenamiento",[
  ["definicion","Filtros y ordenamiento","Los filtros limitan datos o marcas; el ordenamiento define la secuencia de presentación.",10,false],
  ["filtros-de-dimension","Filtros de dimensión","Seleccionan miembros de una dimensión mediante listas, patrones o condiciones.",20,false],
  ["filtros-de-medida","Filtros de medida","Restringen marcas según un agregado o valores no agregados si se elige All Values.",30,false],
  ["filtros-de-fecha","Filtros de fecha","Permiten fechas relativas, rangos y partes de calendario.",40,false],
  ["top-n-y-contexto","Top N y filtros de contexto","Top N selecciona los mejores miembros por una medida; un filtro de contexto restringe primero el universo considerado.",50,false],
  ["filtros-de-fuente-y-extract","Filtros de fuente y extract","Los filtros de fuente limitan los datos disponibles para hojas de esa fuente; los de extract limitan lo extraído.",60,false],
  ["show-filter-y-alcance","Show Filter y alcance","Expone controles y permite aplicar el filtro a una hoja o a varias compatibles.",70,false],
  ["ordenamiento","Ordenamiento","Sort cambia el orden de los miembros de una dimensión según etiqueta, campo o criterio manual.",80,false],
]);
group("analisis-de-datos/tableau/agrupar-y-segmentar",[
  ["definicion","Agrupar y segmentar","Groups, sets, bins y jerarquías organizan miembros de dimensiones para distintas preguntas.",10,false],
  ["groups","Groups","Agrupan miembros discretos bajo un nombre común.",20,false],
  ["sets","Sets","Un set representa miembros In/Out; puede ser fijo o dinámico según condiciones.",30,false],
  ["bins","Bins","Dividen una medida numérica en intervalos de tamaño constante.",40,false],
  ["jerarquias","Jerarquías","Organizan dimensiones en niveles para expandir y contraer detalle.",50,false],
]);
group("analisis-de-datos/tableau/graficos-basicos",[
  ["definicion","Gráficos básicos","Para comparar las ventas de dos regiones, dibuja una barra por región. La longitud de cada barra representa la suma de sus ventas.",10,false],
  ["barras-y-apiladas","Barras y barras apiladas","Las barras comparan categorías; apilarlas muestra la composición del total.",20,false],
  ["lineas-y-areas","Líneas y áreas","Una línea muestra evolución ordenada; un área enfatiza magnitud acumulando visualmente desde la base.",30,false],
  ["dispersion","Dispersión","Compara dos medidas numéricas por entidad o registro.",40,false],
  ["tablas-y-crosstabs","Tablas y crosstabs","Una tabla de texto muestra valores exactos cruzando dimensiones y medidas.",50,false],
  ["heatmap-y-highlight-table","Heatmap y highlight table","Codifican valores mediante intensidad de color; la tabla resaltada también conserva valores visibles.",60,false],
  ["treemap-y-pie","Treemap y pie","Representan partes de un total mediante áreas o ángulos.",70,false],
  ["histogramas-y-box-plots","Histogramas y box plots","Un histograma cuenta registros por intervalo; un box plot resume distribución y posibles extremos.",80,false],
]);
group("analisis-de-datos/tableau/graficos-con-varias-medidas",[
  ["definicion","Gráficos con varias medidas","Varias medidas pueden compartir una tabla, un eje o ejes separados según sus unidades.",10,false],
  ["combined-axis","Combined axis","Varias medidas comparten una escala mediante Measure Values.",20,false],
  ["dual-axis-y-sincronizacion","Dual axis y sincronización","Dual Axis superpone dos ejes con tarjetas Marks separadas; sincronizarlos iguala escalas compatibles.",30,false],
  ["totales-y-subtotales","Totales y subtotales","Analysis > Totals añade subtotales y totales de una tabla; Tableau puede recalcular agregados a nivel del total.",40,false],
  ["kpi-y-formato","KPI y formato","Una tarjeta KPI resume una métrica y puede incluir contexto comparativo.",50,false],
]);
group("analisis-de-datos/tableau/mapas",[
  ["definicion","Mapas","Los mapas usan roles geográficos o coordenadas para representar datos por ubicación.",10,false],
  ["roles-geograficos-y-ubicaciones","Roles geográficos y ubicaciones desconocidas","El geocodificador interpreta campos con roles como país, estado o ciudad; Edit Locations resuelve ambigüedades.",20,false],
  ["mapas-de-simbolos-y-rellenos","Mapas de símbolos y rellenos","Los símbolos codifican magnitud en puntos; los mapas rellenos colorean polígonos disponibles.",30,false],
]);
group("analisis-de-datos/tableau/parametros",[
  ["definicion","Parámetros","Un parámetro es un valor controlado por el usuario que puede participar en cálculos, filtros o referencias.",10,false],
  ["lista-rango-y-fechas","Lista, rango y fechas","Los parámetros pueden permitir todos los valores, una lista o un rango, según su tipo.",20,false],
  ["selector-de-metricas","Selector de métricas","Un parámetro puede determinar cuál de varios cálculos se muestra.",30,false],
  ["top-n-dinamico","Top N dinámico","Un parámetro entero permite modificar cuántos miembros conserva un filtro Top.",40,false],
  ["parametros-dinamicos","Parámetros dinámicos","Pueden cargar valores permitidos o un valor inicial desde un campo al abrir el workbook.",50,false],
  ["escenarios-what-if","Escenarios what-if","Un parámetro permite simular supuestos sin modificar datos reales.",60,false],
]);
group("analisis-de-datos/tableau/table-calculations",[
  ["definicion","Table calculations","Los cálculos de tabla operan sobre marcas ya agregadas en la vista, como acumulados, rankings o comparaciones.",10,false],
  ["compute-using","Compute Using","Determina qué dimensiones se recorren (addressing) y cuáles separan el cálculo en particiones.",20,false],
  ["running-sum","RUNNING_SUM","Suma desde el inicio de la partición hasta la marca actual.",30,false],
  ["lookup","LOOKUP","Devuelve el valor de una marca a un desplazamiento relativo; -1 consulta la anterior.",40,false],
  ["diferencia-y-porcentaje-de-cambio","Diferencia y porcentaje de cambio","Compara el valor actual con otra marca; el cambio porcentual divide por la base de comparación.",50,false],
  ["percent-of-total","Percent of Total","Divide cada marca por la suma de la partición.",60,false],
  ["rank-y-rank-dense","RANK y RANK_DENSE","Asignan posiciones por valor; RANK deja huecos tras empates, RANK_DENSE no.",70,false],
  ["index-first-last-y-size","INDEX, FIRST, LAST y SIZE","INDEX numera marcas, FIRST y LAST dan desplazamientos a extremos y SIZE cuenta marcas de la partición.",80,false],
  ["window-sum-y-window-avg","WINDOW_SUM y WINDOW_AVG","Agregan una ventana de marcas con límites relativos opcionales.",90,false],
  ["filtros-de-table-calculations","Filtros de table calculations","Un filtro basado en cálculo de tabla oculta marcas después de calcular la partición.",100,false],
]);
group("analisis-de-datos/tableau/lod-expressions",[
  ["definicion","LOD Expressions","Una expresión de nivel de detalle (LOD) calcula agregados a una granularidad explícita, independiente o relativa a la vista.",10,false],
  ["fixed","FIXED","Calcula al nivel de las dimensiones declaradas, sin depender de las dimensiones de la vista.",20,false],
  ["include","INCLUDE","Añade dimensiones al nivel de detalle de la vista y permite reagregar el resultado.",30,false],
  ["exclude","EXCLUDE","Quita dimensiones del nivel de detalle de la vista.",40,false],
  ["lod-y-filtros","LOD y filtros","FIXED se evalúa después de filtros de fuente/contexto y antes de filtros ordinarios de dimensión; INCLUDE y EXCLUDE después de estos últimos.",50,false],
  ["elegir-lod-o-table-calculation","Elegir LOD o table calculation","LOD define granularidad de agregación; table calculation opera sobre marcas de una vista concreta.",60,false],
]);
group("analisis-de-datos/tableau/orden-de-operaciones",[
  ["definicion","Orden de operaciones","Tableau aplica operaciones en una secuencia definida; mover un filtro a contexto puede cambiar el significado del resultado.",10,false],
  ["top-n-frente-a-dimension","Top N frente a dimensión","Top N y filtros ordinarios de dimensión no forman automáticamente un ranking condicionado uno por otro.",20,false],
  ["filtro-de-medida-frente-a-dimension","Filtro de medida frente a dimensión","El filtro de dimensión reduce registros o miembros antes del agregado; el de medida selecciona marcas agregadas.",30,false],
]);
group("analisis-de-datos/tableau/metricas-de-negocio",[
  ["definicion","Métricas de negocio","Una métrica transforma datos en una medida útil para decidir. Define unidad, población, filtros y denominador antes de calcularla.",10,false],
  ["beneficio-y-margen","Beneficio y margen","Beneficio resta costos de ingresos; margen divide beneficio entre ventas.",20,false],
  ["ticket-y-compradores","Ticket promedio y compradores","Ticket promedio divide ventas por pedidos distintos; compradores se cuentan por identificador único.",30,false],
  ["tasa-de-cancelacion","Tasa de cancelación","Divide pedidos cancelados entre pedidos totales, sin duplicar líneas.",40,false],
  ["mom-yoy-y-acumulados","MoM, YoY y acumulados","MoM compara meses consecutivos; YoY compara el mismo periodo del año anterior; MTD/QTD/YTD acumulan desde inicio del periodo correspondiente.",50,false],
  ["periodos-a-la-fecha","Periodos a la fecha","MTD, QTD y YTD incluyen fechas desde el inicio del mes, trimestre o año hasta una fecha de corte.",60,false],
  ["metas-y-variacion","Metas y variación","El cumplimiento compara resultado con objetivo; la desviación absoluta resta el objetivo.",70,false],
  ["cohortes","Cohortes","Agrupan entidades por un evento inicial, como su primera compra.",80,false],
  ["retencion","Retención","Mide cuántas entidades de una cohorte vuelven en un periodo posterior.",90,false],
  ["conversion-y-funnels","Conversión y funnels","Un funnel compara entidades que pasan por etapas definidas, idealmente en orden y con una misma población.",100,false],
]);
group("analisis-de-datos/tableau/analisis-estadistico",[
  ["definicion","Análisis estadístico","Las herramientas analíticas añaden referencias, modelos y resúmenes de distribución a las vistas.",10,false],
  ["reference-lines-y-bands","Reference lines y bands","Las líneas muestran valores de referencia; bandas señalan un intervalo.",20,false],
  ["trend-lines","Trend lines","Ajustan modelos estadísticos a marcas para describir relación entre variables.",30,false],
  ["forecast","Forecast","Proyecta series temporales mediante modelos de suavizado exponencial.",40,false],
  ["clustering","Clustering","Agrupa marcas con características numéricas similares mediante un modelo de clustering.",50,false],
]);
group("analisis-de-datos/tableau/dashboards",[
  ["definicion","Dashboards","Un dashboard reúne hojas, controles y objetos para responder preguntas relacionadas en una sola pantalla.",10,false],
  ["contenedores-y-layout","Contenedores y layout","Contenedores horizontales y verticales organizan objetos; tiled comparte espacio y floating permite posicionamiento libre.",20,false],
  ["size-y-dispositivo","Size y diseño por dispositivo","El tamaño del dashboard puede ser fijo, automático o rango; Device Designer permite variantes según dispositivo.",30,false],
  ["filtros-compartidos","Filtros compartidos","Un filtro mostrado en un dashboard puede afectar varias hojas según configuración.",40,false],
  ["tooltips-y-viz-in-tooltip","Tooltips y Viz in Tooltip","Tooltip muestra contexto al pasar por una marca; Viz in Tooltip incorpora una hoja filtrada por la marca.",50,false],
  ["diseno-y-accesibilidad","Diseño y accesibilidad","Jerarquía visual, contraste, texto legible y codificación redundante ayudan a interpretar dashboards.",60,false],
  ["stories","Stories","Una historia organiza puntos narrativos con hojas o dashboards y explicaciones.",70,false],
]);
group("analisis-de-datos/tableau/acciones-e-interactividad",[
  ["definicion","Acciones e interactividad","Las acciones conectan una selección, hover o menú con cambios en otras vistas o controles.",10,false],
  ["filter-actions","Filter actions","Filtran hojas destino según valores de las marcas seleccionadas.",20,false],
  ["highlight-actions","Highlight actions","Resaltan marcas relacionadas sin eliminar las demás.",30,false],
  ["url-actions","URL actions","Abren un enlace fijo o construido con valores de una marca.",40,false],
  ["parameter-actions","Parameter actions","Cambian un parámetro según el valor de una marca seleccionada.",50,false],
  ["set-actions","Set actions","Actualizan miembros de un set mediante interacciones.",60,false],
  ["navegacion-y-drill-through","Navegación y drill-through","Los botones Navigation o Go to Sheet llevan a una hoja/dashboard de detalle; una filter action puede transmitir contexto.",70,false],
  ["dynamic-zone-visibility","Dynamic Zone Visibility","Permite mostrar u ocultar zonas del dashboard según un parámetro o campo booleano adecuado.",80,false],
]);
group("analisis-de-datos/tableau/validacion-de-datos",[
  ["definicion","Validación de datos","Validar una vista consiste en comprobar que sus registros, filtros, granularidad y agregados representan la pregunta correctamente.",10,false],
  ["view-data-y-exportacion","View Data y exportación","View Data permite examinar datos de una marca; exportar una crosstab facilita contrastar cifras.",20,false],
  ["duplicados-y-claves","Duplicados y claves","Comparar conteo total y distinto ayuda a distinguir duplicados de una granularidad legítima.",30,false],
  ["contrastar-contra-sql","Contrastar contra SQL","Una consulta externa con la misma población y granularidad permite verificar agregados.",40,false],
]);
group("analisis-de-datos/tableau/prep-flujos",[
  ["definicion","Tableau Prep: flujos","Tableau Prep organiza la preparación en un flujo de pasos que se pueden revisar, combinar y ejecutar.",10,false],
  ["input-y-profile-pane","Input y Profile pane","Input configura conexión y campos; Profile pane resume valores y distribución de campos.",20,false],
  ["steps-y-ramas","Steps y ramas","Un flujo permite dividir la preparación en ramas con pasos diferentes.",30,false],
]);
group("analisis-de-datos/tableau/prep-limpieza",[
  ["definicion","Tableau Prep: limpieza","La limpieza corrige tipos, faltantes, etiquetas y registros repetidos mediante pasos documentados.",10,false],
  ["tipos-renombrar-y-eliminar","Tipos, renombrar y eliminar","Permite corregir tipo y nombres o retirar campos que no se necesitan.",20,false],
  ["nulos-y-filtros","Nulos y filtros","Los filtros conservan o excluyen registros; se pueden tratar nulos con cálculos o selección de valores.",30,false],
  ["group-values","Group Values","Agrupa variantes de texto bajo un valor elegido, manualmente o con opciones de coincidencia.",40,false],
  ["deduplicar","Deduplicar","Deduplicar conserva un registro por clave según un criterio explícito.",50,false],
  ["split-y-calculos","Split y cálculos","Divide texto en columnas o crea campos derivados en Clean Step.",60,false],
]);
group("analisis-de-datos/tableau/prep-transformacion",[
  ["definicion","Tableau Prep: transformación","Los pasos de transformación cambian la forma o granularidad de los datos y combinan fuentes.",10,false],
  ["pivot-columnas-a-filas","Pivot columnas a filas","Convierte varias columnas de una misma medida en filas con nombre y valor.",20,false],
  ["pivot-filas-a-columnas","Pivot filas a columnas","Convierte valores de una dimensión en columnas y agrega valores cuando es necesario.",30,false],
  ["aggregate-step","Aggregate Step","Reduce filas agrupando dimensiones y calculando agregados.",40,false],
  ["join-step","Join Step","Combina columnas de entradas por claves y muestra filas coincidentes y excluidas.",50,false],
  ["union-step","Union Step","Apila entradas con estructura compatible y permite revisar campos no coincidentes.",60,false],
]);
group("analisis-de-datos/tableau/prep-salida",[
  ["definicion","Tableau Prep: salida","Un Output Step define dónde se guardarán los datos resultantes; ejecutar el flujo genera esa salida.",10,false],
  ["archivos-de-flujo-y-salida","Archivos de flujo y salida","Los archivos .tfl guardan el flujo, .tflx pueden empaquetar recursos; los resultados se pueden escribir a CSV, Hyper u otros destinos compatibles.",20,false],
  ["publicar-y-programar-flujos","Publicar y programar flujos","Publicar un flujo en Cloud/Server permite ejecutarlo y, con permisos y capacidad correspondiente, programar tareas.",30,false],
]);
group("analisis-de-datos/tableau/archivos-y-publicacion",[
  ["definicion","Archivos y publicación","Un workbook puede guardarse localmente o publicarse para que otros usuarios lo consulten según permisos.",10,false],
  ["twb-twbx-tds-tdsx","TWB, TWBX, TDS y TDSX","TWB guarda definición del workbook; TWBX puede empaquetar recursos locales. TDS describe una fuente y TDSX puede empaquetarla con datos locales.",20,false],
  ["tableau-public","Tableau Public","Servicio para publicar visualizaciones públicamente; las opciones de visibilidad no convierten el contenido publicado en privado.",30,false],
  ["tableau-cloud-y-server","Tableau Cloud y Server","Cloud es servicio alojado; Server se despliega y administra en infraestructura propia o gestionada.",40,false],
  ["fuentes-publicadas","Fuentes publicadas","Una fuente publicada centraliza conexión, modelo y metadatos para reutilizarlos en varios workbooks.",50,false],
  ["refresh-programado-y-bridge","Refresh programado y Bridge","Un sitio puede programar refrescos de extract; Bridge permite ciertas conexiones entre Cloud y fuentes en redes privadas.",60,false],
  ["suscripciones-y-alertas","Suscripciones y alertas","Las suscripciones envían vistas programadas; alertas basadas en datos avisan cuando una medida supera una condición compatible.",70,false],
]);
group("analisis-de-datos/tableau/seguridad-y-gobernanza",[
  ["definicion","Seguridad y gobernanza","La gobernanza establece quién usa, modifica y valida datos y contenido.",10,false],
  ["roles-y-permisos","Roles y permisos","El rol de sitio limita capacidades máximas y los permisos controlan operaciones sobre contenido.",20,false],
  ["row-level-security","Row-level security","Restringe qué filas puede consultar cada usuario mediante una política aplicada a los datos.",30,false],
  ["certificacion-y-linaje","Certificación y linaje","Una fuente certificada identifica contenido respaldado por responsables; el linaje muestra dependencias si Catalog está habilitado.",40,false],
]);
group("analisis-de-datos/tableau/rendimiento",[
  ["definicion","Rendimiento","Optimizar implica reducir trabajo innecesario de consulta y renderizado sin alterar la respuesta del análisis.",10,false],
  ["performance-recorder","Performance Recorder","Registra eventos y tiempos de construcción de vistas y consultas donde están disponibles.",20,false],
  ["optimizar-modelo-y-filtros","Optimizar modelo y filtros","Granularidad adecuada, menos campos necesarios y filtros selectivos reducen carga potencial; el beneficio depende de la fuente.",30,false],
]);
group("analisis-de-datos/tableau/integraciones",[
  ["definicion","Integraciones","Tableau se integra con servicios y aplicaciones externas para ampliar cálculos, automatización o visualización embebida.",10,false],
  ["python-y-r","Python y R","Las extensiones analíticas permiten enviar datos agregados a servicios externos como TabPy o Rserve mediante funciones SCRIPT_* compatibles.",20,false],
  ["rest-api-y-automatizacion","REST API y automatización","REST API permite gestionar contenido y tareas de un sitio mediante autenticación y permisos.",30,false],
  ["embedded-analytics-y-extensiones","Embedded Analytics y extensiones","Embedding API integra vistas publicadas en una web; extensiones pueden ampliar la funcionalidad de dashboards.",40,false],
]);
group("lenguajes/java/introduccion",[
  ["archivo","Archivo","Un archivo es un trabajo guardado con un nombre, como un sobre con su etiqueta.",5,false],
]);
export const markdownCatalog: MarkdownCatalog = {...{
  "areas": [],
  "groups": [
    {
      "id": "orquestacion",
      "orden": 10,
      "titulo": "Orquestación y DAGs",
      "toolKey": "analisis-de-datos/airflow"
    },
    {
      "id": "instalacion",
      "orden": 20,
      "titulo": "Instalación y entorno",
      "toolKey": "analisis-de-datos/airflow"
    },
    {
      "id": "arquitectura",
      "orden": 30,
      "titulo": "Arquitectura y componentes",
      "toolKey": "analisis-de-datos/airflow"
    },
    {
      "id": "definir-dag",
      "orden": 40,
      "titulo": "Definir un DAG",
      "toolKey": "analisis-de-datos/airflow"
    },
    {
      "id": "tareas-dependencias",
      "orden": 50,
      "titulo": "Tareas y dependencias",
      "toolKey": "analisis-de-datos/airflow"
    },
    {
      "id": "taskflow",
      "orden": 60,
      "titulo": "TaskFlow API",
      "toolKey": "analisis-de-datos/airflow"
    },
    {
      "id": "operators",
      "orden": 70,
      "titulo": "Operators",
      "toolKey": "analisis-de-datos/airflow"
    },
    {
      "id": "connections-hooks",
      "orden": 80,
      "titulo": "Hooks, Connections y secretos",
      "toolKey": "analisis-de-datos/airflow"
    },
    {
      "id": "schedule",
      "orden": 90,
      "titulo": "Programación temporal",
      "toolKey": "analisis-de-datos/airflow"
    },
    {
      "id": "dag-runs",
      "orden": 100,
      "titulo": "DAG Runs, intervalos y backfill",
      "toolKey": "analisis-de-datos/airflow"
    },
    {
      "id": "xcom",
      "orden": 110,
      "titulo": "XCom y almacenamiento de resultados",
      "toolKey": "analisis-de-datos/airflow"
    },
    {
      "id": "configuracion-tareas",
      "orden": 120,
      "titulo": "Variables, Params y contexto",
      "toolKey": "analisis-de-datos/airflow"
    },
    {
      "id": "templates",
      "orden": 130,
      "titulo": "Templates Jinja y macros",
      "toolKey": "analisis-de-datos/airflow"
    },
    {
      "id": "sensors",
      "orden": 140,
      "titulo": "Sensores y esperas",
      "toolKey": "analisis-de-datos/airflow"
    },
    {
      "id": "control-ejecucion",
      "orden": 150,
      "titulo": "Control de ejecución y recuperación",
      "toolKey": "analisis-de-datos/airflow"
    },
    {
      "id": "trigger-rules",
      "orden": 160,
      "titulo": "Trigger rules y ramas",
      "toolKey": "analisis-de-datos/airflow"
    },
    {
      "id": "alertas",
      "orden": 170,
      "titulo": "Callbacks, notificaciones y alertas",
      "toolKey": "analisis-de-datos/airflow"
    },
    {
      "id": "dag-generacion",
      "orden": 180,
      "titulo": "Dynamic DAG Generation",
      "toolKey": "analisis-de-datos/airflow"
    },
    {
      "id": "task-mapping",
      "orden": 190,
      "titulo": "Dynamic Task Mapping",
      "toolKey": "analisis-de-datos/airflow"
    },
    {
      "id": "assets",
      "orden": 200,
      "titulo": "Assets y dependencias entre DAGs",
      "toolKey": "analisis-de-datos/airflow"
    },
    {
      "id": "concurrencia",
      "orden": 210,
      "titulo": "Concurrencia y capacidad",
      "toolKey": "analisis-de-datos/airflow"
    },
    {
      "id": "executors",
      "orden": 220,
      "titulo": "Executors y workers",
      "toolKey": "analisis-de-datos/airflow"
    },
    {
      "id": "integraciones",
      "orden": 230,
      "titulo": "Integraciones y providers",
      "toolKey": "analisis-de-datos/airflow"
    },
    {
      "id": "ingenieria-pipelines",
      "orden": 240,
      "titulo": "Ingeniería de pipelines",
      "toolKey": "analisis-de-datos/airflow"
    },
    {
      "id": "calidad-linaje",
      "orden": 250,
      "titulo": "Calidad de datos y linaje",
      "toolKey": "analisis-de-datos/airflow"
    },
    {
      "id": "testing",
      "orden": 260,
      "titulo": "Testing y debugging",
      "toolKey": "analisis-de-datos/airflow"
    },
    {
      "id": "operacion",
      "orden": 270,
      "titulo": "Interfaz, CLI y REST API",
      "toolKey": "analisis-de-datos/airflow"
    },
    {
      "id": "observabilidad",
      "orden": 280,
      "titulo": "Observabilidad y diagnóstico",
      "toolKey": "analisis-de-datos/airflow"
    },
    {
      "id": "seguridad",
      "orden": 290,
      "titulo": "Seguridad",
      "toolKey": "analisis-de-datos/airflow"
    },
    {
      "id": "despliegue",
      "orden": 300,
      "titulo": "Despliegue y administración",
      "toolKey": "analisis-de-datos/airflow"
    },
    {
      "id": "rendimiento",
      "orden": 310,
      "titulo": "Rendimiento y buenas prácticas",
      "toolKey": "analisis-de-datos/airflow"
    },
    {
      "id": "extensiones",
      "orden": 320,
      "titulo": "Extensiones y APIs",
      "toolKey": "analisis-de-datos/airflow"
    },
    {
      "id": "compatibilidad",
      "orden": 330,
      "titulo": "Compatibilidad Airflow 2 y 3",
      "toolKey": "analisis-de-datos/airflow"
    },
    {
      "id": "pipeline-ventas",
      "orden": 340,
      "titulo": "Pipeline de ventas de extremo a extremo",
      "toolKey": "analisis-de-datos/airflow"
    },
    {
      "id": "workflows-y-entorno",
      "orden": 10,
      "titulo": "Workflows y entorno",
      "toolKey": "analisis-de-datos/alteryx"
    },
    {
      "id": "entrada-y-salida",
      "orden": 20,
      "titulo": "Entrada y salida",
      "toolKey": "analisis-de-datos/alteryx"
    },
    {
      "id": "tipos-de-datos-y-select",
      "orden": 30,
      "titulo": "Tipos de datos y Select",
      "toolKey": "analisis-de-datos/alteryx"
    },
    {
      "id": "filter-y-logica",
      "orden": 40,
      "titulo": "Filter y lógica",
      "toolKey": "analisis-de-datos/alteryx"
    },
    {
      "id": "formula-y-expresiones",
      "orden": 50,
      "titulo": "Formula y expresiones",
      "toolKey": "analisis-de-datos/alteryx"
    },
    {
      "id": "funciones-de-texto",
      "orden": 60,
      "titulo": "Funciones de texto",
      "toolKey": "analisis-de-datos/alteryx"
    },
    {
      "id": "fechas-y-horas",
      "orden": 70,
      "titulo": "Fechas y horas",
      "toolKey": "analisis-de-datos/alteryx"
    },
    {
      "id": "null-y-limpieza",
      "orden": 80,
      "titulo": "NULL y limpieza",
      "toolKey": "analisis-de-datos/alteryx"
    },
    {
      "id": "sort-sample-y-record-id",
      "orden": 90,
      "titulo": "Sort, Sample y Record ID",
      "toolKey": "analisis-de-datos/alteryx"
    },
    {
      "id": "unique-y-duplicados",
      "orden": 100,
      "titulo": "Unique y duplicados",
      "toolKey": "analisis-de-datos/alteryx"
    },
    {
      "id": "summarize-y-agregaciones",
      "orden": 110,
      "titulo": "Summarize y agregaciones",
      "toolKey": "analisis-de-datos/alteryx"
    },
    {
      "id": "join-y-relaciones",
      "orden": 120,
      "titulo": "Join y relaciones",
      "toolKey": "analisis-de-datos/alteryx"
    },
    {
      "id": "union-y-otras-combinaciones",
      "orden": 130,
      "titulo": "Union y otras combinaciones",
      "toolKey": "analisis-de-datos/alteryx"
    },
    {
      "id": "parse-y-estructuras-anidadas",
      "orden": 140,
      "titulo": "Parse y estructuras anidadas",
      "toolKey": "analisis-de-datos/alteryx"
    },
    {
      "id": "transformacion-de-forma",
      "orden": 150,
      "titulo": "Transformación de forma",
      "toolKey": "analisis-de-datos/alteryx"
    },
    {
      "id": "calculos-entre-filas-y-ventanas",
      "orden": 160,
      "titulo": "Cálculos entre filas y ventanas",
      "toolKey": "analisis-de-datos/alteryx"
    },
    {
      "id": "calidad-de-datos-y-pruebas",
      "orden": 170,
      "titulo": "Calidad de datos y pruebas",
      "toolKey": "analisis-de-datos/alteryx"
    },
    {
      "id": "metricas-de-negocio",
      "orden": 180,
      "titulo": "Métricas de negocio",
      "toolKey": "analisis-de-datos/alteryx"
    },
    {
      "id": "procesamiento-dinamico",
      "orden": 190,
      "titulo": "Procesamiento dinámico",
      "toolKey": "analisis-de-datos/alteryx"
    },
    {
      "id": "control-de-ejecucion-y-depuracion",
      "orden": 200,
      "titulo": "Control de ejecución y depuración",
      "toolKey": "analisis-de-datos/alteryx"
    },
    {
      "id": "macros",
      "orden": 210,
      "titulo": "Macros",
      "toolKey": "analisis-de-datos/alteryx"
    },
    {
      "id": "analytic-apps-e-interfaz",
      "orden": 220,
      "titulo": "Analytic Apps e interfaz",
      "toolKey": "analisis-de-datos/alteryx"
    },
    {
      "id": "bases-de-datos-e-in-database",
      "orden": 230,
      "titulo": "Bases de datos e In-Database",
      "toolKey": "analisis-de-datos/alteryx"
    },
    {
      "id": "integraciones-y-desarrollo",
      "orden": 240,
      "titulo": "Integraciones y desarrollo",
      "toolKey": "analisis-de-datos/alteryx"
    },
    {
      "id": "conectores-empresariales",
      "orden": 250,
      "titulo": "Conectores empresariales",
      "toolKey": "analisis-de-datos/alteryx"
    },
    {
      "id": "reporting",
      "orden": 260,
      "titulo": "Reporting",
      "toolKey": "analisis-de-datos/alteryx"
    },
    {
      "id": "estadistica-y-exploracion",
      "orden": 270,
      "titulo": "Estadística y exploración",
      "toolKey": "analisis-de-datos/alteryx"
    },
    {
      "id": "modelos-predictivos",
      "orden": 280,
      "titulo": "Modelos predictivos",
      "toolKey": "analisis-de-datos/alteryx"
    },
    {
      "id": "clustering-y-analisis-prescriptivo",
      "orden": 290,
      "titulo": "Clustering y análisis prescriptivo",
      "toolKey": "analisis-de-datos/alteryx"
    },
    {
      "id": "series-temporales-y-experimentacion",
      "orden": 300,
      "titulo": "Series temporales y experimentación",
      "toolKey": "analisis-de-datos/alteryx"
    },
    {
      "id": "intelligence-suite-y-ml-asistido",
      "orden": 310,
      "titulo": "Intelligence Suite y ML asistido",
      "toolKey": "analisis-de-datos/alteryx"
    },
    {
      "id": "texto-documentos-e-ia",
      "orden": 320,
      "titulo": "Texto, documentos e IA",
      "toolKey": "analisis-de-datos/alteryx"
    },
    {
      "id": "datos-espaciales-y-geograficos",
      "orden": 330,
      "titulo": "Datos espaciales y geográficos",
      "toolKey": "analisis-de-datos/alteryx"
    },
    {
      "id": "rendimiento-y-dependencias",
      "orden": 340,
      "titulo": "Rendimiento y dependencias",
      "toolKey": "analisis-de-datos/alteryx"
    },
    {
      "id": "alteryx-server-y-automatizacion",
      "orden": 350,
      "titulo": "Alteryx Server y automatización",
      "toolKey": "analisis-de-datos/alteryx"
    },
    {
      "id": "alteryx-one-y-cloud",
      "orden": 360,
      "titulo": "Alteryx One y cloud",
      "toolKey": "analisis-de-datos/alteryx"
    },
    {
      "id": "ingenieria-de-datos-aplicada",
      "orden": 370,
      "titulo": "Ingeniería de datos aplicada",
      "toolKey": "analisis-de-datos/alteryx"
    },
    {
      "id": "arquitectura-y-fundamentos",
      "orden": 10,
      "titulo": "Arquitectura y fundamentos",
      "toolKey": "analisis-de-datos/databricks"
    },
    {
      "id": "unity-catalog-y-gobernanza",
      "orden": 20,
      "titulo": "Unity Catalog y gobernanza",
      "toolKey": "analisis-de-datos/databricks"
    },
    {
      "id": "notebooks-y-desarrollo",
      "orden": 30,
      "titulo": "Notebooks y desarrollo",
      "toolKey": "analisis-de-datos/databricks"
    },
    {
      "id": "databricks-sql",
      "orden": 40,
      "titulo": "Databricks SQL",
      "toolKey": "analisis-de-datos/databricks"
    },
    {
      "id": "delta-lake",
      "orden": 50,
      "titulo": "Delta Lake",
      "toolKey": "analisis-de-datos/databricks"
    },
    {
      "id": "pyspark",
      "orden": 60,
      "titulo": "PySpark",
      "toolKey": "analisis-de-datos/databricks"
    },
    {
      "id": "ingesta-de-datos",
      "orden": 70,
      "titulo": "Ingesta de datos",
      "toolKey": "analisis-de-datos/databricks"
    },
    {
      "id": "etl-y-elt",
      "orden": 80,
      "titulo": "ETL y ELT",
      "toolKey": "analisis-de-datos/databricks"
    },
    {
      "id": "structured-streaming",
      "orden": 90,
      "titulo": "Structured Streaming",
      "toolKey": "analisis-de-datos/databricks"
    },
    {
      "id": "lakeflow-spark-declarative-pipelines",
      "orden": 100,
      "titulo": "Lakeflow Spark Declarative Pipelines",
      "toolKey": "analisis-de-datos/databricks"
    },
    {
      "id": "lakeflow-jobs",
      "orden": 110,
      "titulo": "Lakeflow Jobs",
      "toolKey": "analisis-de-datos/databricks"
    },
    {
      "id": "rendimiento-y-optimizacion",
      "orden": 120,
      "titulo": "Rendimiento y optimización",
      "toolKey": "analisis-de-datos/databricks"
    },
    {
      "id": "databricks-ai-bi",
      "orden": 130,
      "titulo": "Databricks AI/BI",
      "toolKey": "analisis-de-datos/databricks"
    },
    {
      "id": "administracion-de-databricks",
      "orden": 140,
      "titulo": "Administración de Databricks",
      "toolKey": "analisis-de-datos/databricks"
    },
    {
      "id": "seguridad-y-cumplimiento",
      "orden": 150,
      "titulo": "Seguridad y cumplimiento",
      "toolKey": "analisis-de-datos/databricks"
    },
    {
      "id": "lakehouse-federation",
      "orden": 160,
      "titulo": "Lakehouse Federation",
      "toolKey": "analisis-de-datos/databricks"
    },
    {
      "id": "apache-iceberg-e-interoperabilidad",
      "orden": 170,
      "titulo": "Apache Iceberg e interoperabilidad",
      "toolKey": "analisis-de-datos/databricks"
    },
    {
      "id": "lakebase",
      "orden": 180,
      "titulo": "Lakebase",
      "toolKey": "analisis-de-datos/databricks"
    },
    {
      "id": "calidad-y-observabilidad-de-datos",
      "orden": 190,
      "titulo": "Calidad y observabilidad de datos",
      "toolKey": "analisis-de-datos/databricks"
    },
    {
      "id": "system-tables-y-finops",
      "orden": 200,
      "titulo": "System Tables y FinOps",
      "toolKey": "analisis-de-datos/databricks"
    },
    {
      "id": "sql-avanzado",
      "orden": 210,
      "titulo": "SQL avanzado",
      "toolKey": "analisis-de-datos/databricks"
    },
    {
      "id": "analisis-especializado",
      "orden": 220,
      "titulo": "Análisis especializado",
      "toolKey": "analisis-de-datos/databricks"
    },
    {
      "id": "devops-y-dataops",
      "orden": 230,
      "titulo": "DevOps y DataOps",
      "toolKey": "analisis-de-datos/databricks"
    },
    {
      "id": "machine-learning-y-mlflow",
      "orden": 240,
      "titulo": "Machine Learning y MLflow",
      "toolKey": "analisis-de-datos/databricks"
    },
    {
      "id": "inteligencia-artificial-generativa",
      "orden": 250,
      "titulo": "Inteligencia artificial generativa",
      "toolKey": "analisis-de-datos/databricks"
    },
    {
      "id": "integraciones-externas",
      "orden": 260,
      "titulo": "Integraciones externas",
      "toolKey": "analisis-de-datos/databricks"
    },
    {
      "id": "arquitectura-empresarial",
      "orden": 270,
      "titulo": "Arquitectura empresarial",
      "toolKey": "analisis-de-datos/databricks"
    },
    {
      "id": "fundamentos-de-dbt",
      "orden": 10,
      "titulo": "Fundamentos de dbt",
      "toolKey": "analisis-de-datos/dbt"
    },
    {
      "id": "instalacion-y-proyecto",
      "orden": 20,
      "titulo": "Instalación y proyecto",
      "toolKey": "analisis-de-datos/dbt"
    },
    {
      "id": "sources-y-seeds",
      "orden": 30,
      "titulo": "Sources y seeds",
      "toolKey": "analisis-de-datos/dbt"
    },
    {
      "id": "modelos-sql-y-dependencias",
      "orden": 40,
      "titulo": "Modelos SQL y dependencias",
      "toolKey": "analisis-de-datos/dbt"
    },
    {
      "id": "materializaciones",
      "orden": 50,
      "titulo": "Materializaciones",
      "toolKey": "analisis-de-datos/dbt"
    },
    {
      "id": "configuracion-de-recursos",
      "orden": 60,
      "titulo": "Configuración de recursos",
      "toolKey": "analisis-de-datos/dbt"
    },
    {
      "id": "comandos-de-trabajo",
      "orden": 70,
      "titulo": "Comandos de trabajo",
      "toolKey": "analisis-de-datos/dbt"
    },
    {
      "id": "jinja-basico",
      "orden": 80,
      "titulo": "Jinja básico",
      "toolKey": "analisis-de-datos/dbt"
    },
    {
      "id": "macros-y-contexto",
      "orden": 90,
      "titulo": "Macros y contexto",
      "toolKey": "analisis-de-datos/dbt"
    },
    {
      "id": "data-tests",
      "orden": 100,
      "titulo": "Data tests",
      "toolKey": "analisis-de-datos/dbt"
    },
    {
      "id": "unit-tests-y-contratos",
      "orden": 110,
      "titulo": "Unit tests y contratos",
      "toolKey": "analisis-de-datos/dbt"
    },
    {
      "id": "source-freshness",
      "orden": 120,
      "titulo": "Source freshness",
      "toolKey": "analisis-de-datos/dbt"
    },
    {
      "id": "seleccion-de-nodos",
      "orden": 130,
      "titulo": "Selección de nodos",
      "toolKey": "analisis-de-datos/dbt"
    },
    {
      "id": "modelado-analitico",
      "orden": 140,
      "titulo": "Modelado analítico",
      "toolKey": "analisis-de-datos/dbt"
    },
    {
      "id": "incrementales",
      "orden": 150,
      "titulo": "Incrementales",
      "toolKey": "analisis-de-datos/dbt"
    },
    {
      "id": "snapshots-e-historial",
      "orden": 160,
      "titulo": "Snapshots e historial",
      "toolKey": "analisis-de-datos/dbt"
    },
    {
      "id": "documentacion-y-linaje",
      "orden": 170,
      "titulo": "Documentación y linaje",
      "toolKey": "analisis-de-datos/dbt"
    },
    {
      "id": "artefactos-y-depuracion",
      "orden": 180,
      "titulo": "Artefactos y depuración",
      "toolKey": "analisis-de-datos/dbt"
    },
    {
      "id": "paquetes-y-reutilizacion",
      "orden": 190,
      "titulo": "Paquetes y reutilización",
      "toolKey": "analisis-de-datos/dbt"
    },
    {
      "id": "semantic-layer-y-metricflow",
      "orden": 200,
      "titulo": "Semantic Layer y MetricFlow",
      "toolKey": "analisis-de-datos/dbt"
    },
    {
      "id": "estado-y-ejecucion-selectiva",
      "orden": 210,
      "titulo": "Estado y ejecución selectiva",
      "toolKey": "analisis-de-datos/dbt"
    },
    {
      "id": "produccion-y-ci-cd",
      "orden": 220,
      "titulo": "Producción y CI/CD",
      "toolKey": "analisis-de-datos/dbt"
    },
    {
      "id": "rendimiento-y-costos",
      "orden": 230,
      "titulo": "Rendimiento y costos",
      "toolKey": "analisis-de-datos/dbt"
    },
    {
      "id": "gobernanza-y-mesh",
      "orden": 240,
      "titulo": "Gobernanza y Mesh",
      "toolKey": "analisis-de-datos/dbt"
    },
    {
      "id": "extensibilidad-e-integraciones",
      "orden": 250,
      "titulo": "Extensibilidad e integraciones",
      "toolKey": "analisis-de-datos/dbt"
    },
    {
      "id": "libro-hojas-y-celdas",
      "orden": 10,
      "titulo": "Libro, hojas y celdas",
      "toolKey": "analisis-de-datos/excel"
    },
    {
      "id": "edicion-y-pegado",
      "orden": 20,
      "titulo": "Edición y pegado",
      "toolKey": "analisis-de-datos/excel"
    },
    {
      "id": "formulas-y-operadores",
      "orden": 30,
      "titulo": "Fórmulas y operadores",
      "toolKey": "analisis-de-datos/excel"
    },
    {
      "id": "referencias",
      "orden": 40,
      "titulo": "Referencias",
      "toolKey": "analisis-de-datos/excel"
    },
    {
      "id": "tablas-de-excel",
      "orden": 50,
      "titulo": "Tablas de Excel",
      "toolKey": "analisis-de-datos/excel"
    },
    {
      "id": "agregaciones",
      "orden": 60,
      "titulo": "Agregaciones",
      "toolKey": "analisis-de-datos/excel"
    },
    {
      "id": "funciones-logicas",
      "orden": 70,
      "titulo": "Funciones lógicas",
      "toolKey": "analisis-de-datos/excel"
    },
    {
      "id": "nulos-tipos-y-errores",
      "orden": 80,
      "titulo": "Nulos, tipos y errores",
      "toolKey": "analisis-de-datos/excel"
    },
    {
      "id": "agregaciones-condicionales",
      "orden": 90,
      "titulo": "Agregaciones condicionales",
      "toolKey": "analisis-de-datos/excel"
    },
    {
      "id": "funciones-de-texto",
      "orden": 100,
      "titulo": "Funciones de texto",
      "toolKey": "analisis-de-datos/excel"
    },
    {
      "id": "funciones-numericas",
      "orden": 110,
      "titulo": "Funciones numéricas",
      "toolKey": "analisis-de-datos/excel"
    },
    {
      "id": "fechas-y-horas",
      "orden": 120,
      "titulo": "Fechas y horas",
      "toolKey": "analisis-de-datos/excel"
    },
    {
      "id": "busquedas-clasicas",
      "orden": 130,
      "titulo": "Búsquedas clásicas",
      "toolKey": "analisis-de-datos/excel"
    },
    {
      "id": "xlookup-y-xmatch",
      "orden": 140,
      "titulo": "XLOOKUP y XMATCH",
      "toolKey": "analisis-de-datos/excel"
    },
    {
      "id": "matrices-dinamicas",
      "orden": 150,
      "titulo": "Matrices dinámicas",
      "toolKey": "analisis-de-datos/excel"
    },
    {
      "id": "formulas-reutilizables-y-matrices",
      "orden": 160,
      "titulo": "Fórmulas reutilizables y matrices",
      "toolKey": "analisis-de-datos/excel"
    },
    {
      "id": "ordenar-y-filtrar",
      "orden": 170,
      "titulo": "Ordenar y filtrar",
      "toolKey": "analisis-de-datos/excel"
    },
    {
      "id": "limpieza-y-transformacion-de-datos",
      "orden": 180,
      "titulo": "Limpieza y transformación de datos",
      "toolKey": "analisis-de-datos/excel"
    },
    {
      "id": "validacion-de-datos",
      "orden": 190,
      "titulo": "Validación de datos",
      "toolKey": "analisis-de-datos/excel"
    },
    {
      "id": "formato-condicional",
      "orden": 200,
      "titulo": "Formato condicional",
      "toolKey": "analisis-de-datos/excel"
    },
    {
      "id": "tablas-dinamicas",
      "orden": 210,
      "titulo": "Tablas dinámicas",
      "toolKey": "analisis-de-datos/excel"
    },
    {
      "id": "graficos",
      "orden": 220,
      "titulo": "Gráficos",
      "toolKey": "analisis-de-datos/excel"
    },
    {
      "id": "metricas-de-negocio",
      "orden": 230,
      "titulo": "Métricas de negocio",
      "toolKey": "analisis-de-datos/excel"
    },
    {
      "id": "estadistica-descriptiva",
      "orden": 240,
      "titulo": "Estadística descriptiva",
      "toolKey": "analisis-de-datos/excel"
    },
    {
      "id": "pronosticos-y-analisis-estadistico",
      "orden": 250,
      "titulo": "Pronósticos y análisis estadístico",
      "toolKey": "analisis-de-datos/excel"
    },
    {
      "id": "importacion-y-conexiones",
      "orden": 260,
      "titulo": "Importación y conexiones",
      "toolKey": "analisis-de-datos/excel"
    },
    {
      "id": "power-query",
      "orden": 270,
      "titulo": "Power Query",
      "toolKey": "analisis-de-datos/excel"
    },
    {
      "id": "modelo-de-datos-y-power-pivot",
      "orden": 280,
      "titulo": "Modelo de datos y Power Pivot",
      "toolKey": "analisis-de-datos/excel"
    },
    {
      "id": "dax-en-excel",
      "orden": 290,
      "titulo": "DAX en Excel",
      "toolKey": "analisis-de-datos/excel"
    },
    {
      "id": "dashboards-y-reportes",
      "orden": 300,
      "titulo": "Dashboards y reportes",
      "toolKey": "analisis-de-datos/excel"
    },
    {
      "id": "analisis-de-escenarios",
      "orden": 310,
      "titulo": "Análisis de escenarios",
      "toolKey": "analisis-de-datos/excel"
    },
    {
      "id": "funciones-financieras-y-presupuestos",
      "orden": 320,
      "titulo": "Funciones financieras y presupuestos",
      "toolKey": "analisis-de-datos/excel"
    },
    {
      "id": "control-de-calidad-y-conciliacion",
      "orden": 330,
      "titulo": "Control de calidad y conciliación",
      "toolKey": "analisis-de-datos/excel"
    },
    {
      "id": "auditoria-y-rendimiento",
      "orden": 340,
      "titulo": "Auditoría y rendimiento",
      "toolKey": "analisis-de-datos/excel"
    },
    {
      "id": "archivos-colaboracion-y-proteccion",
      "orden": 350,
      "titulo": "Archivos, colaboración y protección",
      "toolKey": "analisis-de-datos/excel"
    },
    {
      "id": "macros-y-vba",
      "orden": 360,
      "titulo": "Macros y VBA",
      "toolKey": "analisis-de-datos/excel"
    },
    {
      "id": "office-scripts-y-automatizacion-de-flujos",
      "orden": 370,
      "titulo": "Office Scripts y automatización de flujos",
      "toolKey": "analisis-de-datos/excel"
    },
    {
      "id": "celdas-y-rangos",
      "orden": 10,
      "titulo": "Celdas y rangos",
      "toolKey": "analisis-de-datos/google-sheets"
    },
    {
      "id": "referencias",
      "orden": 20,
      "titulo": "Referencias",
      "toolKey": "analisis-de-datos/google-sheets"
    },
    {
      "id": "tipos-y-formatos",
      "orden": 30,
      "titulo": "Tipos y formatos",
      "toolKey": "analisis-de-datos/google-sheets"
    },
    {
      "id": "operadores-y-formulas",
      "orden": 40,
      "titulo": "Operadores y fórmulas",
      "toolKey": "analisis-de-datos/google-sheets"
    },
    {
      "id": "agregacion",
      "orden": 50,
      "titulo": "Agregación",
      "toolKey": "analisis-de-datos/google-sheets"
    },
    {
      "id": "agregaciones-con-condiciones",
      "orden": 60,
      "titulo": "Agregaciones con condiciones",
      "toolKey": "analisis-de-datos/google-sheets"
    },
    {
      "id": "funciones-logicas",
      "orden": 70,
      "titulo": "Funciones lógicas",
      "toolKey": "analisis-de-datos/google-sheets"
    },
    {
      "id": "vacios-errores-y-diagnostico",
      "orden": 80,
      "titulo": "Vacíos, errores y diagnóstico",
      "toolKey": "analisis-de-datos/google-sheets"
    },
    {
      "id": "busqueda-y-referencia",
      "orden": 90,
      "titulo": "Búsqueda y referencia",
      "toolKey": "analisis-de-datos/google-sheets"
    },
    {
      "id": "texto",
      "orden": 100,
      "titulo": "Texto",
      "toolKey": "analisis-de-datos/google-sheets"
    },
    {
      "id": "conversiones",
      "orden": 110,
      "titulo": "Conversiones",
      "toolKey": "analisis-de-datos/google-sheets"
    },
    {
      "id": "expresiones-regulares",
      "orden": 120,
      "titulo": "Expresiones regulares",
      "toolKey": "analisis-de-datos/google-sheets"
    },
    {
      "id": "funciones-numericas",
      "orden": 130,
      "titulo": "Funciones numéricas",
      "toolKey": "analisis-de-datos/google-sheets"
    },
    {
      "id": "fechas-y-horas",
      "orden": 140,
      "titulo": "Fechas y horas",
      "toolKey": "analisis-de-datos/google-sheets"
    },
    {
      "id": "ordenar-y-filtrar",
      "orden": 150,
      "titulo": "Ordenar y filtrar",
      "toolKey": "analisis-de-datos/google-sheets"
    },
    {
      "id": "arrays-y-expansion",
      "orden": 160,
      "titulo": "Arrays y expansión",
      "toolKey": "analisis-de-datos/google-sheets"
    },
    {
      "id": "filter-sort-unique",
      "orden": 170,
      "titulo": "FILTER SORT UNIQUE",
      "toolKey": "analisis-de-datos/google-sheets"
    },
    {
      "id": "manipulacion-de-matrices",
      "orden": 180,
      "titulo": "Manipulación de matrices",
      "toolKey": "analisis-de-datos/google-sheets"
    },
    {
      "id": "let-y-lambda",
      "orden": 190,
      "titulo": "LET y LAMBDA",
      "toolKey": "analisis-de-datos/google-sheets"
    },
    {
      "id": "query",
      "orden": 200,
      "titulo": "QUERY",
      "toolKey": "analisis-de-datos/google-sheets"
    },
    {
      "id": "funciones-de-base-de-datos",
      "orden": 210,
      "titulo": "Funciones de base de datos",
      "toolKey": "analisis-de-datos/google-sheets"
    },
    {
      "id": "estadistica-descriptiva",
      "orden": 220,
      "titulo": "Estadística descriptiva",
      "toolKey": "analisis-de-datos/google-sheets"
    },
    {
      "id": "estadistica-y-pronostico",
      "orden": 230,
      "titulo": "Estadística y pronóstico",
      "toolKey": "analisis-de-datos/google-sheets"
    },
    {
      "id": "matrices-matematicas",
      "orden": 240,
      "titulo": "Matrices matemáticas",
      "toolKey": "analisis-de-datos/google-sheets"
    },
    {
      "id": "calidad-y-limpieza-de-datos",
      "orden": 250,
      "titulo": "Calidad y limpieza de datos",
      "toolKey": "analisis-de-datos/google-sheets"
    },
    {
      "id": "tablas-estructuradas",
      "orden": 260,
      "titulo": "Tablas estructuradas",
      "toolKey": "analisis-de-datos/google-sheets"
    },
    {
      "id": "tablas-dinamicas",
      "orden": 270,
      "titulo": "Tablas dinámicas",
      "toolKey": "analisis-de-datos/google-sheets"
    },
    {
      "id": "visualizacion",
      "orden": 280,
      "titulo": "Visualización",
      "toolKey": "analisis-de-datos/google-sheets"
    },
    {
      "id": "validacion-y-control",
      "orden": 290,
      "titulo": "Validación y control",
      "toolKey": "analisis-de-datos/google-sheets"
    },
    {
      "id": "colaboracion-y-auditoria",
      "orden": 300,
      "titulo": "Colaboración y auditoría",
      "toolKey": "analisis-de-datos/google-sheets"
    },
    {
      "id": "metricas-de-negocio",
      "orden": 310,
      "titulo": "Métricas de negocio",
      "toolKey": "analisis-de-datos/google-sheets"
    },
    {
      "id": "finanzas",
      "orden": 320,
      "titulo": "Finanzas",
      "toolKey": "analisis-de-datos/google-sheets"
    },
    {
      "id": "importacion-y-fuentes-externas",
      "orden": 330,
      "titulo": "Importación y fuentes externas",
      "toolKey": "analisis-de-datos/google-sheets"
    },
    {
      "id": "rendimiento-y-calculo",
      "orden": 340,
      "titulo": "Rendimiento y cálculo",
      "toolKey": "analisis-de-datos/google-sheets"
    },
    {
      "id": "macros-y-apps-script",
      "orden": 350,
      "titulo": "Macros y Apps Script",
      "toolKey": "analisis-de-datos/google-sheets"
    },
    {
      "id": "google-sheets-api-y-python",
      "orden": 360,
      "titulo": "Google Sheets API y Python",
      "toolKey": "analisis-de-datos/google-sheets"
    },
    {
      "id": "gemini-en-sheets",
      "orden": 370,
      "titulo": "Gemini en Sheets",
      "toolKey": "analisis-de-datos/google-sheets"
    },
    {
      "id": "fundamentos-http",
      "orden": 10,
      "titulo": "Fundamentos HTTP",
      "toolKey": "analisis-de-datos/httpx"
    },
    {
      "id": "metodos-http",
      "orden": 20,
      "titulo": "Métodos HTTP",
      "toolKey": "analisis-de-datos/httpx"
    },
    {
      "id": "url-y-parametros",
      "orden": 30,
      "titulo": "URL y parámetros",
      "toolKey": "analisis-de-datos/httpx"
    },
    {
      "id": "encabezados-http",
      "orden": 40,
      "titulo": "Encabezados HTTP",
      "toolKey": "analisis-de-datos/httpx"
    },
    {
      "id": "cuerpo-de-la-peticion",
      "orden": 50,
      "titulo": "Cuerpo de la petición",
      "toolKey": "analisis-de-datos/httpx"
    },
    {
      "id": "response-y-contenido",
      "orden": 60,
      "titulo": "Response y contenido",
      "toolKey": "analisis-de-datos/httpx"
    },
    {
      "id": "estados-http-y-validacion",
      "orden": 70,
      "titulo": "Estados HTTP y validación",
      "toolKey": "analisis-de-datos/httpx"
    },
    {
      "id": "client-y-sesiones",
      "orden": 80,
      "titulo": "Client y sesiones",
      "toolKey": "analisis-de-datos/httpx"
    },
    {
      "id": "cookies-y-sesiones-http",
      "orden": 90,
      "titulo": "Cookies y sesiones HTTP",
      "toolKey": "analisis-de-datos/httpx"
    },
    {
      "id": "redirecciones",
      "orden": 100,
      "titulo": "Redirecciones",
      "toolKey": "analisis-de-datos/httpx"
    },
    {
      "id": "timeouts",
      "orden": 110,
      "titulo": "Timeouts",
      "toolKey": "analisis-de-datos/httpx"
    },
    {
      "id": "excepciones",
      "orden": 120,
      "titulo": "Excepciones",
      "toolKey": "analisis-de-datos/httpx"
    },
    {
      "id": "autenticacion",
      "orden": 130,
      "titulo": "Autenticación",
      "toolKey": "analisis-de-datos/httpx"
    },
    {
      "id": "https-y-configuracion-del-entorno",
      "orden": 140,
      "titulo": "HTTPS y configuración del entorno",
      "toolKey": "analisis-de-datos/httpx"
    },
    {
      "id": "proxies-y-protocolos",
      "orden": 150,
      "titulo": "Proxies y protocolos",
      "toolKey": "analisis-de-datos/httpx"
    },
    {
      "id": "streaming-y-archivos",
      "orden": 160,
      "titulo": "Streaming y archivos",
      "toolKey": "analisis-de-datos/httpx"
    },
    {
      "id": "programacion-asincrona",
      "orden": 170,
      "titulo": "Programación asíncrona",
      "toolKey": "analisis-de-datos/httpx"
    },
    {
      "id": "streaming-asincrono",
      "orden": 180,
      "titulo": "Streaming asíncrono",
      "toolKey": "analisis-de-datos/httpx"
    },
    {
      "id": "paginacion",
      "orden": 190,
      "titulo": "Paginación",
      "toolKey": "analisis-de-datos/httpx"
    },
    {
      "id": "limites-y-reintentos",
      "orden": 200,
      "titulo": "Límites y reintentos",
      "toolKey": "analisis-de-datos/httpx"
    },
    {
      "id": "datos-de-api-y-validacion",
      "orden": 210,
      "titulo": "Datos de API y validación",
      "toolKey": "analisis-de-datos/httpx"
    },
    {
      "id": "extraccion-y-etl",
      "orden": 220,
      "titulo": "Extracción y ETL",
      "toolKey": "analisis-de-datos/httpx"
    },
    {
      "id": "request-y-response-explicitos",
      "orden": 230,
      "titulo": "Request y Response explícitos",
      "toolKey": "analisis-de-datos/httpx"
    },
    {
      "id": "event-hooks-y-diagnostico",
      "orden": 240,
      "titulo": "Event hooks y diagnóstico",
      "toolKey": "analisis-de-datos/httpx"
    },
    {
      "id": "transportes",
      "orden": 250,
      "titulo": "Transportes",
      "toolKey": "analisis-de-datos/httpx"
    },
    {
      "id": "extensiones-de-bajo-nivel",
      "orden": 260,
      "titulo": "Extensiones de bajo nivel",
      "toolKey": "analisis-de-datos/httpx"
    },
    {
      "id": "pruebas-de-integraciones-http",
      "orden": 270,
      "titulo": "Pruebas de integraciones HTTP",
      "toolKey": "analisis-de-datos/httpx"
    },
    {
      "id": "compatibilidad-con-requests",
      "orden": 280,
      "titulo": "Compatibilidad con Requests",
      "toolKey": "analisis-de-datos/httpx"
    },
    {
      "id": "formato-json",
      "orden": 10,
      "titulo": "Formato JSON",
      "toolKey": "analisis-de-datos/json"
    },
    {
      "id": "deserializacion",
      "orden": 20,
      "titulo": "Deserialización",
      "toolKey": "analisis-de-datos/json"
    },
    {
      "id": "serializacion",
      "orden": 30,
      "titulo": "Serialización",
      "toolKey": "analisis-de-datos/json"
    },
    {
      "id": "archivos-y-codificacion",
      "orden": 40,
      "titulo": "Archivos y codificación",
      "toolKey": "analisis-de-datos/json"
    },
    {
      "id": "formato-de-salida",
      "orden": 50,
      "titulo": "Formato de salida",
      "toolKey": "analisis-de-datos/json"
    },
    {
      "id": "navegacion",
      "orden": 60,
      "titulo": "Navegación y transformación",
      "toolKey": "analisis-de-datos/json"
    },
    {
      "id": "errores-y-validacion",
      "orden": 70,
      "titulo": "Errores y validación",
      "toolKey": "analisis-de-datos/json"
    },
    {
      "id": "tipos-especiales",
      "orden": 80,
      "titulo": "Tipos especiales y compatibilidad",
      "toolKey": "analisis-de-datos/json"
    },
    {
      "id": "decodificacion-personalizada",
      "orden": 90,
      "titulo": "Decodificación personalizada",
      "toolKey": "analisis-de-datos/json"
    },
    {
      "id": "encoder-y-decoder",
      "orden": 100,
      "titulo": "JSONEncoder y JSONDecoder",
      "toolKey": "analisis-de-datos/json"
    },
    {
      "id": "jsonl-y-documentos-grandes",
      "orden": 110,
      "titulo": "JSON Lines y documentos grandes",
      "toolKey": "analisis-de-datos/json"
    },
    {
      "id": "seguridad-y-terminal",
      "orden": 120,
      "titulo": "Seguridad y validación en terminal",
      "toolKey": "analisis-de-datos/json"
    },
    {
      "id": "apis-http",
      "orden": 130,
      "titulo": "APIs HTTP",
      "toolKey": "analisis-de-datos/json"
    },
    {
      "id": "pandas-y-json",
      "orden": 140,
      "titulo": "Pandas y JSON",
      "toolKey": "analisis-de-datos/json"
    },
    {
      "id": "conversion-de-formatos",
      "orden": 150,
      "titulo": "Conversión entre formatos",
      "toolKey": "analisis-de-datos/json"
    },
    {
      "id": "fundamentos",
      "orden": 10,
      "titulo": "Fundamentos de Matplotlib",
      "toolKey": "analisis-de-datos/matplotlib"
    },
    {
      "id": "lineas",
      "orden": 20,
      "titulo": "Gráficas de líneas",
      "toolKey": "analisis-de-datos/matplotlib"
    },
    {
      "id": "barras",
      "orden": 30,
      "titulo": "Gráficas de barras",
      "toolKey": "analisis-de-datos/matplotlib"
    },
    {
      "id": "distribuciones",
      "orden": 40,
      "titulo": "Histogramas y distribuciones",
      "toolKey": "analisis-de-datos/matplotlib"
    },
    {
      "id": "dispersion",
      "orden": 50,
      "titulo": "Dispersión y relaciones",
      "toolKey": "analisis-de-datos/matplotlib"
    },
    {
      "id": "areas-composicion",
      "orden": 60,
      "titulo": "Composición, áreas e incertidumbre",
      "toolKey": "analisis-de-datos/matplotlib"
    },
    {
      "id": "mapas-de-calor",
      "orden": 70,
      "titulo": "Mapas de calor e imágenes",
      "toolKey": "analisis-de-datos/matplotlib"
    },
    {
      "id": "titulos-etiquetas-leyendas",
      "orden": 80,
      "titulo": "Títulos, etiquetas y leyendas",
      "toolKey": "analisis-de-datos/matplotlib"
    },
    {
      "id": "estilo-visual",
      "orden": 90,
      "titulo": "Estilo visual",
      "toolKey": "analisis-de-datos/matplotlib"
    },
    {
      "id": "ejes-escalas",
      "orden": 100,
      "titulo": "Ejes, límites y escalas",
      "toolKey": "analisis-de-datos/matplotlib"
    },
    {
      "id": "marcas-formato",
      "orden": 110,
      "titulo": "Marcas, etiquetas y formato numérico",
      "toolKey": "analisis-de-datos/matplotlib"
    },
    {
      "id": "colores-normalizacion",
      "orden": 120,
      "titulo": "Colores y normalización",
      "toolKey": "analisis-de-datos/matplotlib"
    },
    {
      "id": "composicion-figuras",
      "orden": 130,
      "titulo": "Composición de figuras",
      "toolKey": "analisis-de-datos/matplotlib"
    },
    {
      "id": "ejes-secundarios",
      "orden": 140,
      "titulo": "Ejes secundarios",
      "toolKey": "analisis-de-datos/matplotlib"
    },
    {
      "id": "anotaciones",
      "orden": 150,
      "titulo": "Anotaciones y referencias",
      "toolKey": "analisis-de-datos/matplotlib"
    },
    {
      "id": "fechas-series-temporales",
      "orden": 160,
      "titulo": "Fechas y series temporales",
      "toolKey": "analisis-de-datos/matplotlib"
    },
    {
      "id": "numpy-pandas",
      "orden": 170,
      "titulo": "Integración con NumPy y pandas",
      "toolKey": "analisis-de-datos/matplotlib"
    },
    {
      "id": "exportacion",
      "orden": 180,
      "titulo": "Exportación",
      "toolKey": "analisis-de-datos/matplotlib"
    },
    {
      "id": "gestion-figuras",
      "orden": 190,
      "titulo": "Gestión y modificación de figuras",
      "toolKey": "analisis-de-datos/matplotlib"
    },
    {
      "id": "configuracion",
      "orden": 200,
      "titulo": "Estilos y configuración reutilizable",
      "toolKey": "analisis-de-datos/matplotlib"
    },
    {
      "id": "transformaciones-formas",
      "orden": 210,
      "titulo": "Transformaciones y formas",
      "toolKey": "analisis-de-datos/matplotlib"
    },
    {
      "id": "imagenes-campos",
      "orden": 220,
      "titulo": "Imágenes y campos",
      "toolKey": "analisis-de-datos/matplotlib"
    },
    {
      "id": "proyecciones",
      "orden": 230,
      "titulo": "Proyecciones 3D y polares",
      "toolKey": "analisis-de-datos/matplotlib"
    },
    {
      "id": "interactividad",
      "orden": 240,
      "titulo": "Interactividad, animación y backends",
      "toolKey": "analisis-de-datos/matplotlib"
    },
    {
      "id": "criterios-visualizacion",
      "orden": 250,
      "titulo": "Criterios de visualización analítica",
      "toolKey": "analisis-de-datos/matplotlib"
    },
    {
      "id": "instalacion-y-db-api",
      "orden": 10,
      "titulo": "Instalación y DB-API",
      "toolKey": "analisis-de-datos/mysql-connector-python"
    },
    {
      "id": "conexion",
      "orden": 20,
      "titulo": "Conexión",
      "toolKey": "analisis-de-datos/mysql-connector-python"
    },
    {
      "id": "cursores",
      "orden": 30,
      "titulo": "Cursores",
      "toolKey": "analisis-de-datos/mysql-connector-python"
    },
    {
      "id": "execute-y-consultas-sql",
      "orden": 40,
      "titulo": "execute y consultas SQL",
      "toolKey": "analisis-de-datos/mysql-connector-python"
    },
    {
      "id": "parametros-y-sql-dinamico",
      "orden": 50,
      "titulo": "Parámetros y SQL dinámico",
      "toolKey": "analisis-de-datos/mysql-connector-python"
    },
    {
      "id": "lectura-de-resultados",
      "orden": 60,
      "titulo": "Lectura de resultados",
      "toolKey": "analisis-de-datos/mysql-connector-python"
    },
    {
      "id": "metadatos-del-cursor",
      "orden": 70,
      "titulo": "Metadatos del cursor",
      "toolKey": "analisis-de-datos/mysql-connector-python"
    },
    {
      "id": "escritura-de-datos",
      "orden": 80,
      "titulo": "Escritura de datos",
      "toolKey": "analisis-de-datos/mysql-connector-python"
    },
    {
      "id": "transacciones",
      "orden": 90,
      "titulo": "Transacciones",
      "toolKey": "analisis-de-datos/mysql-connector-python"
    },
    {
      "id": "tipos-de-datos-y-conversiones",
      "orden": 100,
      "titulo": "Tipos de datos y conversiones",
      "toolKey": "analisis-de-datos/mysql-connector-python"
    },
    {
      "id": "errores-y-excepciones",
      "orden": 110,
      "titulo": "Errores y excepciones",
      "toolKey": "analisis-de-datos/mysql-connector-python"
    },
    {
      "id": "estado-y-recuperacion-de-conexion",
      "orden": 120,
      "titulo": "Estado y recuperación de conexión",
      "toolKey": "analisis-de-datos/mysql-connector-python"
    },
    {
      "id": "sesion-y-configuracion",
      "orden": 130,
      "titulo": "Sesión y configuración",
      "toolKey": "analisis-de-datos/mysql-connector-python"
    },
    {
      "id": "seguridad-y-transporte",
      "orden": 140,
      "titulo": "Seguridad y transporte",
      "toolKey": "analisis-de-datos/mysql-connector-python"
    },
    {
      "id": "multiples-instrucciones-y-resultados",
      "orden": 150,
      "titulo": "Múltiples instrucciones y resultados",
      "toolKey": "analisis-de-datos/mysql-connector-python"
    },
    {
      "id": "procedimientos-almacenados",
      "orden": 160,
      "titulo": "Procedimientos almacenados",
      "toolKey": "analisis-de-datos/mysql-connector-python"
    },
    {
      "id": "connection-pooling",
      "orden": 170,
      "titulo": "Connection pooling",
      "toolKey": "analisis-de-datos/mysql-connector-python"
    },
    {
      "id": "concurrencia-y-asyncio",
      "orden": 180,
      "titulo": "Concurrencia y asyncio",
      "toolKey": "analisis-de-datos/mysql-connector-python"
    },
    {
      "id": "rendimiento-y-procesamiento-por-lotes",
      "orden": 190,
      "titulo": "Rendimiento y procesamiento por lotes",
      "toolKey": "analisis-de-datos/mysql-connector-python"
    },
    {
      "id": "pandas-numpy-y-archivos",
      "orden": 200,
      "titulo": "Pandas, NumPy y archivos",
      "toolKey": "analisis-de-datos/mysql-connector-python"
    },
    {
      "id": "etl-y-calidad-de-datos",
      "orden": 210,
      "titulo": "ETL y calidad de datos",
      "toolKey": "analisis-de-datos/mysql-connector-python"
    },
    {
      "id": "organizacion-y-pruebas",
      "orden": 220,
      "titulo": "Organización y pruebas",
      "toolKey": "analisis-de-datos/mysql-connector-python"
    },
    {
      "id": "api-especializada-e-interoperabilidad",
      "orden": 230,
      "titulo": "API especializada e interoperabilidad",
      "toolKey": "analisis-de-datos/mysql-connector-python"
    },
    {
      "id": "ndarray-y-fundamentos",
      "orden": 10,
      "titulo": "ndarray y fundamentos",
      "toolKey": "analisis-de-datos/numpy"
    },
    {
      "id": "creacion-de-arrays",
      "orden": 20,
      "titulo": "Creación de arrays",
      "toolKey": "analisis-de-datos/numpy"
    },
    {
      "id": "tipos-de-datos",
      "orden": 30,
      "titulo": "Tipos de datos",
      "toolKey": "analisis-de-datos/numpy"
    },
    {
      "id": "indexacion-y-slicing",
      "orden": 40,
      "titulo": "Indexación y slicing",
      "toolKey": "analisis-de-datos/numpy"
    },
    {
      "id": "comparaciones-y-mascaras",
      "orden": 50,
      "titulo": "Comparaciones y máscaras",
      "toolKey": "analisis-de-datos/numpy"
    },
    {
      "id": "operaciones-vectorizadas",
      "orden": 60,
      "titulo": "Operaciones vectorizadas",
      "toolKey": "analisis-de-datos/numpy"
    },
    {
      "id": "broadcasting",
      "orden": 70,
      "titulo": "Broadcasting",
      "toolKey": "analisis-de-datos/numpy"
    },
    {
      "id": "dimensiones-y-ejes",
      "orden": 80,
      "titulo": "Dimensiones y ejes",
      "toolKey": "analisis-de-datos/numpy"
    },
    {
      "id": "copias-vistas-y-memoria",
      "orden": 90,
      "titulo": "Copias, vistas y memoria",
      "toolKey": "analisis-de-datos/numpy"
    },
    {
      "id": "agregaciones",
      "orden": 100,
      "titulo": "Agregaciones",
      "toolKey": "analisis-de-datos/numpy"
    },
    {
      "id": "estadistica-descriptiva",
      "orden": 110,
      "titulo": "Estadística descriptiva",
      "toolKey": "analisis-de-datos/numpy"
    },
    {
      "id": "nulos-infinitos-y-datos-invalidos",
      "orden": 120,
      "titulo": "Nulos, infinitos y datos inválidos",
      "toolKey": "analisis-de-datos/numpy"
    },
    {
      "id": "condiciones-y-modificacion-de-elementos",
      "orden": 130,
      "titulo": "Condiciones y modificación de elementos",
      "toolKey": "analisis-de-datos/numpy"
    },
    {
      "id": "valores-unicos-y-conjuntos",
      "orden": 140,
      "titulo": "Valores únicos y conjuntos",
      "toolKey": "analisis-de-datos/numpy"
    },
    {
      "id": "ordenamiento-busqueda-y-seleccion",
      "orden": 150,
      "titulo": "Ordenamiento, búsqueda y selección",
      "toolKey": "analisis-de-datos/numpy"
    },
    {
      "id": "combinar-y-dividir-arrays",
      "orden": 160,
      "titulo": "Combinar y dividir arrays",
      "toolKey": "analisis-de-datos/numpy"
    },
    {
      "id": "ufuncs-y-operaciones-avanzadas",
      "orden": 170,
      "titulo": "Ufuncs y operaciones avanzadas",
      "toolKey": "analisis-de-datos/numpy"
    },
    {
      "id": "series-acumulados-y-ventanas",
      "orden": 180,
      "titulo": "Series, acumulados y ventanas",
      "toolKey": "analisis-de-datos/numpy"
    },
    {
      "id": "limpieza-escalado-y-metricas",
      "orden": 190,
      "titulo": "Limpieza, escalado y métricas",
      "toolKey": "analisis-de-datos/numpy"
    },
    {
      "id": "fechas-y-duraciones",
      "orden": 200,
      "titulo": "Fechas y duraciones",
      "toolKey": "analisis-de-datos/numpy"
    },
    {
      "id": "texto-vectorizado",
      "orden": 210,
      "titulo": "Texto vectorizado",
      "toolKey": "analisis-de-datos/numpy"
    },
    {
      "id": "aleatoriedad-y-muestreo",
      "orden": 220,
      "titulo": "Aleatoriedad y muestreo",
      "toolKey": "analisis-de-datos/numpy"
    },
    {
      "id": "precision-y-errores-numericos",
      "orden": 230,
      "titulo": "Precisión y errores numéricos",
      "toolKey": "analisis-de-datos/numpy"
    },
    {
      "id": "algebra-lineal",
      "orden": 240,
      "titulo": "Álgebra lineal",
      "toolKey": "analisis-de-datos/numpy"
    },
    {
      "id": "interpolacion-y-calculo-numerico",
      "orden": 250,
      "titulo": "Interpolación y cálculo numérico",
      "toolKey": "analisis-de-datos/numpy"
    },
    {
      "id": "fourier-y-analisis-de-frecuencias",
      "orden": 260,
      "titulo": "Fourier y análisis de frecuencias",
      "toolKey": "analisis-de-datos/numpy"
    },
    {
      "id": "polinomios",
      "orden": 270,
      "titulo": "Polinomios",
      "toolKey": "analisis-de-datos/numpy"
    },
    {
      "id": "arrays-estructurados-y-enmascarados",
      "orden": 280,
      "titulo": "Arrays estructurados y enmascarados",
      "toolKey": "analisis-de-datos/numpy"
    },
    {
      "id": "archivos-e-intercambio-de-datos",
      "orden": 290,
      "titulo": "Archivos e intercambio de datos",
      "toolKey": "analisis-de-datos/numpy"
    },
    {
      "id": "integracion-con-pandas",
      "orden": 300,
      "titulo": "Integración con pandas",
      "toolKey": "analisis-de-datos/numpy"
    },
    {
      "id": "rendimiento-y-validacion",
      "orden": 310,
      "titulo": "Rendimiento y validación",
      "toolKey": "analisis-de-datos/numpy"
    },
    {
      "id": "workbook",
      "orden": 10,
      "titulo": "Workbook y archivos",
      "toolKey": "analisis-de-datos/openpyxl"
    },
    {
      "id": "worksheet",
      "orden": 20,
      "titulo": "Hojas de cálculo",
      "toolKey": "analisis-de-datos/openpyxl"
    },
    {
      "id": "celdas",
      "orden": 30,
      "titulo": "Celdas y valores",
      "toolKey": "analisis-de-datos/openpyxl"
    },
    {
      "id": "rangos",
      "orden": 40,
      "titulo": "Rangos e iteración",
      "toolKey": "analisis-de-datos/openpyxl"
    },
    {
      "id": "edicion",
      "orden": 50,
      "titulo": "Escritura y edición de estructura",
      "toolKey": "analisis-de-datos/openpyxl"
    },
    {
      "id": "coordenadas",
      "orden": 60,
      "titulo": "Utilidades de coordenadas",
      "toolKey": "analisis-de-datos/openpyxl"
    },
    {
      "id": "estilos",
      "orden": 70,
      "titulo": "Formato de celdas",
      "toolKey": "analisis-de-datos/openpyxl"
    },
    {
      "id": "vista",
      "orden": 80,
      "titulo": "Dimensiones y vista",
      "toolKey": "analisis-de-datos/openpyxl"
    },
    {
      "id": "formulas",
      "orden": 90,
      "titulo": "Fórmulas de Excel",
      "toolKey": "analisis-de-datos/openpyxl"
    },
    {
      "id": "nombres-definidos",
      "orden": 100,
      "titulo": "Rangos con nombre",
      "toolKey": "analisis-de-datos/openpyxl"
    },
    {
      "id": "limpieza-y-analisis",
      "orden": 110,
      "titulo": "Limpieza y análisis con Python",
      "toolKey": "analisis-de-datos/openpyxl"
    },
    {
      "id": "fechas",
      "orden": 120,
      "titulo": "Fechas y horas",
      "toolKey": "analisis-de-datos/openpyxl"
    },
    {
      "id": "tablas",
      "orden": 130,
      "titulo": "Tablas de Excel",
      "toolKey": "analisis-de-datos/openpyxl"
    },
    {
      "id": "autofiltros",
      "orden": 140,
      "titulo": "Autofiltros y criterios de ordenación",
      "toolKey": "analisis-de-datos/openpyxl"
    },
    {
      "id": "formato-condicional",
      "orden": 150,
      "titulo": "Formato condicional",
      "toolKey": "analisis-de-datos/openpyxl"
    },
    {
      "id": "validacion",
      "orden": 160,
      "titulo": "Validación de datos",
      "toolKey": "analisis-de-datos/openpyxl"
    },
    {
      "id": "graficos",
      "orden": 170,
      "titulo": "Gráficos: datos y series",
      "toolKey": "analisis-de-datos/openpyxl"
    },
    {
      "id": "tipos-de-graficos",
      "orden": 180,
      "titulo": "Tipos de gráficos",
      "toolKey": "analisis-de-datos/openpyxl"
    },
    {
      "id": "graficos-avanzados",
      "orden": 190,
      "titulo": "Gráficos avanzados",
      "toolKey": "analisis-de-datos/openpyxl"
    },
    {
      "id": "objetos-adicionales",
      "orden": 200,
      "titulo": "Imágenes, comentarios e hipervínculos",
      "toolKey": "analisis-de-datos/openpyxl"
    },
    {
      "id": "proteccion",
      "orden": 210,
      "titulo": "Protección y seguridad",
      "toolKey": "analisis-de-datos/openpyxl"
    },
    {
      "id": "impresion",
      "orden": 220,
      "titulo": "Impresión y configuración de página",
      "toolKey": "analisis-de-datos/openpyxl"
    },
    {
      "id": "rendimiento",
      "orden": 230,
      "titulo": "Archivos grandes y memoria",
      "toolKey": "analisis-de-datos/openpyxl"
    },
    {
      "id": "errores-y-pruebas",
      "orden": 240,
      "titulo": "Rutas, errores y verificación",
      "toolKey": "analisis-de-datos/openpyxl"
    },
    {
      "id": "formatos-avanzados",
      "orden": 250,
      "titulo": "Formatos avanzados y metadatos",
      "toolKey": "analisis-de-datos/openpyxl"
    },
    {
      "id": "integraciones",
      "orden": 260,
      "titulo": "Integración con otras herramientas",
      "toolKey": "analisis-de-datos/openpyxl"
    },
    {
      "id": "automatizacion",
      "orden": 270,
      "titulo": "Automatización de reportes",
      "toolKey": "analisis-de-datos/openpyxl"
    },
    {
      "id": "series-y-dataframe",
      "orden": 10,
      "titulo": "Series y DataFrame",
      "toolKey": "analisis-de-datos/pandas"
    },
    {
      "id": "inspeccion",
      "orden": 20,
      "titulo": "Inspección",
      "toolKey": "analisis-de-datos/pandas"
    },
    {
      "id": "importar-datos",
      "orden": 30,
      "titulo": "Importar datos",
      "toolKey": "analisis-de-datos/pandas"
    },
    {
      "id": "seleccion-de-datos",
      "orden": 40,
      "titulo": "Selección de datos",
      "toolKey": "analisis-de-datos/pandas"
    },
    {
      "id": "filtros",
      "orden": 50,
      "titulo": "Filtros",
      "toolKey": "analisis-de-datos/pandas"
    },
    {
      "id": "ordenamiento-y-limites",
      "orden": 60,
      "titulo": "Ordenamiento y límites",
      "toolKey": "analisis-de-datos/pandas"
    },
    {
      "id": "indices-y-alineacion",
      "orden": 70,
      "titulo": "Índices y alineación",
      "toolKey": "analisis-de-datos/pandas"
    },
    {
      "id": "valores-nulos",
      "orden": 80,
      "titulo": "Valores nulos",
      "toolKey": "analisis-de-datos/pandas"
    },
    {
      "id": "conversion-de-tipos",
      "orden": 90,
      "titulo": "Conversión de tipos",
      "toolKey": "analisis-de-datos/pandas"
    },
    {
      "id": "texto",
      "orden": 100,
      "titulo": "Texto",
      "toolKey": "analisis-de-datos/pandas"
    },
    {
      "id": "duplicados-y-valores-unicos",
      "orden": 110,
      "titulo": "Duplicados y valores únicos",
      "toolKey": "analisis-de-datos/pandas"
    },
    {
      "id": "modificar-y-transformar-columnas",
      "orden": 120,
      "titulo": "Modificar y transformar columnas",
      "toolKey": "analisis-de-datos/pandas"
    },
    {
      "id": "condicionales",
      "orden": 130,
      "titulo": "Condicionales",
      "toolKey": "analisis-de-datos/pandas"
    },
    {
      "id": "funciones-numericas",
      "orden": 140,
      "titulo": "Funciones numéricas",
      "toolKey": "analisis-de-datos/pandas"
    },
    {
      "id": "agregaciones",
      "orden": 150,
      "titulo": "Agregaciones",
      "toolKey": "analisis-de-datos/pandas"
    },
    {
      "id": "agrupaciones",
      "orden": 160,
      "titulo": "Agrupaciones",
      "toolKey": "analisis-de-datos/pandas"
    },
    {
      "id": "merge-y-relaciones",
      "orden": 170,
      "titulo": "merge y relaciones",
      "toolKey": "analisis-de-datos/pandas"
    },
    {
      "id": "join-y-concat",
      "orden": 180,
      "titulo": "join y concat",
      "toolKey": "analisis-de-datos/pandas"
    },
    {
      "id": "reestructuracion-de-tablas",
      "orden": 190,
      "titulo": "Reestructuración de tablas",
      "toolKey": "analisis-de-datos/pandas"
    },
    {
      "id": "fechas",
      "orden": 200,
      "titulo": "Fechas",
      "toolKey": "analisis-de-datos/pandas"
    },
    {
      "id": "series-temporales",
      "orden": 210,
      "titulo": "Series temporales",
      "toolKey": "analisis-de-datos/pandas"
    },
    {
      "id": "rankings",
      "orden": 220,
      "titulo": "Rankings",
      "toolKey": "analisis-de-datos/pandas"
    },
    {
      "id": "acumulados-y-secuencias",
      "orden": 230,
      "titulo": "Acumulados y secuencias",
      "toolKey": "analisis-de-datos/pandas"
    },
    {
      "id": "comparar-observaciones",
      "orden": 240,
      "titulo": "Comparar observaciones",
      "toolKey": "analisis-de-datos/pandas"
    },
    {
      "id": "ventanas-moviles",
      "orden": 250,
      "titulo": "Ventanas móviles",
      "toolKey": "analisis-de-datos/pandas"
    },
    {
      "id": "estadistica-descriptiva",
      "orden": 260,
      "titulo": "Estadística descriptiva",
      "toolKey": "analisis-de-datos/pandas"
    },
    {
      "id": "categorias-y-discretizacion",
      "orden": 270,
      "titulo": "Categorías y discretización",
      "toolKey": "analisis-de-datos/pandas"
    },
    {
      "id": "metricas-de-negocio",
      "orden": 280,
      "titulo": "Métricas de negocio",
      "toolKey": "analisis-de-datos/pandas"
    },
    {
      "id": "visualizacion",
      "orden": 290,
      "titulo": "Visualización",
      "toolKey": "analisis-de-datos/pandas"
    },
    {
      "id": "exportar-datos",
      "orden": 300,
      "titulo": "Exportar datos",
      "toolKey": "analisis-de-datos/pandas"
    },
    {
      "id": "validacion-de-datos",
      "orden": 310,
      "titulo": "Validación de datos",
      "toolKey": "analisis-de-datos/pandas"
    },
    {
      "id": "copias-y-asignacion",
      "orden": 320,
      "titulo": "Copias y asignación",
      "toolKey": "analisis-de-datos/pandas"
    },
    {
      "id": "rendimiento",
      "orden": 330,
      "titulo": "Rendimiento",
      "toolKey": "analisis-de-datos/pandas"
    },
    {
      "id": "power-query-y-etl",
      "orden": 10,
      "titulo": "Power Query y ETL",
      "toolKey": "analisis-de-datos/power-query"
    },
    {
      "id": "obtener-datos-y-conectores",
      "orden": 20,
      "titulo": "Obtener datos y conectores",
      "toolKey": "analisis-de-datos/power-query"
    },
    {
      "id": "encabezados-y-esquema-inicial",
      "orden": 30,
      "titulo": "Encabezados y esquema inicial",
      "toolKey": "analisis-de-datos/power-query"
    },
    {
      "id": "lenguaje-m",
      "orden": 40,
      "titulo": "Lenguaje M",
      "toolKey": "analisis-de-datos/power-query"
    },
    {
      "id": "valores-estructurados-de-m",
      "orden": 50,
      "titulo": "Valores estructurados de M",
      "toolKey": "analisis-de-datos/power-query"
    },
    {
      "id": "tipos-de-datos",
      "orden": 60,
      "titulo": "Tipos de datos",
      "toolKey": "analisis-de-datos/power-query"
    },
    {
      "id": "columnas",
      "orden": 70,
      "titulo": "Columnas",
      "toolKey": "analisis-de-datos/power-query"
    },
    {
      "id": "filtrar-filas",
      "orden": 80,
      "titulo": "Filtrar filas",
      "toolKey": "analisis-de-datos/power-query"
    },
    {
      "id": "conservar-y-quitar-filas",
      "orden": 90,
      "titulo": "Conservar y quitar filas",
      "toolKey": "analisis-de-datos/power-query"
    },
    {
      "id": "ordenamiento-e-indices-de-fila",
      "orden": 100,
      "titulo": "Ordenamiento e índices de fila",
      "toolKey": "analisis-de-datos/power-query"
    },
    {
      "id": "texto",
      "orden": 110,
      "titulo": "Texto",
      "toolKey": "analisis-de-datos/power-query"
    },
    {
      "id": "dividir-y-combinar-columnas",
      "orden": 120,
      "titulo": "Dividir y combinar columnas",
      "toolKey": "analisis-de-datos/power-query"
    },
    {
      "id": "null-vacios-y-relleno",
      "orden": 130,
      "titulo": "NULL, vacíos y relleno",
      "toolKey": "analisis-de-datos/power-query"
    },
    {
      "id": "errores",
      "orden": 140,
      "titulo": "Errores",
      "toolKey": "analisis-de-datos/power-query"
    },
    {
      "id": "duplicados-y-unicidad",
      "orden": 150,
      "titulo": "Duplicados y unicidad",
      "toolKey": "analisis-de-datos/power-query"
    },
    {
      "id": "columnas-personalizadas-y-condicionales",
      "orden": 160,
      "titulo": "Columnas personalizadas y condicionales",
      "toolKey": "analisis-de-datos/power-query"
    },
    {
      "id": "calculos-numericos",
      "orden": 170,
      "titulo": "Cálculos numéricos",
      "toolKey": "analisis-de-datos/power-query"
    },
    {
      "id": "fechas-y-tiempos",
      "orden": 180,
      "titulo": "Fechas y tiempos",
      "toolKey": "analisis-de-datos/power-query"
    },
    {
      "id": "agregaciones-y-listas",
      "orden": 190,
      "titulo": "Agregaciones y listas",
      "toolKey": "analisis-de-datos/power-query"
    },
    {
      "id": "agrupar-filas-group-by",
      "orden": 200,
      "titulo": "Agrupar filas (Group By)",
      "toolKey": "analisis-de-datos/power-query"
    },
    {
      "id": "merge-queries",
      "orden": 210,
      "titulo": "Merge Queries",
      "toolKey": "analisis-de-datos/power-query"
    },
    {
      "id": "append-queries",
      "orden": 220,
      "titulo": "Append Queries",
      "toolKey": "analisis-de-datos/power-query"
    },
    {
      "id": "pivot-y-unpivot",
      "orden": 230,
      "titulo": "Pivot y Unpivot",
      "toolKey": "analisis-de-datos/power-query"
    },
    {
      "id": "listas-registros-y-datos-anidados",
      "orden": 240,
      "titulo": "Listas, registros y datos anidados",
      "toolKey": "analisis-de-datos/power-query"
    },
    {
      "id": "perfil-y-validacion-de-datos",
      "orden": 250,
      "titulo": "Perfil y validación de datos",
      "toolKey": "analisis-de-datos/power-query"
    },
    {
      "id": "pasos-aplicados-y-editor-avanzado",
      "orden": 260,
      "titulo": "Pasos aplicados y Editor avanzado",
      "toolKey": "analisis-de-datos/power-query"
    },
    {
      "id": "organizar-y-reutilizar-consultas",
      "orden": 270,
      "titulo": "Organizar y reutilizar consultas",
      "toolKey": "analisis-de-datos/power-query"
    },
    {
      "id": "parametros",
      "orden": 280,
      "titulo": "Parámetros",
      "toolKey": "analisis-de-datos/power-query"
    },
    {
      "id": "funciones-personalizadas",
      "orden": 290,
      "titulo": "Funciones personalizadas",
      "toolKey": "analisis-de-datos/power-query"
    },
    {
      "id": "combinar-archivos-de-una-carpeta",
      "orden": 300,
      "titulo": "Combinar archivos de una carpeta",
      "toolKey": "analisis-de-datos/power-query"
    },
    {
      "id": "apis-rest-y-web-contents",
      "orden": 310,
      "titulo": "APIs REST y Web.Contents",
      "toolKey": "analisis-de-datos/power-query"
    },
    {
      "id": "carga-actualizacion-y-credenciales",
      "orden": 320,
      "titulo": "Carga, actualización y credenciales",
      "toolKey": "analisis-de-datos/power-query"
    },
    {
      "id": "cambios-de-esquema-y-mantenimiento",
      "orden": 330,
      "titulo": "Cambios de esquema y mantenimiento",
      "toolKey": "analisis-de-datos/power-query"
    },
    {
      "id": "modelo-de-datos-y-granularidad",
      "orden": 340,
      "titulo": "Modelo de datos y granularidad",
      "toolKey": "analisis-de-datos/power-query"
    },
    {
      "id": "query-folding-y-rendimiento",
      "orden": 350,
      "titulo": "Query Folding y rendimiento",
      "toolKey": "analisis-de-datos/power-query"
    },
    {
      "id": "privacidad-y-data-privacy-firewall",
      "orden": 360,
      "titulo": "Privacidad y Data Privacy Firewall",
      "toolKey": "analisis-de-datos/power-query"
    },
    {
      "id": "diagnostico-de-consultas",
      "orden": 370,
      "titulo": "Diagnóstico de consultas",
      "toolKey": "analisis-de-datos/power-query"
    },
    {
      "id": "power-query-online-y-dataflows",
      "orden": 380,
      "titulo": "Power Query Online y Dataflows",
      "toolKey": "analisis-de-datos/power-query"
    },
    {
      "id": "m-avanzado",
      "orden": 390,
      "titulo": "M avanzado",
      "toolKey": "analisis-de-datos/power-query"
    },
    {
      "id": "power-bi-y-flujo-de-trabajo",
      "orden": 10,
      "titulo": "Power BI y flujo de trabajo",
      "toolKey": "analisis-de-datos/powerbi"
    },
    {
      "id": "conexiones-y-carga",
      "orden": 20,
      "titulo": "Conexiones y carga",
      "toolKey": "analisis-de-datos/powerbi"
    },
    {
      "id": "editor-de-power-query",
      "orden": 30,
      "titulo": "Editor de Power Query",
      "toolKey": "analisis-de-datos/powerbi"
    },
    {
      "id": "calidad-y-limpieza",
      "orden": 40,
      "titulo": "Calidad y limpieza",
      "toolKey": "analisis-de-datos/powerbi"
    },
    {
      "id": "transformar-columnas",
      "orden": 50,
      "titulo": "Transformar columnas",
      "toolKey": "analisis-de-datos/powerbi"
    },
    {
      "id": "agrupar-y-cambiar-forma",
      "orden": 60,
      "titulo": "Agrupar y cambiar forma",
      "toolKey": "analisis-de-datos/powerbi"
    },
    {
      "id": "combinar-consultas",
      "orden": 70,
      "titulo": "Combinar consultas",
      "toolKey": "analisis-de-datos/powerbi"
    },
    {
      "id": "organizacion-y-parametros-de-consultas",
      "orden": 80,
      "titulo": "Organización y parámetros de consultas",
      "toolKey": "analisis-de-datos/powerbi"
    },
    {
      "id": "lenguaje-m",
      "orden": 90,
      "titulo": "Lenguaje M",
      "toolKey": "analisis-de-datos/powerbi"
    },
    {
      "id": "modelo-dimensional",
      "orden": 100,
      "titulo": "Modelo dimensional",
      "toolKey": "analisis-de-datos/powerbi"
    },
    {
      "id": "relaciones",
      "orden": 110,
      "titulo": "Relaciones",
      "toolKey": "analisis-de-datos/powerbi"
    },
    {
      "id": "calendario",
      "orden": 120,
      "titulo": "Calendario",
      "toolKey": "analisis-de-datos/powerbi"
    },
    {
      "id": "calculos-en-el-modelo",
      "orden": 130,
      "titulo": "Cálculos en el modelo",
      "toolKey": "analisis-de-datos/powerbi"
    },
    {
      "id": "agregaciones-dax",
      "orden": 140,
      "titulo": "Agregaciones DAX",
      "toolKey": "analisis-de-datos/powerbi"
    },
    {
      "id": "contexto-de-evaluacion",
      "orden": 150,
      "titulo": "Contexto de evaluación",
      "toolKey": "analisis-de-datos/powerbi"
    },
    {
      "id": "operadores-condiciones-y-blancos",
      "orden": 160,
      "titulo": "Operadores, condiciones y blancos",
      "toolKey": "analisis-de-datos/powerbi"
    },
    {
      "id": "iteradores-dax",
      "orden": 170,
      "titulo": "Iteradores DAX",
      "toolKey": "analisis-de-datos/powerbi"
    },
    {
      "id": "calculate-y-filtros",
      "orden": 180,
      "titulo": "CALCULATE y filtros",
      "toolKey": "analisis-de-datos/powerbi"
    },
    {
      "id": "modificar-el-contexto-de-filtro",
      "orden": 190,
      "titulo": "Modificar el contexto de filtro",
      "toolKey": "analisis-de-datos/powerbi"
    },
    {
      "id": "funciones-de-relaciones-dax",
      "orden": 200,
      "titulo": "Funciones de relaciones DAX",
      "toolKey": "analisis-de-datos/powerbi"
    },
    {
      "id": "tablas-virtuales-y-consultas-dax",
      "orden": 210,
      "titulo": "Tablas virtuales y consultas DAX",
      "toolKey": "analisis-de-datos/powerbi"
    },
    {
      "id": "rankings-y-comparaciones",
      "orden": 220,
      "titulo": "Rankings y comparaciones",
      "toolKey": "analisis-de-datos/powerbi"
    },
    {
      "id": "inteligencia-temporal",
      "orden": 230,
      "titulo": "Inteligencia temporal",
      "toolKey": "analisis-de-datos/powerbi"
    },
    {
      "id": "metricas-de-negocio",
      "orden": 240,
      "titulo": "Métricas de negocio",
      "toolKey": "analisis-de-datos/powerbi"
    },
    {
      "id": "calculation-groups-y-calculos-visuales",
      "orden": 250,
      "titulo": "Calculation Groups y cálculos visuales",
      "toolKey": "analisis-de-datos/powerbi"
    },
    {
      "id": "diseno-de-informes",
      "orden": 260,
      "titulo": "Diseño de informes",
      "toolKey": "analisis-de-datos/powerbi"
    },
    {
      "id": "visuales-basicos",
      "orden": 270,
      "titulo": "Visuales básicos",
      "toolKey": "analisis-de-datos/powerbi"
    },
    {
      "id": "tablas-matrices-e-indicadores",
      "orden": 280,
      "titulo": "Tablas, matrices e indicadores",
      "toolKey": "analisis-de-datos/powerbi"
    },
    {
      "id": "visuales-analiticos",
      "orden": 290,
      "titulo": "Visuales analíticos",
      "toolKey": "analisis-de-datos/powerbi"
    },
    {
      "id": "filtros-y-segmentadores",
      "orden": 300,
      "titulo": "Filtros y segmentadores",
      "toolKey": "analisis-de-datos/powerbi"
    },
    {
      "id": "navegacion-y-detalle",
      "orden": 310,
      "titulo": "Navegación y detalle",
      "toolKey": "analisis-de-datos/powerbi"
    },
    {
      "id": "personalizacion-e-interactividad-avanzada",
      "orden": 320,
      "titulo": "Personalización e interactividad avanzada",
      "toolKey": "analisis-de-datos/powerbi"
    },
    {
      "id": "analisis-exploratorio-de-visuales",
      "orden": 330,
      "titulo": "Análisis exploratorio de visuales",
      "toolKey": "analisis-de-datos/powerbi"
    },
    {
      "id": "power-bi-service-y-publicacion",
      "orden": 340,
      "titulo": "Power BI Service y publicación",
      "toolKey": "analisis-de-datos/powerbi"
    },
    {
      "id": "actualizacion-y-gateways",
      "orden": 350,
      "titulo": "Actualización y gateways",
      "toolKey": "analisis-de-datos/powerbi"
    },
    {
      "id": "seguridad-y-gobierno",
      "orden": 360,
      "titulo": "Seguridad y gobierno",
      "toolKey": "analisis-de-datos/powerbi"
    },
    {
      "id": "rendimiento-del-modelo",
      "orden": 370,
      "titulo": "Rendimiento del modelo",
      "toolKey": "analisis-de-datos/powerbi"
    },
    {
      "id": "fabric-e-integracion-de-datos",
      "orden": 380,
      "titulo": "Fabric e integración de datos",
      "toolKey": "analisis-de-datos/powerbi"
    },
    {
      "id": "desarrollo-y-ciclo-de-vida",
      "orden": 390,
      "titulo": "Desarrollo y ciclo de vida",
      "toolKey": "analisis-de-datos/powerbi"
    },
    {
      "id": "informes-paginados",
      "orden": 400,
      "titulo": "Informes paginados",
      "toolKey": "analisis-de-datos/powerbi"
    },
    {
      "id": "instalacion-y-compatibilidad",
      "orden": 10,
      "titulo": "Instalación y compatibilidad",
      "toolKey": "analisis-de-datos/psycopg"
    },
    {
      "id": "conexiones",
      "orden": 20,
      "titulo": "Conexiones",
      "toolKey": "analisis-de-datos/psycopg"
    },
    {
      "id": "cursores-y-ejecucion",
      "orden": 30,
      "titulo": "Cursores y ejecución",
      "toolKey": "analisis-de-datos/psycopg"
    },
    {
      "id": "parametros-y-seguridad-de-consultas",
      "orden": 40,
      "titulo": "Parámetros y seguridad de consultas",
      "toolKey": "analisis-de-datos/psycopg"
    },
    {
      "id": "composicion-sql-dinamica",
      "orden": 50,
      "titulo": "Composición SQL dinámica",
      "toolKey": "analisis-de-datos/psycopg"
    },
    {
      "id": "recuperacion-de-resultados",
      "orden": 60,
      "titulo": "Recuperación de resultados",
      "toolKey": "analisis-de-datos/psycopg"
    },
    {
      "id": "operaciones-sql-y-cargas-por-lotes",
      "orden": 70,
      "titulo": "Operaciones SQL y cargas por lotes",
      "toolKey": "analisis-de-datos/psycopg"
    },
    {
      "id": "transacciones",
      "orden": 80,
      "titulo": "Transacciones",
      "toolKey": "analisis-de-datos/psycopg"
    },
    {
      "id": "errores-y-recuperacion",
      "orden": 90,
      "titulo": "Errores y recuperación",
      "toolKey": "analisis-de-datos/psycopg"
    },
    {
      "id": "adaptacion-de-tipos-basicos",
      "orden": 100,
      "titulo": "Adaptación de tipos básicos",
      "toolKey": "analisis-de-datos/psycopg"
    },
    {
      "id": "json-y-otros-tipos-postgresql",
      "orden": 110,
      "titulo": "JSON y otros tipos PostgreSQL",
      "toolKey": "analisis-de-datos/psycopg"
    },
    {
      "id": "row-factories",
      "orden": 120,
      "titulo": "Row factories",
      "toolKey": "analisis-de-datos/psycopg"
    },
    {
      "id": "variantes-de-cursores-y-resultados-grandes",
      "orden": 130,
      "titulo": "Variantes de cursores y resultados grandes",
      "toolKey": "analisis-de-datos/psycopg"
    },
    {
      "id": "copy-e-importacion-masiva",
      "orden": 140,
      "titulo": "COPY e importación masiva",
      "toolKey": "analisis-de-datos/psycopg"
    },
    {
      "id": "connection-pools",
      "orden": 150,
      "titulo": "Connection pools",
      "toolKey": "analisis-de-datos/psycopg"
    },
    {
      "id": "programacion-asincrona",
      "orden": 160,
      "titulo": "Programación asíncrona",
      "toolKey": "analisis-de-datos/psycopg"
    },
    {
      "id": "concurrencia-y-cancelacion",
      "orden": 170,
      "titulo": "Concurrencia y cancelación",
      "toolKey": "analisis-de-datos/psycopg"
    },
    {
      "id": "rendimiento-y-protocolo",
      "orden": 180,
      "titulo": "Rendimiento y protocolo",
      "toolKey": "analisis-de-datos/psycopg"
    },
    {
      "id": "seguridad-y-configuracion-de-sesion",
      "orden": 190,
      "titulo": "Seguridad y configuración de sesión",
      "toolKey": "analisis-de-datos/psycopg"
    },
    {
      "id": "avisos-y-notificaciones",
      "orden": 200,
      "titulo": "Avisos y notificaciones",
      "toolKey": "analisis-de-datos/psycopg"
    },
    {
      "id": "adaptacion-personalizada",
      "orden": 210,
      "titulo": "Adaptación personalizada",
      "toolKey": "analisis-de-datos/psycopg"
    },
    {
      "id": "tipado-estatico",
      "orden": 220,
      "titulo": "Tipado estático",
      "toolKey": "analisis-de-datos/psycopg"
    },
    {
      "id": "libpq-y-api-de-bajo-nivel",
      "orden": 230,
      "titulo": "libpq y API de bajo nivel",
      "toolKey": "analisis-de-datos/psycopg"
    },
    {
      "id": "migracion-y-compatibilidad-especializada",
      "orden": 240,
      "titulo": "Migración y compatibilidad especializada",
      "toolKey": "analisis-de-datos/psycopg"
    },
    {
      "id": "integracion-con-analisis-de-datos",
      "orden": 250,
      "titulo": "Integración con análisis de datos",
      "toolKey": "analisis-de-datos/psycopg"
    },
    {
      "id": "spark-session",
      "orden": 10,
      "titulo": "SparkSession",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "arquitectura-y-ejecucion",
      "orden": 20,
      "titulo": "Arquitectura y ejecución",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "dataframe-y-esquema",
      "orden": 30,
      "titulo": "DataFrame y esquema",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "inspeccion-y-acciones",
      "orden": 40,
      "titulo": "Inspección y acciones",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "lectura-de-datos",
      "orden": 50,
      "titulo": "Lectura de datos",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "seleccionar-y-modificar-columnas",
      "orden": 60,
      "titulo": "Seleccionar y modificar columnas",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "filtros",
      "orden": 70,
      "titulo": "Filtros",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "ordenamiento-y-limites",
      "orden": 80,
      "titulo": "Ordenamiento y límites",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "nulos-y-condicionales",
      "orden": 90,
      "titulo": "Valores nulos y condicionales",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "tipos-y-conversiones",
      "orden": 100,
      "titulo": "Tipos y conversiones",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "funciones-de-texto",
      "orden": 110,
      "titulo": "Funciones de texto",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "funciones-numericas",
      "orden": 120,
      "titulo": "Funciones numéricas",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "fechas-y-timestamps",
      "orden": 130,
      "titulo": "Fechas y timestamps",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "agregacion",
      "orden": 140,
      "titulo": "Agregación",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "group-by-y-having",
      "orden": 150,
      "titulo": "GROUP BY y HAVING",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "valores-unicos-y-calidad",
      "orden": 160,
      "titulo": "Valores únicos y calidad",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "join",
      "orden": 170,
      "titulo": "JOIN",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "operaciones-de-conjuntos",
      "orden": 180,
      "titulo": "Operaciones de conjuntos",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "muestreo-y-estadisticas",
      "orden": 190,
      "titulo": "Muestreo y estadísticas de exploración",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "ventanas",
      "orden": 200,
      "titulo": "Ventanas",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "spark-sql",
      "orden": 210,
      "titulo": "Spark SQL",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "remodelacion",
      "orden": 220,
      "titulo": "Remodelación de datos",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "datos-anidados",
      "orden": 230,
      "titulo": "Arrays, maps y structs",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "json-y-otros-tipos",
      "orden": 240,
      "titulo": "JSON y otros tipos",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "escritura-de-datos",
      "orden": 250,
      "titulo": "Escritura de datos",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "tablas-y-catalogos",
      "orden": 260,
      "titulo": "Tablas y catálogos",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "funciones-personalizadas",
      "orden": 270,
      "titulo": "Funciones personalizadas",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "particiones-y-shuffle",
      "orden": 280,
      "titulo": "Particiones y shuffle",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "cache-y-checkpoint",
      "orden": 290,
      "titulo": "Caché y checkpoint",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "planes-y-optimizacion",
      "orden": 300,
      "titulo": "Planes y optimización",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "recursos-y-observabilidad",
      "orden": 310,
      "titulo": "Recursos y observabilidad",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "rdd-y-spark-core",
      "orden": 320,
      "titulo": "RDD y Spark Core",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "etl-y-modelado",
      "orden": 330,
      "titulo": "ETL y modelado",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "testing-y-depuracion",
      "orden": 340,
      "titulo": "Testing y depuración",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "despliegue-y-ecosistema",
      "orden": 350,
      "titulo": "Despliegue y ecosistema",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "structured-streaming",
      "orden": 360,
      "titulo": "Structured Streaming",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "estado-y-operacion-streaming",
      "orden": 370,
      "titulo": "Estado y operación de streaming",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "pandas-y-pandas-api-on-spark",
      "orden": 380,
      "titulo": "Pandas y pandas API on Spark",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "spark-connect",
      "orden": 390,
      "titulo": "Spark Connect",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "pipelines-declarativos",
      "orden": 400,
      "titulo": "Pipelines declarativos",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "mllib-preparacion",
      "orden": 410,
      "titulo": "MLlib: preparación y pipelines",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "mllib-modelos",
      "orden": 420,
      "titulo": "MLlib: modelos y evaluación",
      "toolKey": "analisis-de-datos/pyspark"
    },
    {
      "id": "entorno-y-paquetes",
      "orden": 10,
      "titulo": "Entorno y paquetes",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "variables-y-operadores",
      "orden": 20,
      "titulo": "Variables y operadores",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "tipos-de-datos",
      "orden": 30,
      "titulo": "Tipos de datos",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "vectores",
      "orden": 40,
      "titulo": "Vectores",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "listas-matrices-y-arrays",
      "orden": 50,
      "titulo": "Listas, matrices y arrays",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "data-frames-y-tibbles",
      "orden": 60,
      "titulo": "Data frames y tibbles",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "indexacion",
      "orden": 70,
      "titulo": "Indexación",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "valores-faltantes",
      "orden": 80,
      "titulo": "Valores faltantes",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "factores-y-categorias",
      "orden": 90,
      "titulo": "Factores y categorías",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "condicionales-y-control-de-flujo",
      "orden": 100,
      "titulo": "Condicionales y control de flujo",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "funciones-y-alcance",
      "orden": 110,
      "titulo": "Funciones y alcance",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "iteracion-funcional",
      "orden": 120,
      "titulo": "Iteración funcional",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "importacion-y-exportacion",
      "orden": 130,
      "titulo": "Importación y exportación",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "pipes-y-dplyr",
      "orden": 140,
      "titulo": "Pipes y dplyr",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "seleccion-de-columnas",
      "orden": 150,
      "titulo": "Selección de columnas",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "filtrar-filas",
      "orden": 160,
      "titulo": "Filtrar filas",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "ordenamiento-y-primeras-filas",
      "orden": 170,
      "titulo": "Ordenamiento y primeras filas",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "transformar-columnas",
      "orden": 180,
      "titulo": "Transformar columnas",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "funciones-de-texto",
      "orden": 190,
      "titulo": "Funciones de texto",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "funciones-numericas",
      "orden": 200,
      "titulo": "Funciones numéricas",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "fechas-y-horas",
      "orden": 210,
      "titulo": "Fechas y horas",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "agregaciones",
      "orden": 220,
      "titulo": "Agregaciones",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "agrupar-y-resumir",
      "orden": 230,
      "titulo": "Agrupar y resumir",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "valores-unicos-y-duplicados",
      "orden": 240,
      "titulo": "Valores únicos y duplicados",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "joins",
      "orden": 250,
      "titulo": "Joins",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "combinar-tablas-y-conjuntos",
      "orden": 260,
      "titulo": "Combinar tablas y conjuntos",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "reestructurar-datos-con-tidyr",
      "orden": 270,
      "titulo": "Reestructurar datos con tidyr",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "limpieza-y-calidad-de-datos",
      "orden": 280,
      "titulo": "Limpieza y calidad de datos",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "funciones-de-ventana",
      "orden": 290,
      "titulo": "Funciones de ventana",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "estadistica-descriptiva",
      "orden": 300,
      "titulo": "Estadística descriptiva",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "visualizacion-con-ggplot2",
      "orden": 310,
      "titulo": "Visualización con ggplot2",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "probabilidad-y-muestreo",
      "orden": 320,
      "titulo": "Probabilidad y muestreo",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "estadistica-inferencial",
      "orden": 330,
      "titulo": "Estadística inferencial",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "experimentos-y-pruebas-a-b",
      "orden": 340,
      "titulo": "Experimentos y pruebas A/B",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "metricas-de-negocio",
      "orden": 350,
      "titulo": "Métricas de negocio",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "regresion-y-modelos-estadisticos",
      "orden": 360,
      "titulo": "Regresión y modelos estadísticos",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "bases-de-datos-y-sql",
      "orden": 370,
      "titulo": "Bases de datos y SQL",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "apis-y-automatizacion",
      "orden": 380,
      "titulo": "APIs y automatización",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "reportes-reproducibles",
      "orden": 390,
      "titulo": "Reportes reproducibles",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "dashboards-y-aplicaciones",
      "orden": 400,
      "titulo": "Dashboards y aplicaciones",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "series-temporales-y-pronosticos",
      "orden": 410,
      "titulo": "Series temporales y pronósticos",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "machine-learning-y-evaluacion",
      "orden": 420,
      "titulo": "Machine learning y evaluación",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "evaluacion-de-expresiones-y-objetos",
      "orden": 430,
      "titulo": "Evaluación de expresiones y objetos",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "rendimiento-y-datos-grandes",
      "orden": 440,
      "titulo": "Rendimiento y datos grandes",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "pruebas-errores-y-paquetes",
      "orden": 450,
      "titulo": "Pruebas, errores y paquetes",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "visualizacion-interactiva-y-espacial",
      "orden": 460,
      "titulo": "Visualización interactiva y espacial",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "analisis-estadistico-especializado",
      "orden": 470,
      "titulo": "Análisis estadístico especializado",
      "toolKey": "analisis-de-datos/r"
    },
    {
      "id": "http-y-apis",
      "orden": 10,
      "titulo": "HTTP y APIs",
      "toolKey": "analisis-de-datos/requests"
    },
    {
      "id": "metodos-http",
      "orden": 20,
      "titulo": "Métodos HTTP",
      "toolKey": "analisis-de-datos/requests"
    },
    {
      "id": "parametros",
      "orden": 30,
      "titulo": "Parámetros y URL",
      "toolKey": "analisis-de-datos/requests"
    },
    {
      "id": "encabezados-y-body",
      "orden": 40,
      "titulo": "Encabezados y formatos de envío",
      "toolKey": "analisis-de-datos/requests"
    },
    {
      "id": "response",
      "orden": 50,
      "titulo": "Response y contenido",
      "toolKey": "analisis-de-datos/requests"
    },
    {
      "id": "estados-y-redirecciones",
      "orden": 60,
      "titulo": "Códigos de estado y redirecciones",
      "toolKey": "analisis-de-datos/requests"
    },
    {
      "id": "errores-y-timeout",
      "orden": 70,
      "titulo": "Errores y timeout",
      "toolKey": "analisis-de-datos/requests"
    },
    {
      "id": "autenticacion",
      "orden": 80,
      "titulo": "Autenticación y credenciales",
      "toolKey": "analisis-de-datos/requests"
    },
    {
      "id": "sesiones",
      "orden": 90,
      "titulo": "Cookies y sesiones",
      "toolKey": "analisis-de-datos/requests"
    },
    {
      "id": "paginacion",
      "orden": 100,
      "titulo": "Paginación",
      "toolKey": "analisis-de-datos/requests"
    },
    {
      "id": "reintentos",
      "orden": 110,
      "titulo": "Reintentos y rate limits",
      "toolKey": "analisis-de-datos/requests"
    },
    {
      "id": "archivos-y-streaming",
      "orden": 120,
      "titulo": "Archivos y streaming",
      "toolKey": "analisis-de-datos/requests"
    },
    {
      "id": "transporte",
      "orden": 130,
      "titulo": "Peticiones preparadas y transporte",
      "toolKey": "analisis-de-datos/requests"
    },
    {
      "id": "seguridad-entorno",
      "orden": 140,
      "titulo": "Seguridad y entorno",
      "toolKey": "analisis-de-datos/requests"
    },
    {
      "id": "pruebas",
      "orden": 150,
      "titulo": "Pruebas y depuración",
      "toolKey": "analisis-de-datos/requests"
    },
    {
      "id": "transformacion",
      "orden": 160,
      "titulo": "Transformación de respuestas",
      "toolKey": "analisis-de-datos/requests"
    },
    {
      "id": "extraccion-etl",
      "orden": 170,
      "titulo": "Extracción de datos y ETL",
      "toolKey": "analisis-de-datos/requests"
    },
    {
      "id": "otros-tipos-api",
      "orden": 180,
      "titulo": "Otros tipos de API",
      "toolKey": "analisis-de-datos/requests"
    },
    {
      "id": "concurrencia",
      "orden": 190,
      "titulo": "Concurrencia",
      "toolKey": "analisis-de-datos/requests"
    },
    {
      "id": "entorno",
      "orden": 10,
      "titulo": "SciPy y entorno",
      "toolKey": "analisis-de-datos/scipy"
    },
    {
      "id": "estadistica-descriptiva",
      "orden": 20,
      "titulo": "Estadística descriptiva",
      "toolKey": "analisis-de-datos/scipy"
    },
    {
      "id": "robusta",
      "orden": 30,
      "titulo": "Cuantiles, outliers y estadística robusta",
      "toolKey": "analisis-de-datos/scipy"
    },
    {
      "id": "transformaciones",
      "orden": 40,
      "titulo": "Transformaciones y frecuencias",
      "toolKey": "analisis-de-datos/scipy"
    },
    {
      "id": "distribuciones",
      "orden": 50,
      "titulo": "Distribuciones de probabilidad",
      "toolKey": "analisis-de-datos/scipy"
    },
    {
      "id": "metodos-distribuciones",
      "orden": 60,
      "titulo": "Métodos de distribuciones",
      "toolKey": "analisis-de-datos/scipy"
    },
    {
      "id": "inferencia",
      "orden": 70,
      "titulo": "Inferencia estadística",
      "toolKey": "analisis-de-datos/scipy"
    },
    {
      "id": "supuestos",
      "orden": 80,
      "titulo": "Normalidad y varianzas",
      "toolKey": "analisis-de-datos/scipy"
    },
    {
      "id": "pruebas-t",
      "orden": 90,
      "titulo": "Pruebas t",
      "toolKey": "analisis-de-datos/scipy"
    },
    {
      "id": "anova",
      "orden": 100,
      "titulo": "ANOVA y comparaciones posteriores",
      "toolKey": "analisis-de-datos/scipy"
    },
    {
      "id": "conteos-proporciones",
      "orden": 110,
      "titulo": "Pruebas para conteos y proporciones",
      "toolKey": "analisis-de-datos/scipy"
    },
    {
      "id": "no-parametricas",
      "orden": 120,
      "titulo": "Pruebas no paramétricas",
      "toolKey": "analisis-de-datos/scipy"
    },
    {
      "id": "correlacion",
      "orden": 130,
      "titulo": "Correlación",
      "toolKey": "analisis-de-datos/scipy"
    },
    {
      "id": "regresion",
      "orden": 140,
      "titulo": "Regresión lineal simple",
      "toolKey": "analisis-de-datos/scipy"
    },
    {
      "id": "remuestreo",
      "orden": 150,
      "titulo": "Remuestreo y simulación",
      "toolKey": "analisis-de-datos/scipy"
    },
    {
      "id": "comparaciones-multiples",
      "orden": 160,
      "titulo": "Comparaciones múltiples",
      "toolKey": "analisis-de-datos/scipy"
    },
    {
      "id": "contingencia",
      "orden": 170,
      "titulo": "Tablas de contingencia y medidas de asociación",
      "toolKey": "analisis-de-datos/scipy"
    },
    {
      "id": "ab-testing",
      "orden": 180,
      "titulo": "A/B testing y decisiones de negocio",
      "toolKey": "analisis-de-datos/scipy"
    },
    {
      "id": "optimizacion",
      "orden": 190,
      "titulo": "Optimización numérica",
      "toolKey": "analisis-de-datos/scipy"
    },
    {
      "id": "interpolacion",
      "orden": 200,
      "titulo": "Interpolación",
      "toolKey": "analisis-de-datos/scipy"
    },
    {
      "id": "algebra-lineal",
      "orden": 210,
      "titulo": "Álgebra lineal",
      "toolKey": "analisis-de-datos/scipy"
    },
    {
      "id": "distancias",
      "orden": 220,
      "titulo": "Distancias y búsqueda espacial",
      "toolKey": "analisis-de-datos/scipy"
    },
    {
      "id": "clustering",
      "orden": 230,
      "titulo": "Clustering",
      "toolKey": "analisis-de-datos/scipy"
    },
    {
      "id": "sparse",
      "orden": 240,
      "titulo": "Matrices dispersas",
      "toolKey": "analisis-de-datos/scipy"
    },
    {
      "id": "signal",
      "orden": 250,
      "titulo": "Procesamiento de señales",
      "toolKey": "analisis-de-datos/scipy"
    },
    {
      "id": "fft",
      "orden": 260,
      "titulo": "Transformadas de Fourier",
      "toolKey": "analisis-de-datos/scipy"
    },
    {
      "id": "integracion",
      "orden": 270,
      "titulo": "Integración y ecuaciones diferenciales",
      "toolKey": "analisis-de-datos/scipy"
    },
    {
      "id": "ndimage",
      "orden": 280,
      "titulo": "Procesamiento multidimensional",
      "toolKey": "analisis-de-datos/scipy"
    },
    {
      "id": "io",
      "orden": 290,
      "titulo": "Archivos científicos",
      "toolKey": "analisis-de-datos/scipy"
    },
    {
      "id": "special",
      "orden": 300,
      "titulo": "Funciones matemáticas especiales",
      "toolKey": "analisis-de-datos/scipy"
    },
    {
      "id": "constants",
      "orden": 310,
      "titulo": "Constantes y conversiones",
      "toolKey": "analisis-de-datos/scipy"
    },
    {
      "id": "odr",
      "orden": 320,
      "titulo": "Regresión por distancia ortogonal",
      "toolKey": "analisis-de-datos/scipy"
    },
    {
      "id": "introduccion",
      "orden": 10,
      "titulo": "Introducción y entorno",
      "toolKey": "analisis-de-datos/seaborn"
    },
    {
      "id": "estructura-de-datos",
      "orden": 20,
      "titulo": "Estructura de datos",
      "toolKey": "analisis-de-datos/seaborn"
    },
    {
      "id": "variables-visuales",
      "orden": 30,
      "titulo": "Variables visuales",
      "toolKey": "analisis-de-datos/seaborn"
    },
    {
      "id": "graficos-relacionales",
      "orden": 40,
      "titulo": "Gráficos relacionales",
      "toolKey": "analisis-de-datos/seaborn"
    },
    {
      "id": "estimacion-y-error",
      "orden": 50,
      "titulo": "Estimación y barras de error",
      "toolKey": "analisis-de-datos/seaborn"
    },
    {
      "id": "histogramas",
      "orden": 60,
      "titulo": "Histogramas",
      "toolKey": "analisis-de-datos/seaborn"
    },
    {
      "id": "densidad-y-acumulada",
      "orden": 70,
      "titulo": "Densidad y distribución acumulada",
      "toolKey": "analisis-de-datos/seaborn"
    },
    {
      "id": "barras-y-conteos",
      "orden": 80,
      "titulo": "Barras y conteos",
      "toolKey": "analisis-de-datos/seaborn"
    },
    {
      "id": "distribuciones-categoricas",
      "orden": 90,
      "titulo": "Distribuciones categóricas",
      "toolKey": "analisis-de-datos/seaborn"
    },
    {
      "id": "parametros-categoricos",
      "orden": 100,
      "titulo": "Parámetros categóricos",
      "toolKey": "analisis-de-datos/seaborn"
    },
    {
      "id": "mapas-de-calor",
      "orden": 110,
      "titulo": "Mapas de calor y correlación",
      "toolKey": "analisis-de-datos/seaborn"
    },
    {
      "id": "relaciones-multiples",
      "orden": 120,
      "titulo": "Relaciones conjuntas y múltiples",
      "toolKey": "analisis-de-datos/seaborn"
    },
    {
      "id": "regresion",
      "orden": 130,
      "titulo": "Regresión",
      "toolKey": "analisis-de-datos/seaborn"
    },
    {
      "id": "temas-y-estilos",
      "orden": 140,
      "titulo": "Temas, estilos y contexto",
      "toolKey": "analisis-de-datos/seaborn"
    },
    {
      "id": "paletas-y-colores",
      "orden": 150,
      "titulo": "Paletas y colores",
      "toolKey": "analisis-de-datos/seaborn"
    },
    {
      "id": "personalizacion",
      "orden": 160,
      "titulo": "Personalización con Matplotlib",
      "toolKey": "analisis-de-datos/seaborn"
    },
    {
      "id": "facetas-y-cuadriculas",
      "orden": 170,
      "titulo": "Facetas y cuadrículas",
      "toolKey": "analisis-de-datos/seaborn"
    },
    {
      "id": "estadistica-descriptiva",
      "orden": 180,
      "titulo": "Estadística descriptiva para visualizar",
      "toolKey": "analisis-de-datos/seaborn"
    },
    {
      "id": "objects-plot",
      "orden": 190,
      "titulo": "Objects API: Plot y capas",
      "toolKey": "analisis-de-datos/seaborn"
    },
    {
      "id": "objects-estadistica",
      "orden": 200,
      "titulo": "Objects API: transformaciones estadísticas",
      "toolKey": "analisis-de-datos/seaborn"
    },
    {
      "id": "objects-posicion-y-escalas",
      "orden": 210,
      "titulo": "Objects API: posición y escalas",
      "toolKey": "analisis-de-datos/seaborn"
    },
    {
      "id": "objects-composicion",
      "orden": 220,
      "titulo": "Objects API: composición y exportación",
      "toolKey": "analisis-de-datos/seaborn"
    },
    {
      "id": "analisis-exploratorio",
      "orden": 230,
      "titulo": "Análisis exploratorio y comunicación",
      "toolKey": "analisis-de-datos/seaborn"
    },
    {
      "id": "compatibilidad",
      "orden": 240,
      "titulo": "Compatibilidad entre versiones",
      "toolKey": "analisis-de-datos/seaborn"
    },
    {
      "id": "arquitectura",
      "orden": 10,
      "titulo": "Arquitectura",
      "toolKey": "analisis-de-datos/snowflake"
    },
    {
      "id": "contexto-y-snowsight",
      "orden": 20,
      "titulo": "Contexto y Snowsight",
      "toolKey": "analisis-de-datos/snowflake"
    },
    {
      "id": "virtual-warehouses",
      "orden": 30,
      "titulo": "Virtual Warehouses",
      "toolKey": "analisis-de-datos/snowflake"
    },
    {
      "id": "select-y-filtros",
      "orden": 40,
      "titulo": "SELECT y filtros",
      "toolKey": "analisis-de-datos/snowflake"
    },
    {
      "id": "null-y-condicionales",
      "orden": 50,
      "titulo": "NULL y condicionales",
      "toolKey": "analisis-de-datos/snowflake"
    },
    {
      "id": "tipos-y-conversiones",
      "orden": 60,
      "titulo": "Tipos y conversiones",
      "toolKey": "analisis-de-datos/snowflake"
    },
    {
      "id": "funciones-de-texto-y-numeros",
      "orden": 70,
      "titulo": "Funciones de texto y números",
      "toolKey": "analisis-de-datos/snowflake"
    },
    {
      "id": "fechas-y-series-temporales",
      "orden": 80,
      "titulo": "Fechas y series temporales",
      "toolKey": "analisis-de-datos/snowflake"
    },
    {
      "id": "agregacion-y-group-by",
      "orden": 90,
      "titulo": "Agregación y GROUP BY",
      "toolKey": "analisis-de-datos/snowflake"
    },
    {
      "id": "join-y-cardinalidad",
      "orden": 100,
      "titulo": "JOIN y cardinalidad",
      "toolKey": "analisis-de-datos/snowflake"
    },
    {
      "id": "subconsultas-conjuntos-y-cte",
      "orden": 110,
      "titulo": "Subconsultas, conjuntos y CTE",
      "toolKey": "analisis-de-datos/snowflake"
    },
    {
      "id": "funciones-de-ventana-y-qualify",
      "orden": 120,
      "titulo": "Funciones de ventana y QUALIFY",
      "toolKey": "analisis-de-datos/snowflake"
    },
    {
      "id": "transformaciones-y-utilidades-sql",
      "orden": 130,
      "titulo": "Transformaciones y utilidades SQL",
      "toolKey": "analisis-de-datos/snowflake"
    },
    {
      "id": "objetos-y-ddl",
      "orden": 140,
      "titulo": "Objetos y DDL",
      "toolKey": "analisis-de-datos/snowflake"
    },
    {
      "id": "dml-y-transacciones",
      "orden": 150,
      "titulo": "DML y transacciones",
      "toolKey": "analisis-de-datos/snowflake"
    },
    {
      "id": "vistas-y-tablas-especializadas",
      "orden": 160,
      "titulo": "Vistas y tablas especializadas",
      "toolKey": "analisis-de-datos/snowflake"
    },
    {
      "id": "time-travel-y-clonacion",
      "orden": 170,
      "titulo": "Time Travel y clonación",
      "toolKey": "analisis-de-datos/snowflake"
    },
    {
      "id": "variables-y-snowflake-scripting",
      "orden": 180,
      "titulo": "Variables y Snowflake Scripting",
      "toolKey": "analisis-de-datos/snowflake"
    },
    {
      "id": "stages-y-formatos-de-archivos",
      "orden": 190,
      "titulo": "Stages y formatos de archivos",
      "toolKey": "analisis-de-datos/snowflake"
    },
    {
      "id": "copy-into-y-calidad-de-carga",
      "orden": 200,
      "titulo": "COPY INTO y calidad de carga",
      "toolKey": "analisis-de-datos/snowflake"
    },
    {
      "id": "datos-semiestructurados",
      "orden": 210,
      "titulo": "Datos semiestructurados",
      "toolKey": "analisis-de-datos/snowflake"
    },
    {
      "id": "snowpipe-y-streaming",
      "orden": 220,
      "titulo": "Snowpipe y streaming",
      "toolKey": "analisis-de-datos/snowflake"
    },
    {
      "id": "streams-y-cdc",
      "orden": 230,
      "titulo": "Streams y CDC",
      "toolKey": "analisis-de-datos/snowflake"
    },
    {
      "id": "tasks-y-orquestacion",
      "orden": 240,
      "titulo": "Tasks y orquestación",
      "toolKey": "analisis-de-datos/snowflake"
    },
    {
      "id": "dynamic-tables",
      "orden": 250,
      "titulo": "Dynamic Tables",
      "toolKey": "analisis-de-datos/snowflake"
    },
    {
      "id": "elt-y-modelado-analitico",
      "orden": 260,
      "titulo": "ELT y modelado analítico",
      "toolKey": "analisis-de-datos/snowflake"
    },
    {
      "id": "metricas-de-negocio",
      "orden": 270,
      "titulo": "Métricas de negocio",
      "toolKey": "analisis-de-datos/snowflake"
    },
    {
      "id": "rendimiento-y-diagnostico",
      "orden": 280,
      "titulo": "Rendimiento y diagnóstico",
      "toolKey": "analisis-de-datos/snowflake"
    },
    {
      "id": "costos-y-monitoreo",
      "orden": 290,
      "titulo": "Costos y monitoreo",
      "toolKey": "analisis-de-datos/snowflake"
    },
    {
      "id": "roles-y-privilegios",
      "orden": 300,
      "titulo": "Roles y privilegios",
      "toolKey": "analisis-de-datos/snowflake"
    },
    {
      "id": "autenticacion-y-redes",
      "orden": 310,
      "titulo": "Autenticación y redes",
      "toolKey": "analisis-de-datos/snowflake"
    },
    {
      "id": "gobernanza-y-auditoria",
      "orden": 320,
      "titulo": "Gobernanza y auditoría",
      "toolKey": "analisis-de-datos/snowflake"
    },
    {
      "id": "comparticion-y-recuperacion-ante-desastres",
      "orden": 330,
      "titulo": "Compartición y recuperación ante desastres",
      "toolKey": "analisis-de-datos/snowflake"
    },
    {
      "id": "python-connector",
      "orden": 340,
      "titulo": "Python Connector",
      "toolKey": "analisis-de-datos/snowflake"
    },
    {
      "id": "snowpark-python",
      "orden": 350,
      "titulo": "Snowpark Python",
      "toolKey": "analisis-de-datos/snowflake"
    },
    {
      "id": "udf-udtf-y-procedimientos",
      "orden": 360,
      "titulo": "UDF, UDTF y procedimientos",
      "toolKey": "analisis-de-datos/snowflake"
    },
    {
      "id": "integracion-y-herramientas-de-desarrollo",
      "orden": 370,
      "titulo": "Integración y herramientas de desarrollo",
      "toolKey": "analisis-de-datos/snowflake"
    },
    {
      "id": "bi-y-capa-semantica",
      "orden": 380,
      "titulo": "BI y capa semántica",
      "toolKey": "analisis-de-datos/snowflake"
    },
    {
      "id": "snowpark-ml-y-cortex-ai",
      "orden": 390,
      "titulo": "Snowpark ML y Cortex AI",
      "toolKey": "analisis-de-datos/snowflake"
    },
    {
      "id": "aplicaciones-y-servicios-especializados",
      "orden": 400,
      "titulo": "Aplicaciones y servicios especializados",
      "toolKey": "analisis-de-datos/snowflake"
    },
    {
      "id": "sqlalchemy-arquitectura",
      "orden": 10,
      "titulo": "SQLAlchemy y su arquitectura",
      "toolKey": "analisis-de-datos/sqlalchemy"
    },
    {
      "id": "engine",
      "orden": 20,
      "titulo": "Engine y configuración",
      "toolKey": "analisis-de-datos/sqlalchemy"
    },
    {
      "id": "connection",
      "orden": 30,
      "titulo": "Connection y SQL textual",
      "toolKey": "analisis-de-datos/sqlalchemy"
    },
    {
      "id": "parametros",
      "orden": 40,
      "titulo": "Parámetros y seguridad",
      "toolKey": "analisis-de-datos/sqlalchemy"
    },
    {
      "id": "resultados",
      "orden": 50,
      "titulo": "Result, Row y recuperación",
      "toolKey": "analisis-de-datos/sqlalchemy"
    },
    {
      "id": "transacciones",
      "orden": 60,
      "titulo": "Transacciones",
      "toolKey": "analisis-de-datos/sqlalchemy"
    },
    {
      "id": "errores",
      "orden": 70,
      "titulo": "Errores y recuperación",
      "toolKey": "analisis-de-datos/sqlalchemy"
    },
    {
      "id": "metadatos",
      "orden": 80,
      "titulo": "MetaData, Table y Column",
      "toolKey": "analisis-de-datos/sqlalchemy"
    },
    {
      "id": "tipos",
      "orden": 90,
      "titulo": "Tipos de datos y conversiones",
      "toolKey": "analisis-de-datos/sqlalchemy"
    },
    {
      "id": "restricciones",
      "orden": 100,
      "titulo": "Restricciones, defaults e índices",
      "toolKey": "analisis-de-datos/sqlalchemy"
    },
    {
      "id": "reflection",
      "orden": 110,
      "titulo": "Reflection e Inspector",
      "toolKey": "analisis-de-datos/sqlalchemy"
    },
    {
      "id": "select",
      "orden": 120,
      "titulo": "select() y expresiones",
      "toolKey": "analisis-de-datos/sqlalchemy"
    },
    {
      "id": "filtros",
      "orden": 130,
      "titulo": "Filtros y operadores",
      "toolKey": "analisis-de-datos/sqlalchemy"
    },
    {
      "id": "null-condiciones",
      "orden": 140,
      "titulo": "NULL y condicionales",
      "toolKey": "analisis-de-datos/sqlalchemy"
    },
    {
      "id": "orden-paginacion",
      "orden": 150,
      "titulo": "Ordenamiento, paginación y valores únicos",
      "toolKey": "analisis-de-datos/sqlalchemy"
    },
    {
      "id": "joins",
      "orden": 160,
      "titulo": "JOINs y relaciones en Core",
      "toolKey": "analisis-de-datos/sqlalchemy"
    },
    {
      "id": "funciones-sql",
      "orden": 170,
      "titulo": "Funciones SQL y operaciones",
      "toolKey": "analisis-de-datos/sqlalchemy"
    },
    {
      "id": "agregaciones",
      "orden": 180,
      "titulo": "Agregaciones y GROUP BY",
      "toolKey": "analisis-de-datos/sqlalchemy"
    },
    {
      "id": "subconsultas",
      "orden": 190,
      "titulo": "Subconsultas y EXISTS",
      "toolKey": "analisis-de-datos/sqlalchemy"
    },
    {
      "id": "cte",
      "orden": 200,
      "titulo": "CTE",
      "toolKey": "analisis-de-datos/sqlalchemy"
    },
    {
      "id": "conjuntos",
      "orden": 210,
      "titulo": "Operaciones de conjuntos",
      "toolKey": "analisis-de-datos/sqlalchemy"
    },
    {
      "id": "ventanas",
      "orden": 220,
      "titulo": "Funciones de ventana",
      "toolKey": "analisis-de-datos/sqlalchemy"
    },
    {
      "id": "dml",
      "orden": 230,
      "titulo": "INSERT, UPDATE y DELETE",
      "toolKey": "analisis-de-datos/sqlalchemy"
    },
    {
      "id": "consultas-dinamicas",
      "orden": 240,
      "titulo": "Consultas dinámicas y compilación",
      "toolKey": "analisis-de-datos/sqlalchemy"
    },
    {
      "id": "pandas",
      "orden": 250,
      "titulo": "Pandas y SQLAlchemy",
      "toolKey": "analisis-de-datos/sqlalchemy"
    },
    {
      "id": "orm-modelos",
      "orden": 260,
      "titulo": "ORM: modelos y mapeo",
      "toolKey": "analisis-de-datos/sqlalchemy"
    },
    {
      "id": "session",
      "orden": 270,
      "titulo": "Session y consultas ORM",
      "toolKey": "analisis-de-datos/sqlalchemy"
    },
    {
      "id": "orm-persistencia",
      "orden": 280,
      "titulo": "ORM: persistencia y estados",
      "toolKey": "analisis-de-datos/sqlalchemy"
    },
    {
      "id": "orm-relaciones",
      "orden": 290,
      "titulo": "ORM: relaciones",
      "toolKey": "analisis-de-datos/sqlalchemy"
    },
    {
      "id": "orm-carga",
      "orden": 300,
      "titulo": "ORM: carga de relaciones y rendimiento",
      "toolKey": "analisis-de-datos/sqlalchemy"
    },
    {
      "id": "orm-avanzado",
      "orden": 310,
      "titulo": "ORM: atributos y patrones avanzados",
      "toolKey": "analisis-de-datos/sqlalchemy"
    },
    {
      "id": "pool",
      "orden": 320,
      "titulo": "Pool de conexiones y concurrencia",
      "toolKey": "analisis-de-datos/sqlalchemy"
    },
    {
      "id": "rendimiento",
      "orden": 330,
      "titulo": "Rendimiento, eventos y extensiones",
      "toolKey": "analisis-de-datos/sqlalchemy"
    },
    {
      "id": "asyncio",
      "orden": 340,
      "titulo": "SQLAlchemy asyncio",
      "toolKey": "analisis-de-datos/sqlalchemy"
    },
    {
      "id": "alembic",
      "orden": 350,
      "titulo": "Alembic y migraciones",
      "toolKey": "analisis-de-datos/sqlalchemy"
    },
    {
      "id": "etl-pruebas",
      "orden": 360,
      "titulo": "ETL, calidad de datos y pruebas",
      "toolKey": "analisis-de-datos/sqlalchemy"
    },
    {
      "id": "conexion-a-sqlite",
      "orden": 10,
      "titulo": "Conexión a SQLite",
      "toolKey": "analisis-de-datos/sqlite3"
    },
    {
      "id": "ejecutar-sentencias",
      "orden": 20,
      "titulo": "Ejecutar sentencias",
      "toolKey": "analisis-de-datos/sqlite3"
    },
    {
      "id": "parametros-sql",
      "orden": 30,
      "titulo": "Parámetros SQL",
      "toolKey": "analisis-de-datos/sqlite3"
    },
    {
      "id": "recuperar-filas",
      "orden": 40,
      "titulo": "Recuperar filas",
      "toolKey": "analisis-de-datos/sqlite3"
    },
    {
      "id": "metadatos-de-cursor-y-conexion",
      "orden": 50,
      "titulo": "Metadatos de cursor y conexión",
      "toolKey": "analisis-de-datos/sqlite3"
    },
    {
      "id": "crud-y-estructura",
      "orden": 60,
      "titulo": "CRUD y estructura",
      "toolKey": "analisis-de-datos/sqlite3"
    },
    {
      "id": "transacciones",
      "orden": 70,
      "titulo": "Transacciones",
      "toolKey": "analisis-de-datos/sqlite3"
    },
    {
      "id": "tipos-de-datos",
      "orden": 80,
      "titulo": "Tipos de datos",
      "toolKey": "analisis-de-datos/sqlite3"
    },
    {
      "id": "representacion-de-resultados",
      "orden": 90,
      "titulo": "Representación de resultados",
      "toolKey": "analisis-de-datos/sqlite3"
    },
    {
      "id": "adaptadores-y-convertidores",
      "orden": 100,
      "titulo": "Adaptadores y convertidores",
      "toolKey": "analisis-de-datos/sqlite3"
    },
    {
      "id": "errores-y-diagnostico",
      "orden": 110,
      "titulo": "Errores y diagnóstico",
      "toolKey": "analisis-de-datos/sqlite3"
    },
    {
      "id": "inspeccion-y-validacion-de-sqlite",
      "orden": 120,
      "titulo": "Inspección y validación de SQLite",
      "toolKey": "analisis-de-datos/sqlite3"
    },
    {
      "id": "integracion-con-pandas-y-archivos",
      "orden": 130,
      "titulo": "Integración con pandas y archivos",
      "toolKey": "analisis-de-datos/sqlite3"
    },
    {
      "id": "concurrencia-y-rendimiento",
      "orden": 140,
      "titulo": "Concurrencia y rendimiento",
      "toolKey": "analisis-de-datos/sqlite3"
    },
    {
      "id": "copias-y-exportacion-de-bases",
      "orden": 150,
      "titulo": "Copias y exportación de bases",
      "toolKey": "analisis-de-datos/sqlite3"
    },
    {
      "id": "funciones-sql-personalizadas",
      "orden": 160,
      "titulo": "Funciones SQL personalizadas",
      "toolKey": "analisis-de-datos/sqlite3"
    },
    {
      "id": "callbacks-y-control-de-ejecucion",
      "orden": 170,
      "titulo": "Callbacks y control de ejecución",
      "toolKey": "analisis-de-datos/sqlite3"
    },
    {
      "id": "blob-y-acceso-binario",
      "orden": 180,
      "titulo": "BLOB y acceso binario",
      "toolKey": "analisis-de-datos/sqlite3"
    },
    {
      "id": "configuracion-y-extensiones",
      "orden": 190,
      "titulo": "Configuración y extensiones",
      "toolKey": "analisis-de-datos/sqlite3"
    },
    {
      "id": "compatibilidad-y-db-api-2-0",
      "orden": 200,
      "titulo": "Compatibilidad y DB-API 2.0",
      "toolKey": "analisis-de-datos/sqlite3"
    },
    {
      "id": "pruebas-y-flujos-reproducibles",
      "orden": 210,
      "titulo": "Pruebas y flujos reproducibles",
      "toolKey": "analisis-de-datos/sqlite3"
    },
    {
      "id": "entorno-de-trabajo",
      "orden": 10,
      "titulo": "Entorno de trabajo",
      "toolKey": "analisis-de-datos/tableau"
    },
    {
      "id": "conexiones",
      "orden": 20,
      "titulo": "Conexiones",
      "toolKey": "analisis-de-datos/tableau"
    },
    {
      "id": "campos",
      "orden": 30,
      "titulo": "Data pane y campos",
      "toolKey": "analisis-de-datos/tableau"
    },
    {
      "id": "modelo-de-datos",
      "orden": 40,
      "titulo": "Modelo de datos",
      "toolKey": "analisis-de-datos/tableau"
    },
    {
      "id": "campos-calculados",
      "orden": 50,
      "titulo": "Campos calculados",
      "toolKey": "analisis-de-datos/tableau"
    },
    {
      "id": "agregaciones",
      "orden": 60,
      "titulo": "Agregaciones",
      "toolKey": "analisis-de-datos/tableau"
    },
    {
      "id": "nulos-y-logica",
      "orden": 70,
      "titulo": "Nulos y lógica",
      "toolKey": "analisis-de-datos/tableau"
    },
    {
      "id": "funciones-de-texto",
      "orden": 80,
      "titulo": "Funciones de texto",
      "toolKey": "analisis-de-datos/tableau"
    },
    {
      "id": "funciones-numericas",
      "orden": 90,
      "titulo": "Funciones numéricas",
      "toolKey": "analisis-de-datos/tableau"
    },
    {
      "id": "fechas",
      "orden": 100,
      "titulo": "Fechas",
      "toolKey": "analisis-de-datos/tableau"
    },
    {
      "id": "filtros-y-ordenamiento",
      "orden": 110,
      "titulo": "Filtros y ordenamiento",
      "toolKey": "analisis-de-datos/tableau"
    },
    {
      "id": "agrupar-y-segmentar",
      "orden": 120,
      "titulo": "Agrupar y segmentar",
      "toolKey": "analisis-de-datos/tableau"
    },
    {
      "id": "graficos-basicos",
      "orden": 130,
      "titulo": "Gráficos básicos",
      "toolKey": "analisis-de-datos/tableau"
    },
    {
      "id": "graficos-con-varias-medidas",
      "orden": 140,
      "titulo": "Gráficos con varias medidas",
      "toolKey": "analisis-de-datos/tableau"
    },
    {
      "id": "mapas",
      "orden": 150,
      "titulo": "Mapas",
      "toolKey": "analisis-de-datos/tableau"
    },
    {
      "id": "parametros",
      "orden": 160,
      "titulo": "Parámetros",
      "toolKey": "analisis-de-datos/tableau"
    },
    {
      "id": "table-calculations",
      "orden": 170,
      "titulo": "Table calculations",
      "toolKey": "analisis-de-datos/tableau"
    },
    {
      "id": "lod-expressions",
      "orden": 180,
      "titulo": "LOD Expressions",
      "toolKey": "analisis-de-datos/tableau"
    },
    {
      "id": "orden-de-operaciones",
      "orden": 190,
      "titulo": "Orden de operaciones",
      "toolKey": "analisis-de-datos/tableau"
    },
    {
      "id": "metricas-de-negocio",
      "orden": 200,
      "titulo": "Métricas de negocio",
      "toolKey": "analisis-de-datos/tableau"
    },
    {
      "id": "analisis-estadistico",
      "orden": 210,
      "titulo": "Análisis estadístico",
      "toolKey": "analisis-de-datos/tableau"
    },
    {
      "id": "dashboards",
      "orden": 220,
      "titulo": "Dashboards",
      "toolKey": "analisis-de-datos/tableau"
    },
    {
      "id": "acciones-e-interactividad",
      "orden": 230,
      "titulo": "Acciones e interactividad",
      "toolKey": "analisis-de-datos/tableau"
    },
    {
      "id": "validacion-de-datos",
      "orden": 240,
      "titulo": "Validación de datos",
      "toolKey": "analisis-de-datos/tableau"
    },
    {
      "id": "prep-flujos",
      "orden": 250,
      "titulo": "Tableau Prep: flujos",
      "toolKey": "analisis-de-datos/tableau"
    },
    {
      "id": "prep-limpieza",
      "orden": 260,
      "titulo": "Tableau Prep: limpieza",
      "toolKey": "analisis-de-datos/tableau"
    },
    {
      "id": "prep-transformacion",
      "orden": 270,
      "titulo": "Tableau Prep: transformación",
      "toolKey": "analisis-de-datos/tableau"
    },
    {
      "id": "prep-salida",
      "orden": 280,
      "titulo": "Tableau Prep: salida",
      "toolKey": "analisis-de-datos/tableau"
    },
    {
      "id": "archivos-y-publicacion",
      "orden": 290,
      "titulo": "Archivos y publicación",
      "toolKey": "analisis-de-datos/tableau"
    },
    {
      "id": "seguridad-y-gobernanza",
      "orden": 300,
      "titulo": "Seguridad y gobernanza",
      "toolKey": "analisis-de-datos/tableau"
    },
    {
      "id": "rendimiento",
      "orden": 310,
      "titulo": "Rendimiento",
      "toolKey": "analisis-de-datos/tableau"
    },
    {
      "id": "integraciones",
      "orden": 320,
      "titulo": "Integraciones",
      "toolKey": "analisis-de-datos/tableau"
    },
    {
      "id": "introduccion",
      "orden": 1,
      "titulo": "Introducción y entorno",
      "toolKey": "lenguajes/java"
    }
  ],
  "layers": [
    "lenguajes/java/introduccion/definicion"
  ],
  "mounts": [
    {
      "docId": "analisis-de-datos/excel/libro-hojas-y-celdas/archivo",
      "group": "analisis-de-datos/excel/libro-hojas-y-celdas",
      "id": "compartidas/base/archivo",
      "orden": 3
    },
    {
      "docId": "analisis-de-datos/google-sheets/celdas-y-rangos/archivo",
      "group": "analisis-de-datos/google-sheets/celdas-y-rangos",
      "id": "compartidas/base/archivo",
      "orden": 3
    }
  ],
  "shared": [
    {
      "descripcion": "Un archivo es un trabajo guardado con un nombre, como un sobre con su etiqueta.",
      "id": "compartidas/base/archivo",
      "practiceProfileId": false,
      "titulo": "Archivo"
    }
  ],
  "technologies": [
    {
      "areaId": "analisis-de-datos",
      "id": "excel",
      "orden": 10,
      "slot": true,
      "titulo": "Excel"
    },
    {
      "areaId": "analisis-de-datos",
      "id": "google-sheets",
      "orden": 20,
      "slot": true,
      "titulo": "Google Sheets"
    },
    {
      "areaId": "analisis-de-datos",
      "id": "power-query",
      "orden": 20,
      "slot": true,
      "titulo": "Power Query"
    },
    {
      "areaId": "analisis-de-datos",
      "id": "pandas",
      "orden": 40,
      "slot": true,
      "titulo": "Pandas"
    },
    {
      "areaId": "analisis-de-datos",
      "id": "openpyxl",
      "orden": 41,
      "slot": true,
      "titulo": "openpyxl"
    },
    {
      "areaId": "analisis-de-datos",
      "id": "numpy",
      "orden": 50,
      "slot": true,
      "titulo": "NumPy"
    },
    {
      "areaId": "analisis-de-datos",
      "id": "scipy",
      "orden": 51,
      "slot": true,
      "titulo": "SciPy"
    },
    {
      "areaId": "analisis-de-datos",
      "id": "matplotlib",
      "orden": 60,
      "slot": true,
      "titulo": "Matplotlib"
    },
    {
      "areaId": "analisis-de-datos",
      "id": "seaborn",
      "orden": 61,
      "slot": true,
      "titulo": "Seaborn"
    },
    {
      "areaId": "analisis-de-datos",
      "id": "sqlalchemy",
      "orden": 70,
      "slot": true,
      "titulo": "SQLAlchemy"
    },
    {
      "areaId": "analisis-de-datos",
      "id": "sqlite3",
      "orden": 71,
      "slot": true,
      "titulo": "sqlite3"
    },
    {
      "areaId": "analisis-de-datos",
      "id": "mysql-connector-python",
      "orden": 72,
      "slot": true,
      "titulo": "mysql-connector-python"
    },
    {
      "areaId": "analisis-de-datos",
      "id": "psycopg",
      "orden": 73,
      "slot": true,
      "titulo": "psycopg"
    },
    {
      "areaId": "analisis-de-datos",
      "id": "requests",
      "orden": 80,
      "slot": true,
      "titulo": "requests"
    },
    {
      "areaId": "analisis-de-datos",
      "id": "httpx",
      "orden": 81,
      "slot": true,
      "titulo": "httpx"
    },
    {
      "areaId": "analisis-de-datos",
      "id": "json",
      "orden": 82,
      "slot": true,
      "titulo": "json"
    },
    {
      "areaId": "analisis-de-datos",
      "id": "r",
      "orden": 90,
      "slot": true,
      "titulo": "R"
    },
    {
      "areaId": "analisis-de-datos",
      "id": "powerbi",
      "orden": 100,
      "slot": true,
      "titulo": "Power BI"
    },
    {
      "areaId": "analisis-de-datos",
      "id": "tableau",
      "orden": 110,
      "slot": true,
      "titulo": "Tableau"
    },
    {
      "areaId": "analisis-de-datos",
      "id": "dbt",
      "orden": 120,
      "slot": true,
      "titulo": "dbt"
    },
    {
      "areaId": "analisis-de-datos",
      "id": "alteryx",
      "orden": 121,
      "slot": true,
      "titulo": "Alteryx"
    },
    {
      "areaId": "analisis-de-datos",
      "id": "pyspark",
      "orden": 130,
      "slot": true,
      "titulo": "Apache Spark (PySpark)"
    },
    {
      "areaId": "analisis-de-datos",
      "id": "airflow",
      "orden": 140,
      "slot": true,
      "titulo": "Apache Airflow"
    },
    {
      "areaId": "analisis-de-datos",
      "id": "databricks",
      "orden": 150,
      "slot": true,
      "titulo": "Databricks"
    },
    {
      "areaId": "analisis-de-datos",
      "id": "snowflake",
      "orden": 151,
      "slot": true,
      "titulo": "Snowflake"
    }
  ]
},notes};

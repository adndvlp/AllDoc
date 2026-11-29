// Generado desde specs/databricks.md por scripts/prepare-databricks-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/databricks/notebooks-y-desarrollo/definicion",
    "remember": "La sesión y el lenguaje de la celda importan.",
    "examples": [
      {
        "id": "databricks/notebooks-y-desarrollo/definicion/1",
        "title": "Ejecutar una celda de exploración",
        "language": "python",
        "code": "display(spark.table('customers').orderBy('customer_id'))",
        "hint": "",
        "textOutput": "Se muestran los 5 clientes del dataset compartido.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/notebooks-y-desarrollo/magic-commands",
    "remember": "El magic se coloca al principio de la celda.",
    "note": "%sql es sintaxis de notebook, no del editor SQL. Scala y R dependen del compute; %sh no está disponible en todos los entornos.",
    "examples": [
      {
        "id": "databricks/notebooks-y-desarrollo/magic-commands/1",
        "title": "Consultar desde un notebook Python",
        "language": "sql",
        "code": "%sql\nSELECT COUNT(*) AS pedidos FROM orders;",
        "hint": "",
        "textOutput": "Una fila con `pedidos = 8`.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/notebooks-y-desarrollo/widgets-y-parametros",
    "remember": "No concatenes texto de usuario dentro de SQL.",
    "note": "Ejecuta en un notebook compatible con widgets y parameter markers.",
    "examples": [
      {
        "id": "databricks/notebooks-y-desarrollo/widgets-y-parametros/1",
        "title": "Filtrar pedidos por estado",
        "language": "python",
        "code": "dbutils.widgets.dropdown('estado', 'completed', ['completed', 'cancelled'])\nestado = dbutils.widgets.get('estado')\ndisplay(spark.sql('SELECT * FROM orders WHERE status = :estado', args={'estado': estado}))",
        "hint": "",
        "textOutput": "Con completed aparecen 6 pedidos; con cancelled aparecen 2.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/notebooks-y-desarrollo/utilidades-dbutils-y-displayhtml",
    "remember": "No imprimas secretos ni uses HTML de origen no confiable.",
    "examples": [
      {
        "id": "databricks/notebooks-y-desarrollo/utilidades-dbutils-y-displayhtml/1",
        "title": "Mostrar un indicador sencillo",
        "language": "python",
        "code": "displayHTML('<p>Pedidos: 8</p>')",
        "hint": "",
        "textOutput": "El notebook muestra el texto formateado `Pedidos: 8`.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/notebooks-y-desarrollo/workspace-files-volumes-y-dbfs",
    "remember": "Usa Volumes para archivos de datos nuevos.",
    "note": "Requiere el volumen creado y READ VOLUME.",
    "examples": [
      {
        "id": "databricks/notebooks-y-desarrollo/workspace-files-volumes-y-dbfs/1",
        "title": "Listar archivos de práctica",
        "language": "python",
        "code": "catalogo = spark.catalog.currentCatalog()\nruta = f'/Volumes/{catalogo}/alldoc_lab/lab_files'\nprint([f.name for f in dbutils.fs.ls(ruta)])",
        "hint": "",
        "textOutput": "Una lista con los archivos y directorios presentes; puede estar vacía al crear el volumen.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/notebooks-y-desarrollo/dependencias-y-paquetes",
    "remember": "Instalar un paquete no lo convierte automáticamente en dependencia de todos los jobs.",
    "note": "Ejecuta en una celda aparte; si el Runtime lo requiere, reinicia Python antes de importar.",
    "examples": [
      {
        "id": "databricks/notebooks-y-desarrollo/dependencias-y-paquetes/1",
        "title": "Instalar una biblioteca en un notebook",
        "language": "python",
        "code": "%pip install requests==2.32.5",
        "hint": "",
        "textOutput": "La instalación informa éxito si hay acceso al repositorio y la versión está disponible.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/notebooks-y-desarrollo/secrets-y-secret-scopes",
    "remember": "No imprimas el resultado de secrets.get.",
    "note": "El administrador debe crear el scope, la clave y conceder acceso; los nombres son ilustrativos.",
    "examples": [
      {
        "id": "databricks/notebooks-y-desarrollo/secrets-y-secret-scopes/1",
        "title": "Recuperar una credencial autorizada",
        "language": "python",
        "code": "token = dbutils.secrets.get(scope='lab-secrets', key='api-token')",
        "hint": "",
        "textOutput": "`token` contiene la credencial sin mostrarla.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/notebooks-y-desarrollo/git-folders-run-y-ejecucion-de-notebooks",
    "remember": "Usa módulos Python para código reutilizable y Jobs para orquestación.",
    "note": "Crea antes el notebook auxiliar; los cambios de sesión no se comparten como con %run.",
    "examples": [
      {
        "id": "databricks/notebooks-y-desarrollo/git-folders-run-y-ejecucion-de-notebooks/1",
        "title": "Llamar a un notebook auxiliar",
        "language": "python",
        "code": "resultado = dbutils.notebook.run('./resumen', 120, {})\nprint(resultado)",
        "hint": "",
        "textOutput": "Imprime `ok` si el notebook vecino `resumen` termina con `dbutils.notebook.exit('ok')`.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/notebooks-y-desarrollo/databricks-connect-sdk-cli-y-rest",
    "remember": "Connect ejecuta en Databricks; SDK administra recursos.",
    "note": "Instala y configura la CLI actual y autenticación OAuth antes de ejecutar.",
    "examples": [
      {
        "id": "databricks/notebooks-y-desarrollo/databricks-connect-sdk-cli-y-rest/1",
        "title": "Consultar un recurso desde la terminal",
        "language": "bash",
        "code": "databricks current-user me",
        "hint": "",
        "textOutput": "Devuelve información de la identidad autenticada.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  }
];

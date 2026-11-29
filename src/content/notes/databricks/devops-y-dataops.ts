// Generado desde specs/databricks.md por scripts/prepare-databricks-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/databricks/devops-y-dataops/definicion",
    "remember": "El código y configuración deben poder reproducirse sin cambios manuales ocultos.",
    "examples": [
      {
        "id": "databricks/devops-y-dataops/definicion/1",
        "title": "Versionar una transformación",
        "code": "",
        "steps": [
          "Guarda la consulta de lab_gold en un archivo SQL de un Git folder.",
          "Crea una rama y un commit con el cambio.",
          "Revisa el diff antes de integrar."
        ],
        "external": true,
        "hint": "",
        "textOutput": "El cambio queda identificable por commit y puede revisarse.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/devops-y-dataops/git-y-ci-cd",
    "remember": "No despliegues desde una rama sin pruebas ni revisión.",
    "examples": [
      {
        "id": "databricks/devops-y-dataops/git-y-ci-cd/1",
        "title": "Validar una modificación de ventas",
        "code": "",
        "steps": [
          "Abre un pull request que cambia el filtro de ventas.",
          "Ejecuta pruebas de conteo y suma con los datos de práctica.",
          "Bloquea el merge si las pruebas fallan."
        ],
        "external": true,
        "hint": "",
        "textOutput": "El pipeline verifica el cambio antes del despliegue.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/devops-y-dataops/declarative-automation-bundles",
    "remember": "Valida y usa un target no productivo para practicar.",
    "note": "Ejecuta en un proyecto inicializado con `databricks bundle init`, target dev y permisos; revisa recursos antes de desplegar.",
    "examples": [
      {
        "id": "databricks/devops-y-dataops/declarative-automation-bundles/1",
        "title": "Validar y desplegar un bundle de desarrollo",
        "language": "bash",
        "code": "databricks bundle validate -t dev\ndatabricks bundle deploy -t dev",
        "hint": "",
        "textOutput": "La validación comprueba configuración; el despliegue crea o actualiza recursos declarados.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/devops-y-dataops/variables-targets-y-configuracion-yaml",
    "remember": "Separa nombres de entorno de lógica del pipeline.",
    "note": "Fragmento de databricks.yml; reemplaza catálogos por los autorizados. Un bundle funcional añade resources y archivos.",
    "examples": [
      {
        "id": "databricks/devops-y-dataops/variables-targets-y-configuracion-yaml/1",
        "title": "Definir una variable por entorno",
        "language": "yaml",
        "code": "bundle:\n  name: alldoc_lab\nvariables:\n  catalog:\n    default: main\ntargets:\n  dev:\n    mode: development\n    variables:\n      catalog: lab_catalog",
        "hint": "",
        "textOutput": "Configuración con variable catalog=lab_catalog al seleccionar dev.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/devops-y-dataops/terraform-e-infraestructura-como-codigo",
    "remember": "Revisa el plan antes de aplicar; protege el estado.",
    "note": "Requiere proyecto Terraform configurado, provider Databricks y credenciales autorizadas.",
    "examples": [
      {
        "id": "databricks/devops-y-dataops/terraform-e-infraestructura-como-codigo/1",
        "title": "Inspeccionar cambios de infraestructura",
        "language": "bash",
        "code": "terraform init\nterraform plan",
        "hint": "",
        "textOutput": "Plan de recursos por crear, modificar o eliminar; todavía no aplica cambios.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/devops-y-dataops/testing-unit-integration-y-data-quality",
    "remember": "Prueba casos normales, nulos y ausencia de coincidencias.",
    "examples": [
      {
        "id": "databricks/devops-y-dataops/testing-unit-integration-y-data-quality/1",
        "title": "Verificar una métrica conocida",
        "language": "python",
        "code": "d=spark.table('orders').filter(\"status='completed'\")\nassert d.count()==6\nassert d.agg(F.sum('amount')).first()[0]==950",
        "hint": "",
        "textOutput": "Las aserciones pasan con el dataset inicial; fallan si cambia una regla o el origen.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/devops-y-dataops/autenticacion-de-automatizacion-y-sdk",
    "remember": "No reutilices una credencial personal como dependencia de producción.",
    "note": "Instala databricks-sdk y configura autenticación unificada fuera del código.",
    "examples": [
      {
        "id": "databricks/devops-y-dataops/autenticacion-de-automatizacion-y-sdk/1",
        "title": "Listar jobs desde Python",
        "language": "python",
        "code": "from databricks.sdk import WorkspaceClient\nw=WorkspaceClient()\nfor job in w.jobs.list(limit=5):\n    print(job.job_id,job.settings.name)",
        "hint": "",
        "textOutput": "Se muestran IDs y nombres de jobs visibles para la identidad; puede no haber ninguno.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/devops-y-dataops/logging-auditoria-y-observabilidad-de-despliegues",
    "remember": "Registra contexto sin almacenar credenciales ni PII innecesaria.",
    "examples": [
      {
        "id": "databricks/devops-y-dataops/logging-auditoria-y-observabilidad-de-despliegues/1",
        "title": "Registrar una ejecución de laboratorio",
        "language": "python",
        "code": "import logging\nlogging.basicConfig(level=logging.INFO)\nlogging.getLogger('alldoc').warning('pedidos_procesados=%s',spark.table('orders').count())",
        "hint": "",
        "textOutput": "Mensaje de log con pedidos_procesados=8; el formato depende del entorno.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  }
];

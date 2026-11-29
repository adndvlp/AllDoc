// Generado desde specs/alteryx.md por scripts/prepare-alteryx-notes.mjs.
export const alteryxCurriculum = [
  {
    "key": "workflows-y-entorno",
    "label": "Workflows y entorno",
    "children": [
      {
        "id": "analisis-de-datos/alteryx/workflows-y-entorno/definicion",
        "label": "Definición",
        "description": "Designer construye procesos visuales conectando herramientas que reciben, transforman y entregan registros."
      },
      {
        "id": "analisis-de-datos/alteryx/workflows-y-entorno/interfaz-y-anchors",
        "label": "Interfaz y anchors",
        "description": "Canvas contiene las herramientas; Configuration define su comportamiento y Results muestra entradas, salidas y mensajes."
      },
      {
        "id": "analisis-de-datos/alteryx/workflows-y-entorno/archivos-de-alteryx",
        "label": "Archivos de Alteryx",
        "description": "YXMD guarda workflows, YXMC macros, YXWZ aplicaciones analíticas, YXZP paquetes y YXDB datos."
      },
      {
        "id": "analisis-de-datos/alteryx/workflows-y-entorno/etl-elt-y-data-blending",
        "label": "ETL, ELT y data blending",
        "description": "ETL transforma antes de cargar al destino; ELT carga primero y transforma allí. Data blending integra fuentes."
      },
      {
        "id": "analisis-de-datos/alteryx/workflows-y-entorno/documentacion-y-contenedores",
        "label": "Documentación y contenedores",
        "description": "Comment explica etapas; las anotaciones identifican herramientas y Tool Container agrupa partes del canvas."
      }
    ]
  },
  {
    "key": "entrada-y-salida",
    "label": "Entrada y salida",
    "children": [
      {
        "id": "analisis-de-datos/alteryx/entrada-y-salida/definicion",
        "label": "Definición",
        "description": "Las herramientas de entrada leen archivos, tablas o registros manuales; las de salida escriben el resultado."
      },
      {
        "id": "analisis-de-datos/alteryx/entrada-y-salida/text-input",
        "label": "Text Input",
        "description": "Introduce pequeñas tablas directamente en el workflow."
      },
      {
        "id": "analisis-de-datos/alteryx/entrada-y-salida/input-data",
        "label": "Input Data",
        "description": "Lee un archivo o una fuente compatible mediante su configuración de conexión."
      },
      {
        "id": "analisis-de-datos/alteryx/entrada-y-salida/output-data",
        "label": "Output Data",
        "description": "Escribe el flujo en un archivo o tabla."
      },
      {
        "id": "analisis-de-datos/alteryx/entrada-y-salida/browse-y-results",
        "label": "Browse y Results",
        "description": "Permiten examinar datos, tipos y mensajes de ejecución; Browse ofrece inspección más completa según el tipo de dato."
      },
      {
        "id": "analisis-de-datos/alteryx/entrada-y-salida/directory-y-archivos-multiples",
        "label": "Directory y archivos múltiples",
        "description": "Directory lista archivos; un patrón puede restringir la extensión. No lee el contenido de los archivos."
      },
      {
        "id": "analisis-de-datos/alteryx/entrada-y-salida/dynamic-input",
        "label": "Dynamic Input",
        "description": "Lee archivos o fuentes cuya ubicación se determina con los registros de entrada y una plantilla."
      },
      {
        "id": "analisis-de-datos/alteryx/entrada-y-salida/conexiones-sql-y-odbc",
        "label": "Conexiones SQL y ODBC",
        "description": "Input Data puede usar una conexión a una base y leer una tabla o una consulta."
      }
    ]
  },
  {
    "key": "tipos-de-datos-y-select",
    "label": "Tipos de datos y Select",
    "children": [
      {
        "id": "analisis-de-datos/alteryx/tipos-de-datos-y-select/definicion",
        "label": "Definición",
        "description": "Select conserva, descarta, reordena, renombra y cambia tipos de campos."
      },
      {
        "id": "analisis-de-datos/alteryx/tipos-de-datos-y-select/renombrar-y-reordenar",
        "label": "Renombrar y reordenar",
        "description": "Select permite cambiar nombres y orden sin cambiar valores."
      },
      {
        "id": "analisis-de-datos/alteryx/tipos-de-datos-y-select/tipos-y-tamanos",
        "label": "Tipos y tamaños",
        "description": "Int16/32/64 representan enteros, Double números aproximados, Fixed Decimal decimales de precisión definida; String/V_String y WString/V_WString distinguen longitud y codificación."
      },
      {
        "id": "analisis-de-datos/alteryx/tipos-de-datos-y-select/date-datetime-time-y-bool",
        "label": "Date, DateTime, Time y Bool",
        "description": "Los tipos temporales y booleanos permiten interpretar fechas, horas y condiciones de manera consistente."
      },
      {
        "id": "analisis-de-datos/alteryx/tipos-de-datos-y-select/auto-field",
        "label": "Auto Field",
        "description": "Estima tipos y tamaños apropiados a partir de los datos que recibe."
      }
    ]
  },
  {
    "key": "filter-y-logica",
    "label": "Filter y lógica",
    "children": [
      {
        "id": "analisis-de-datos/alteryx/filter-y-logica/definicion",
        "label": "Definición",
        "description": "Filter divide registros según una condición en salida T (verdadero) y F (no verdadero)."
      },
      {
        "id": "analisis-de-datos/alteryx/filter-y-logica/operadores-y-condiciones",
        "label": "Operadores y condiciones",
        "description": "Custom Filter permite comparar campos y valores mediante expresiones."
      },
      {
        "id": "analisis-de-datos/alteryx/filter-y-logica/and-or-y-not",
        "label": "AND, OR y NOT",
        "description": "AND exige todas las condiciones, OR al menos una, NOT invierte una condición lógica."
      },
      {
        "id": "analisis-de-datos/alteryx/filter-y-logica/rangos-y-listas",
        "label": "Rangos y listas",
        "description": "Combina comparaciones para un rango; IN compara con una lista de alternativas."
      },
      {
        "id": "analisis-de-datos/alteryx/filter-y-logica/patrones-de-texto",
        "label": "Patrones de texto",
        "description": "Contains, StartsWith, EndsWith y RegEx permiten filtrar texto según su estructura."
      }
    ]
  },
  {
    "key": "formula-y-expresiones",
    "label": "Formula y expresiones",
    "children": [
      {
        "id": "analisis-de-datos/alteryx/formula-y-expresiones/definicion",
        "label": "Definición",
        "description": "Formula crea o actualiza campos evaluando expresiones por registro."
      },
      {
        "id": "analisis-de-datos/alteryx/formula-y-expresiones/condiciones-if-e-iif",
        "label": "Condiciones IF e IIF",
        "description": "IF THEN ELSEIF ELSE ENDIF permite elegir resultados; IIF expresa una condición y dos alternativas."
      },
      {
        "id": "analisis-de-datos/alteryx/formula-y-expresiones/switch",
        "label": "Switch",
        "description": "Switch compara una expresión con alternativas y devuelve un valor por defecto si no coincide."
      },
      {
        "id": "analisis-de-datos/alteryx/formula-y-expresiones/matematicas-y-redondeo",
        "label": "Matemáticas y redondeo",
        "description": "Abs, Ceil, Floor, Mod, Pow, Sqrt y Round transforman números."
      },
      {
        "id": "analisis-de-datos/alteryx/formula-y-expresiones/division-y-ratios",
        "label": "División y ratios",
        "description": "Una división calcula una proporción; protege los denominadores cero con una condición."
      },
      {
        "id": "analisis-de-datos/alteryx/formula-y-expresiones/conversiones",
        "label": "Conversiones",
        "description": "ToNumber y ToString convierten expresiones; Select también modifica tipos. ToDate y ToDateTime interpretan entradas compatibles."
      },
      {
        "id": "analisis-de-datos/alteryx/formula-y-expresiones/operadores-matematicos",
        "label": "Operadores matemáticos",
        "description": "Formula admite suma, resta, multiplicación, división y funciones matemáticas sobre expresiones numéricas."
      },
      {
        "id": "analisis-de-datos/alteryx/formula-y-expresiones/iif",
        "label": "IIF",
        "description": "IIF recibe condición, valor si es verdadera y valor si es falsa."
      }
    ]
  },
  {
    "key": "funciones-de-texto",
    "label": "Funciones de texto",
    "children": [
      {
        "id": "analisis-de-datos/alteryx/funciones-de-texto/definicion",
        "label": "Definición",
        "description": "Las funciones de texto permiten estandarizar etiquetas, extraer partes y formar cadenas."
      },
      {
        "id": "analisis-de-datos/alteryx/funciones-de-texto/uppercase-y-lowercase",
        "label": "UpperCase y LowerCase",
        "description": "Normalizan la capitalización de una cadena."
      },
      {
        "id": "analisis-de-datos/alteryx/funciones-de-texto/left-right-y-substring",
        "label": "Left, Right y Substring",
        "description": "Extraen partes de cadenas; Substring usa posición inicial desde cero."
      },
      {
        "id": "analisis-de-datos/alteryx/funciones-de-texto/replace-y-length",
        "label": "Replace y Length",
        "description": "Replace sustituye texto literal; Length cuenta caracteres."
      },
      {
        "id": "analisis-de-datos/alteryx/funciones-de-texto/concatenacion",
        "label": "Concatenación",
        "description": "El operador + concatena cadenas; convierte números explícitamente si es necesario."
      },
      {
        "id": "analisis-de-datos/alteryx/funciones-de-texto/regex-en-expresiones",
        "label": "RegEx en expresiones",
        "description": "REGEX_Match comprueba un patrón, REGEX_Replace sustituye coincidencias y REGEX_CountMatches las cuenta."
      },
      {
        "id": "analisis-de-datos/alteryx/funciones-de-texto/contains-startswith-y-endswith",
        "label": "Contains, StartsWith y EndsWith",
        "description": "Estas funciones comprueban si el texto contiene, comienza o termina con una cadena."
      },
      {
        "id": "analisis-de-datos/alteryx/funciones-de-texto/regex-match-y-regex-countmatches",
        "label": "REGEX_Match y REGEX_CountMatches",
        "description": "REGEX_Match valida una expresión y REGEX_CountMatches cuenta coincidencias del patrón."
      }
    ]
  },
  {
    "key": "fechas-y-horas",
    "label": "Fechas y horas",
    "children": [
      {
        "id": "analisis-de-datos/alteryx/fechas-y-horas/definicion",
        "label": "Definición",
        "description": "Las funciones DateTime interpretan, formatean y calculan con fechas."
      },
      {
        "id": "analisis-de-datos/alteryx/fechas-y-horas/datetimeformat",
        "label": "DateTimeFormat",
        "description": "Convierte una fecha a texto según un patrón."
      },
      {
        "id": "analisis-de-datos/alteryx/fechas-y-horas/datetimeyear-month-y-day",
        "label": "DateTimeYear, Month y Day",
        "description": "Extraen componentes de la fecha."
      },
      {
        "id": "analisis-de-datos/alteryx/fechas-y-horas/datetimeadd",
        "label": "DateTimeAdd",
        "description": "Desplaza una fecha por un número de unidades."
      },
      {
        "id": "analisis-de-datos/alteryx/fechas-y-horas/datetimediff",
        "label": "DateTimeDiff",
        "description": "Calcula la diferencia entre dos instantes en una unidad indicada."
      },
      {
        "id": "analisis-de-datos/alteryx/fechas-y-horas/datetime-now-y-datetimenow",
        "label": "DateTime Now y DateTimeNow",
        "description": "La herramienta Date Time Now genera una fila temporal; la función DateTimeNow devuelve la fecha y hora actual en una expresión."
      }
    ]
  },
  {
    "key": "null-y-limpieza",
    "label": "NULL y limpieza",
    "children": [
      {
        "id": "analisis-de-datos/alteryx/null-y-limpieza/definicion",
        "label": "Definición",
        "description": "Null representa ausencia de valor; no es cero ni una cadena vacía."
      },
      {
        "id": "analisis-de-datos/alteryx/null-y-limpieza/isempty-e-isnull",
        "label": "IsEmpty e IsNull",
        "description": "IsNull comprueba ausencia; IsEmpty permite comprobar cadenas vacías o nulas."
      },
      {
        "id": "analisis-de-datos/alteryx/null-y-limpieza/reemplazar-nulos",
        "label": "Reemplazar nulos",
        "description": "IF IsNull permite asignar un valor alternativo conservando los demás."
      },
      {
        "id": "analisis-de-datos/alteryx/null-y-limpieza/data-cleansing-y-data-cleanse-pro",
        "label": "Data Cleansing y Data Cleanse Pro",
        "description": "Aplican transformaciones de limpieza a campos seleccionados, como eliminar espacios y tratar valores ausentes."
      },
      {
        "id": "analisis-de-datos/alteryx/null-y-limpieza/imputation",
        "label": "Imputation",
        "description": "Sustituye valores faltantes mediante una estrategia estadística o constante."
      }
    ]
  },
  {
    "key": "sort-sample-y-record-id",
    "label": "Sort, Sample y Record ID",
    "children": [
      {
        "id": "analisis-de-datos/alteryx/sort-sample-y-record-id/definicion",
        "label": "Definición",
        "description": "Sort ordena filas; Sample reduce su cantidad; Record ID añade identificadores secuenciales."
      },
      {
        "id": "analisis-de-datos/alteryx/sort-sample-y-record-id/sort-por-varios-campos",
        "label": "Sort por varios campos",
        "description": "Ordena por el primer campo y usa los siguientes para desempatar."
      },
      {
        "id": "analisis-de-datos/alteryx/sort-sample-y-record-id/sample-y-select-records",
        "label": "Sample y Select Records",
        "description": "Sample toma primeras, últimas o ciertas proporciones de filas; Select Records selecciona rangos por posición."
      },
      {
        "id": "analisis-de-datos/alteryx/sort-sample-y-record-id/random-sample",
        "label": "Random % Sample",
        "description": "Selecciona una muestra aleatoria según cantidad o porcentaje configurado."
      },
      {
        "id": "analisis-de-datos/alteryx/sort-sample-y-record-id/record-id",
        "label": "Record ID",
        "description": "Añade un número secuencial a cada fila en el orden recibido."
      },
      {
        "id": "analisis-de-datos/alteryx/sort-sample-y-record-id/tile-y-multi-field-binning",
        "label": "Tile y Multi-Field Binning",
        "description": "Tile divide filas en grupos; Multi-Field Binning crea intervalos para campos numéricos."
      }
    ]
  },
  {
    "key": "unique-y-duplicados",
    "label": "Unique y duplicados",
    "children": [
      {
        "id": "analisis-de-datos/alteryx/unique-y-duplicados/definicion",
        "label": "Definición",
        "description": "Unique divide la primera aparición de cada clave (U) y sus repeticiones (D)."
      },
      {
        "id": "analisis-de-datos/alteryx/unique-y-duplicados/duplicados-por-varios-campos",
        "label": "Duplicados por varios campos",
        "description": "La clave puede ser una combinación de columnas."
      },
      {
        "id": "analisis-de-datos/alteryx/unique-y-duplicados/conservar-el-mas-reciente",
        "label": "Conservar el más reciente",
        "description": "Sort antes de Unique controla cuál aparición se conserva."
      }
    ]
  },
  {
    "key": "summarize-y-agregaciones",
    "label": "Summarize y agregaciones",
    "children": [
      {
        "id": "analisis-de-datos/alteryx/summarize-y-agregaciones/definicion",
        "label": "Definición",
        "description": "Summarize reduce registros a resultados agregados; Group By define los grupos."
      },
      {
        "id": "analisis-de-datos/alteryx/summarize-y-agregaciones/count-y-count-records",
        "label": "Count y Count Records",
        "description": "Count cuenta registros en Summarize; Count Records devuelve el tamaño del flujo, incluso cuando no contiene filas."
      },
      {
        "id": "analisis-de-datos/alteryx/summarize-y-agregaciones/count-distinct-y-count-non-null",
        "label": "Count Distinct y Count Non Null",
        "description": "Count Distinct cuenta valores distintos; Count Non Null ignora nulos. Para contar valores distintos sin nulos usa Count Distinct Non Null cuando esté disponible."
      },
      {
        "id": "analisis-de-datos/alteryx/summarize-y-agregaciones/sum-average-min-y-max",
        "label": "Sum, Average, Min y Max",
        "description": "Calculan suma, media y extremos de un campo numérico dentro de cada grupo."
      },
      {
        "id": "analisis-de-datos/alteryx/summarize-y-agregaciones/median-percentile-y-mode",
        "label": "Median, Percentile y Mode",
        "description": "Mediana y percentiles describen posiciones de la distribución; moda es el valor más frecuente."
      },
      {
        "id": "analisis-de-datos/alteryx/summarize-y-agregaciones/varianza-y-desviacion-estandar",
        "label": "Varianza y desviación estándar",
        "description": "Miden dispersión; el cálculo puede usar una fórmula muestral o poblacional según la herramienta."
      },
      {
        "id": "analisis-de-datos/alteryx/summarize-y-agregaciones/concatenate",
        "label": "Concatenate",
        "description": "Summarize combina texto de varias filas usando separador configurable."
      },
      {
        "id": "analisis-de-datos/alteryx/summarize-y-agregaciones/group-by-y-varios-campos",
        "label": "Group By y varios campos",
        "description": "Cada combinación distinta de campos agrupados produce una fila."
      },
      {
        "id": "analisis-de-datos/alteryx/summarize-y-agregaciones/filtrar-agregados",
        "label": "Filtrar agregados",
        "description": "Filter después de Summarize equivale a la lógica de HAVING en SQL."
      },
      {
        "id": "analisis-de-datos/alteryx/summarize-y-agregaciones/weighted-average",
        "label": "Weighted Average",
        "description": "Calcula una media que da peso distinto a cada registro."
      }
    ]
  },
  {
    "key": "join-y-relaciones",
    "label": "Join y relaciones",
    "children": [
      {
        "id": "analisis-de-datos/alteryx/join-y-relaciones/definicion",
        "label": "Definición",
        "description": "Join combina registros de dos entradas usando campos o posiciones; produce L (solo izquierda), J (coincidencias) y R (solo derecha)."
      },
      {
        "id": "analisis-de-datos/alteryx/join-y-relaciones/join-por-varios-campos",
        "label": "Join por varios campos",
        "description": "Cada par de campos configurado forma parte de la clave de coincidencia."
      },
      {
        "id": "analisis-de-datos/alteryx/join-y-relaciones/left-right-y-full-outer-join",
        "label": "LEFT, RIGHT y FULL OUTER JOIN",
        "description": "Se reconstruyen con Union de los anchors correspondientes, alineando campos por nombre."
      },
      {
        "id": "analisis-de-datos/alteryx/join-y-relaciones/anti-join",
        "label": "Anti-join",
        "description": "Las salidas L y R identifican registros sin coincidencia."
      },
      {
        "id": "analisis-de-datos/alteryx/join-y-relaciones/cardinalidad-y-multiplicacion-de-filas",
        "label": "Cardinalidad y multiplicación de filas",
        "description": "Un join uno-a-muchos repite la fila del lado uno; muchos-a-muchos multiplica coincidencias."
      },
      {
        "id": "analisis-de-datos/alteryx/join-y-relaciones/self-join",
        "label": "Self join",
        "description": "Conecta dos copias de la misma fuente para relacionar filas consigo mismas."
      },
      {
        "id": "analisis-de-datos/alteryx/join-y-relaciones/join-multiple",
        "label": "Join Multiple",
        "description": "Relaciona tres o más entradas mediante campos comunes."
      }
    ]
  },
  {
    "key": "union-y-otras-combinaciones",
    "label": "Union y otras combinaciones",
    "children": [
      {
        "id": "analisis-de-datos/alteryx/union-y-otras-combinaciones/definicion",
        "label": "Definición",
        "description": "Union apila registros de varias entradas; no une por claves como Join."
      },
      {
        "id": "analisis-de-datos/alteryx/union-y-otras-combinaciones/union-por-nombre-y-posicion",
        "label": "Union por nombre y posición",
        "description": "Por nombre alinea campos iguales; por posición alinea según su orden."
      },
      {
        "id": "analisis-de-datos/alteryx/union-y-otras-combinaciones/append-fields",
        "label": "Append Fields",
        "description": "Agrega todas las combinaciones entre registros Target y Source (producto cartesiano)."
      },
      {
        "id": "analisis-de-datos/alteryx/union-y-otras-combinaciones/find-replace",
        "label": "Find Replace",
        "description": "Busca valores de una entrada en una tabla de referencia para sustituir texto o anexar campos."
      },
      {
        "id": "analisis-de-datos/alteryx/union-y-otras-combinaciones/fuzzy-match",
        "label": "Fuzzy Match",
        "description": "Detecta coincidencias textuales aproximadas con reglas y umbrales configurables."
      },
      {
        "id": "analisis-de-datos/alteryx/union-y-otras-combinaciones/make-group",
        "label": "Make Group",
        "description": "Agrupa IDs conectados por relaciones de pares, por ejemplo resultados de Fuzzy Match."
      }
    ]
  },
  {
    "key": "parse-y-estructuras-anidadas",
    "label": "Parse y estructuras anidadas",
    "children": [
      {
        "id": "analisis-de-datos/alteryx/parse-y-estructuras-anidadas/definicion",
        "label": "Definición",
        "description": "Las herramientas Parse convierten texto o estructuras serializadas en campos utilizables."
      },
      {
        "id": "analisis-de-datos/alteryx/parse-y-estructuras-anidadas/text-to-columns",
        "label": "Text To Columns",
        "description": "Divide texto por delimitadores en columnas o en filas."
      },
      {
        "id": "analisis-de-datos/alteryx/parse-y-estructuras-anidadas/regex-tool",
        "label": "RegEx Tool",
        "description": "Permite analizar, reemplazar, validar o tokenizar patrones."
      },
      {
        "id": "analisis-de-datos/alteryx/parse-y-estructuras-anidadas/datetime-tool",
        "label": "DateTime Tool",
        "description": "Convierte texto a fecha/hora o fecha/hora a texto según formato seleccionado."
      },
      {
        "id": "analisis-de-datos/alteryx/parse-y-estructuras-anidadas/json-parse-y-json-build",
        "label": "JSON Parse y JSON Build",
        "description": "JSON Parse descompone texto JSON; JSON Build reconstruye estructuras desde nombres/rutas y valores compatibles."
      },
      {
        "id": "analisis-de-datos/alteryx/parse-y-estructuras-anidadas/xml-parse",
        "label": "XML Parse",
        "description": "Extrae elementos y atributos del XML configurado."
      }
    ]
  },
  {
    "key": "transformacion-de-forma",
    "label": "Transformación de forma",
    "children": [
      {
        "id": "analisis-de-datos/alteryx/transformacion-de-forma/definicion",
        "label": "Definición",
        "description": "Cross Tab y Transpose modifican la forma de una tabla sin representar por sí mismos nuevos hechos."
      },
      {
        "id": "analisis-de-datos/alteryx/transformacion-de-forma/transpose",
        "label": "Transpose",
        "description": "Conserva campos clave y convierte columnas de datos en pares Name/Value."
      },
      {
        "id": "analisis-de-datos/alteryx/transformacion-de-forma/cross-tab",
        "label": "Cross Tab",
        "description": "Crea columnas a partir de los valores distintos de un campo."
      },
      {
        "id": "analisis-de-datos/alteryx/transformacion-de-forma/arrange-y-make-columns",
        "label": "Arrange y Make Columns",
        "description": "Arrange reorganiza conjuntos de campos repetidos; Make Columns distribuye filas en varias columnas."
      }
    ]
  },
  {
    "key": "calculos-entre-filas-y-ventanas",
    "label": "Cálculos entre filas y ventanas",
    "children": [
      {
        "id": "analisis-de-datos/alteryx/calculos-entre-filas-y-ventanas/definicion",
        "label": "Definición",
        "description": "Multi-Row Formula, Running Total y Rank permiten cálculos que dependen de otras filas sin perder el detalle."
      },
      {
        "id": "analisis-de-datos/alteryx/calculos-entre-filas-y-ventanas/multi-row-formula-y-lag",
        "label": "Multi-Row Formula y LAG",
        "description": "Las referencias [Row-1:campo] y [Row+1:campo] acceden a filas vecinas."
      },
      {
        "id": "analisis-de-datos/alteryx/calculos-entre-filas-y-ventanas/grupos-y-numeracion",
        "label": "Grupos y numeración",
        "description": "Group By en Multi-Row Formula o Running Total reinicia cálculos por grupo; Record ID numera globalmente."
      },
      {
        "id": "analisis-de-datos/alteryx/calculos-entre-filas-y-ventanas/running-total",
        "label": "Running Total",
        "description": "Suma progresivamente valores en el orden de entrada."
      },
      {
        "id": "analisis-de-datos/alteryx/calculos-entre-filas-y-ventanas/rank-y-dense-rank",
        "label": "Rank y Dense Rank",
        "description": "Rank permite puestos con saltos por empate; Dense Ranking enumera niveles sin saltos. Ordinal Ranking asigna posiciones individuales."
      },
      {
        "id": "analisis-de-datos/alteryx/calculos-entre-filas-y-ventanas/promedio-movil-y-lead",
        "label": "Promedio móvil y LEAD",
        "description": "Multi-Row Formula puede usar varias filas vecinas, por ejemplo para promedios móviles o el valor siguiente."
      },
      {
        "id": "analisis-de-datos/alteryx/calculos-entre-filas-y-ventanas/multi-field-formula",
        "label": "Multi-Field Formula",
        "description": "Aplica una expresión a varios campos seleccionados usando [_CurrentField_]."
      },
      {
        "id": "analisis-de-datos/alteryx/calculos-entre-filas-y-ventanas/generate-rows",
        "label": "Generate Rows",
        "description": "Crea una secuencia aplicando inicialización, condición y actualización."
      },
      {
        "id": "analisis-de-datos/alteryx/calculos-entre-filas-y-ventanas/lead-y-comparacion-futura",
        "label": "LEAD y comparación futura",
        "description": "Multi-Row Formula accede a la fila siguiente mediante Row+1."
      }
    ]
  },
  {
    "key": "calidad-de-datos-y-pruebas",
    "label": "Calidad de datos y pruebas",
    "children": [
      {
        "id": "analisis-de-datos/alteryx/calidad-de-datos-y-pruebas/definicion",
        "label": "Definición",
        "description": "Valida valores, esquema, unicidad, integridad y conciliación antes de entregar datos."
      },
      {
        "id": "analisis-de-datos/alteryx/calidad-de-datos-y-pruebas/field-info-y-esquema",
        "label": "Field Info y esquema",
        "description": "Field Info devuelve metadatos como nombre, tipo y tamaño de campos."
      },
      {
        "id": "analisis-de-datos/alteryx/calidad-de-datos-y-pruebas/basic-data-profile-y-field-summary",
        "label": "Basic Data Profile y Field Summary",
        "description": "Describen distribución, valores faltantes y características de los campos."
      },
      {
        "id": "analisis-de-datos/alteryx/calidad-de-datos-y-pruebas/validacion-y-registros-rechazados",
        "label": "Validación y registros rechazados",
        "description": "Filter separa filas válidas e inválidas usando reglas explícitas."
      },
      {
        "id": "analisis-de-datos/alteryx/calidad-de-datos-y-pruebas/test-message-y-expect-equals",
        "label": "Test, Message y Expect Equals",
        "description": "Test comprueba condiciones, Message emite avisos/errores y Expect Equals compara valores o resultados de prueba según configuración."
      },
      {
        "id": "analisis-de-datos/alteryx/calidad-de-datos-y-pruebas/conciliacion-y-outliers",
        "label": "Conciliación y outliers",
        "description": "Conciliar compara totales o claves entre fuentes; un outlier es una observación fuera de un criterio definido."
      }
    ]
  },
  {
    "key": "metricas-de-negocio",
    "label": "Métricas de negocio",
    "children": [
      {
        "id": "analisis-de-datos/alteryx/metricas-de-negocio/definicion",
        "label": "Definición",
        "description": "Una métrica combina reglas de negocio, granularidad, filtros y cálculos para responder una pregunta."
      },
      {
        "id": "analisis-de-datos/alteryx/metricas-de-negocio/tasas-y-porcentajes",
        "label": "Tasas y porcentajes",
        "description": "Un porcentaje divide un subconjunto por una población comparable."
      },
      {
        "id": "analisis-de-datos/alteryx/metricas-de-negocio/segmentacion-y-top-n",
        "label": "Segmentación y top N",
        "description": "Clasifica entidades según agregados y selecciona los mejores según un criterio."
      },
      {
        "id": "analisis-de-datos/alteryx/metricas-de-negocio/comparacion-temporal",
        "label": "Comparación temporal",
        "description": "Agrupa por periodo y compara con el periodo anterior usando Multi-Row Formula."
      },
      {
        "id": "analisis-de-datos/alteryx/metricas-de-negocio/cohortes-y-retencion",
        "label": "Cohortes y retención",
        "description": "Una cohorte agrupa entidades por fecha de inicio; retención mide cuántas regresan en un periodo posterior."
      },
      {
        "id": "analisis-de-datos/alteryx/metricas-de-negocio/churn-y-funnel",
        "label": "Churn y funnel",
        "description": "Churn mide pérdida bajo una definición de inactividad; funnel mide avance entre etapas con población y periodo coherentes."
      },
      {
        "id": "analisis-de-datos/alteryx/metricas-de-negocio/inventario-y-conciliacion-financiera",
        "label": "Inventario y conciliación financiera",
        "description": "Analiza movimientos, existencias y diferencias entre fuentes a una granularidad definida."
      },
      {
        "id": "analisis-de-datos/alteryx/metricas-de-negocio/fecha-de-primera-compra-y-antiguedad",
        "label": "Fecha de primera compra y antigüedad",
        "description": "La primera compra por cliente se calcula con Min de la fecha; DateTimeDiff calcula días respecto al alta."
      }
    ]
  },
  {
    "key": "procesamiento-dinamico",
    "label": "Procesamiento dinámico",
    "children": [
      {
        "id": "analisis-de-datos/alteryx/procesamiento-dinamico/definicion",
        "label": "Definición",
        "description": "Las herramientas dinámicas adaptan el proceso al contenido o metadatos de entrada."
      },
      {
        "id": "analisis-de-datos/alteryx/procesamiento-dinamico/dynamic-rename",
        "label": "Dynamic Rename",
        "description": "Cambia nombres de campos usando fórmulas, primeras filas o una referencia, según modo."
      },
      {
        "id": "analisis-de-datos/alteryx/procesamiento-dinamico/dynamic-select",
        "label": "Dynamic Select",
        "description": "Selecciona campos según tipo o condición sobre metadatos."
      },
      {
        "id": "analisis-de-datos/alteryx/procesamiento-dinamico/dynamic-replace",
        "label": "Dynamic Replace",
        "description": "Evalúa reglas de reemplazo recibidas desde otra entrada para actualizar campos dinámicamente."
      }
    ]
  },
  {
    "key": "control-de-ejecucion-y-depuracion",
    "label": "Control de ejecución y depuración",
    "children": [
      {
        "id": "analisis-de-datos/alteryx/control-de-ejecucion-y-depuracion/definicion",
        "label": "Definición",
        "description": "Los mecanismos de control organizan cuándo o si se ejecutan ramas del workflow."
      },
      {
        "id": "analisis-de-datos/alteryx/control-de-ejecucion-y-depuracion/block-until-done",
        "label": "Block Until Done",
        "description": "Entrega datos por sus anchors numerados en secuencia para controlar etapas posteriores dentro de sus límites."
      },
      {
        "id": "analisis-de-datos/alteryx/control-de-ejecucion-y-depuracion/control-container",
        "label": "Control Container",
        "description": "Controla ejecución de grupos de herramientas mediante conexiones de control y señales de finalización."
      },
      {
        "id": "analisis-de-datos/alteryx/control-de-ejecucion-y-depuracion/detour-y-detour-end",
        "label": "Detour y Detour End",
        "description": "Permiten elegir entre rutas alternativas y reunir la ruta activa."
      },
      {
        "id": "analisis-de-datos/alteryx/control-de-ejecucion-y-depuracion/throttle-y-runner",
        "label": "Throttle y Runner",
        "description": "Throttle limita flujo de registros; Runner invoca otro workflow cuando está disponible."
      },
      {
        "id": "analisis-de-datos/alteryx/control-de-ejecucion-y-depuracion/workflow-configuration-constants-y-events",
        "label": "Workflow Configuration, Constants y Events",
        "description": "Runtime configura motor y recursos; constants permiten reutilizar valores; events reaccionan a momentos de ejecución."
      }
    ]
  },
  {
    "key": "macros",
    "label": "Macros",
    "children": [
      {
        "id": "analisis-de-datos/alteryx/macros/definicion",
        "label": "Definición",
        "description": "Una macro empaqueta un workflow como herramienta reutilizable, almacenada en YXMC."
      },
      {
        "id": "analisis-de-datos/alteryx/macros/macro-input-y-macro-output",
        "label": "Macro Input y Macro Output",
        "description": "Definen los anchors de datos de una macro."
      },
      {
        "id": "analisis-de-datos/alteryx/macros/control-parameter-y-action",
        "label": "Control Parameter y Action",
        "description": "Control Parameter proporciona el valor para cada ejecución de una Batch Macro; Action actualiza una configuración interna."
      },
      {
        "id": "analisis-de-datos/alteryx/macros/batch-macro",
        "label": "Batch Macro",
        "description": "Repite un proceso para cada registro de control y reúne salidas de las ejecuciones."
      },
      {
        "id": "analisis-de-datos/alteryx/macros/iterative-macro",
        "label": "Iterative Macro",
        "description": "Realimenta una salida como entrada hasta cumplir la condición de parada o el límite de iteraciones."
      }
    ]
  },
  {
    "key": "analytic-apps-e-interfaz",
    "label": "Analytic Apps e interfaz",
    "children": [
      {
        "id": "analisis-de-datos/alteryx/analytic-apps-e-interfaz/definicion",
        "label": "Definición",
        "description": "Una Analytic App permite ejecutar un flujo con parámetros elegidos por el usuario sin editar el canvas."
      },
      {
        "id": "analisis-de-datos/alteryx/analytic-apps-e-interfaz/drop-down-y-list-box",
        "label": "Drop Down y List Box",
        "description": "Drop Down selecciona un valor; List Box permite seleccionar varios."
      },
      {
        "id": "analisis-de-datos/alteryx/analytic-apps-e-interfaz/text-box-numeric-up-down-y-date",
        "label": "Text Box, Numeric Up Down y Date",
        "description": "Recogen texto, números y fechas para parametrizar herramientas."
      },
      {
        "id": "analisis-de-datos/alteryx/analytic-apps-e-interfaz/file-browse-y-folder-browse",
        "label": "File Browse y Folder Browse",
        "description": "Permiten elegir un archivo o una carpeta desde la interfaz."
      },
      {
        "id": "analisis-de-datos/alteryx/analytic-apps-e-interfaz/condition-y-error-message",
        "label": "Condition y Error Message",
        "description": "Condition evalúa preguntas de interfaz y Error Message puede impedir la ejecución ante parámetros inválidos."
      },
      {
        "id": "analisis-de-datos/alteryx/analytic-apps-e-interfaz/interface-designer",
        "label": "Interface Designer",
        "description": "Configura presentación, propiedades, pruebas y opciones de salida de apps y macros."
      },
      {
        "id": "analisis-de-datos/alteryx/analytic-apps-e-interfaz/check-box-radio-button-y-tree",
        "label": "Check Box, Radio Button y Tree",
        "description": "Recogen selecciones booleanas, exclusivas o jerárquicas según el control."
      }
    ]
  },
  {
    "key": "bases-de-datos-e-in-database",
    "label": "Bases de datos e In-Database",
    "children": [
      {
        "id": "analisis-de-datos/alteryx/bases-de-datos-e-in-database/definicion",
        "label": "Definición",
        "description": "Las herramientas In-DB construyen operaciones que se ejecutan en una base compatible en vez de extraer todos los datos a Designer."
      },
      {
        "id": "analisis-de-datos/alteryx/bases-de-datos-e-in-database/connect-in-db-y-browse-in-db",
        "label": "Connect In-DB y Browse In-DB",
        "description": "Connect In-DB establece conexión y selecciona tabla o consulta; Browse In-DB permite examinar una muestra."
      },
      {
        "id": "analisis-de-datos/alteryx/bases-de-datos-e-in-database/filter-select-y-formula-in-db",
        "label": "Filter, Select y Formula In-DB",
        "description": "Filtran, proyectan o calculan campos mediante expresiones compatibles con el motor remoto."
      },
      {
        "id": "analisis-de-datos/alteryx/bases-de-datos-e-in-database/join-union-y-summarize-in-db",
        "label": "Join, Union y Summarize In-DB",
        "description": "Realizan combinación y agregación dentro de la base."
      },
      {
        "id": "analisis-de-datos/alteryx/bases-de-datos-e-in-database/data-stream-in-y-out",
        "label": "Data Stream In y Out",
        "description": "Stream In introduce datos locales en una conexión In-DB; Stream Out trae resultados al flujo local."
      },
      {
        "id": "analisis-de-datos/alteryx/bases-de-datos-e-in-database/write-data-in-db",
        "label": "Write Data In-DB",
        "description": "Escribe resultados en una tabla del motor remoto."
      },
      {
        "id": "analisis-de-datos/alteryx/bases-de-datos-e-in-database/dynamic-input-y-output-in-db",
        "label": "Dynamic Input y Output In-DB",
        "description": "Dynamic Input In-DB crea flujo a partir de información de conexión/consulta; Dynamic Output In-DB devuelve datos de conexión o SQL asociado."
      },
      {
        "id": "analisis-de-datos/alteryx/bases-de-datos-e-in-database/dcm-y-credenciales",
        "label": "DCM y credenciales",
        "description": "Data Connection Manager separa fuentes, credenciales y conexiones reutilizables."
      }
    ]
  },
  {
    "key": "integraciones-y-desarrollo",
    "label": "Integraciones y desarrollo",
    "children": [
      {
        "id": "analisis-de-datos/alteryx/integraciones-y-desarrollo/definicion",
        "label": "Definición",
        "description": "Los conectores, herramientas de código y APIs amplían las fuentes y operaciones de un workflow."
      },
      {
        "id": "analisis-de-datos/alteryx/integraciones-y-desarrollo/download-y-apis-http",
        "label": "Download y APIs HTTP",
        "description": "Download realiza peticiones HTTP usando URLs de entrada y devuelve respuesta y metadatos."
      },
      {
        "id": "analisis-de-datos/alteryx/integraciones-y-desarrollo/python-tool",
        "label": "Python Tool",
        "description": "Ejecuta Python en el entorno de Designer y permite leer y escribir anchors con Alteryx.read y Alteryx.write."
      },
      {
        "id": "analisis-de-datos/alteryx/integraciones-y-desarrollo/r-tool",
        "label": "R Tool",
        "description": "Ejecuta R sobre datos entrantes y devuelve resultados al flujo."
      },
      {
        "id": "analisis-de-datos/alteryx/integraciones-y-desarrollo/run-command",
        "label": "Run Command",
        "description": "Invoca un proceso externo con parámetros configurados."
      },
      {
        "id": "analisis-de-datos/alteryx/integraciones-y-desarrollo/blob-input-output-convert-y-base64",
        "label": "Blob Input, Output, Convert y Base64",
        "description": "Manipulan archivos binarios y sus representaciones codificadas."
      },
      {
        "id": "analisis-de-datos/alteryx/integraciones-y-desarrollo/json-schema",
        "label": "JSON Schema",
        "description": "Valida estructuras JSON contra un esquema definido."
      },
      {
        "id": "analisis-de-datos/alteryx/integraciones-y-desarrollo/sdk-xml-y-versionado",
        "label": "SDK, XML y versionado",
        "description": "SDK permite crear herramientas personalizadas; XML View muestra configuración de workflows, útil para inspección y control de versiones."
      },
      {
        "id": "analisis-de-datos/alteryx/integraciones-y-desarrollo/api-output-y-server-api-tool",
        "label": "API Output y Server API Tool",
        "description": "API Output entrega datos al consumidor de una ejecución mediante API compatible; Server API Tool facilita llamadas a Server."
      },
      {
        "id": "analisis-de-datos/alteryx/integraciones-y-desarrollo/jupyter-flow-y-apache-spark-code",
        "label": "Jupyter Flow y Apache Spark Code",
        "description": "Permiten extender procesos con notebooks o Spark en entornos que ofrecen esas herramientas."
      }
    ]
  },
  {
    "key": "conectores-empresariales",
    "label": "Conectores empresariales",
    "children": [
      {
        "id": "analisis-de-datos/alteryx/conectores-empresariales/definicion",
        "label": "Definición",
        "description": "Los conectores específicos leen o publican datos en servicios externos con mecanismos de autenticación propios."
      },
      {
        "id": "analisis-de-datos/alteryx/conectores-empresariales/almacenamiento-cloud",
        "label": "Almacenamiento cloud",
        "description": "Amazon S3, Azure Data Lake, Google Drive, Google Sheets, Box, Dropbox, OneDrive y SharePoint Files ofrecen conectores de archivos o tablas según servicio."
      },
      {
        "id": "analisis-de-datos/alteryx/conectores-empresariales/crm-y-gestion-empresarial",
        "label": "CRM y gestión empresarial",
        "description": "Salesforce, Dynamics CRM, Dataverse, ServiceNow, Anaplan y SharePoint List permiten acceder a entidades compatibles."
      },
      {
        "id": "analisis-de-datos/alteryx/conectores-empresariales/marketing-y-analitica-digital",
        "label": "Marketing y analítica digital",
        "description": "Google Analytics 4, Adobe Analytics y Marketo ofrecen datos de actividad, campañas o leads."
      },
      {
        "id": "analisis-de-datos/alteryx/conectores-empresariales/bi-y-almacenes-de-datos",
        "label": "BI y almacenes de datos",
        "description": "Power BI Output, Tableau Output/Publish to Tableau Server, BigQuery Input/Output y MongoDB Input/Output integran destinos o fuentes concretas."
      },
      {
        "id": "analisis-de-datos/alteryx/conectores-empresariales/automatizacion-externa",
        "label": "Automatización externa",
        "description": "Power Automate y Automation Anywhere 360 integran procesos autorizados en sus plataformas."
      }
    ]
  },
  {
    "key": "reporting",
    "label": "Reporting",
    "children": [
      {
        "id": "analisis-de-datos/alteryx/reporting/definicion",
        "label": "Definición",
        "description": "Las herramientas Reporting generan fragmentos de informe que se combinan y exportan con Render."
      },
      {
        "id": "analisis-de-datos/alteryx/reporting/table-y-report-text",
        "label": "Table y Report Text",
        "description": "Table transforma datos en una tabla de reporte; Report Text genera texto y puede incorporar campos."
      },
      {
        "id": "analisis-de-datos/alteryx/reporting/interactive-chart",
        "label": "Interactive Chart",
        "description": "Construye gráficos sobre datos seleccionados."
      },
      {
        "id": "analisis-de-datos/alteryx/reporting/layout-header-footer-e-image",
        "label": "Layout, Header, Footer e Image",
        "description": "Layout reúne fragmentos; Header/Footer e Image añaden elementos de presentación."
      },
      {
        "id": "analisis-de-datos/alteryx/reporting/render-y-email",
        "label": "Render y Email",
        "description": "Render convierte fragmentos en archivos; Email envía mensajes e informes mediante configuración autorizada."
      },
      {
        "id": "analisis-de-datos/alteryx/reporting/report-map",
        "label": "Report Map",
        "description": "Genera mapas para reportes usando objetos espaciales y capas."
      },
      {
        "id": "analisis-de-datos/alteryx/reporting/overlay-y-leyendas",
        "label": "Overlay y leyendas",
        "description": "Overlay combina capas de presentación; Map Legend Builder y Map Legend Splitter construyen o separan leyendas de mapas."
      }
    ]
  },
  {
    "key": "estadistica-y-exploracion",
    "label": "Estadística y exploración",
    "children": [
      {
        "id": "analisis-de-datos/alteryx/estadistica-y-exploracion/definicion",
        "label": "Definición",
        "description": "Data Investigation resume patrones, relaciones y distribuciones antes de ajustar modelos."
      },
      {
        "id": "analisis-de-datos/alteryx/estadistica-y-exploracion/distribuciones-y-graficos",
        "label": "Distribuciones y gráficos",
        "description": "Frequency Table, Histogram, Box/Violin Plot según herramientas disponibles y Field Summary ayudan a identificar dispersión."
      },
      {
        "id": "analisis-de-datos/alteryx/estadistica-y-exploracion/association-analysis-y-correlacion",
        "label": "Association Analysis y correlación",
        "description": "Pearson mide asociación lineal, Spearman asociación por rangos; Association Analysis explora relaciones."
      },
      {
        "id": "analisis-de-datos/alteryx/estadistica-y-exploracion/contingency-table-y-test-of-means",
        "label": "Contingency Table y Test of Means",
        "description": "Las tablas de contingencia cruzan categorías y las pruebas de medias comparan grupos con supuestos estadísticos."
      }
    ]
  },
  {
    "key": "modelos-predictivos",
    "label": "Modelos predictivos",
    "children": [
      {
        "id": "analisis-de-datos/alteryx/modelos-predictivos/definicion",
        "label": "Definición",
        "description": "Un modelo aprende una relación entre variables de entrada y objetivo para estimar resultados nuevos."
      },
      {
        "id": "analisis-de-datos/alteryx/modelos-predictivos/regresion-lineal-y-logistica",
        "label": "Regresión lineal y logística",
        "description": "Linear Regression predice una magnitud; Logistic Regression estima probabilidades de clases."
      },
      {
        "id": "analisis-de-datos/alteryx/modelos-predictivos/decision-tree-forest-model-y-boosted-model",
        "label": "Decision Tree, Forest Model y Boosted Model",
        "description": "Árboles dividen datos según variables; bosques y boosting combinan varios árboles de formas distintas."
      },
      {
        "id": "analisis-de-datos/alteryx/modelos-predictivos/naive-bayes-svm-y-neural-network",
        "label": "Naive Bayes, SVM y Neural Network",
        "description": "Son familias de clasificadores con supuestos y mecanismos diferentes."
      },
      {
        "id": "analisis-de-datos/alteryx/modelos-predictivos/score-y-model-comparison",
        "label": "Score y Model Comparison",
        "description": "Score aplica un modelo entrenado a nuevos registros; Model Comparison compara métricas sobre evaluación común."
      },
      {
        "id": "analisis-de-datos/alteryx/modelos-predictivos/create-samples-y-cross-validation",
        "label": "Create Samples y Cross-Validation",
        "description": "Create Samples divide registros; Cross-Validation estima desempeño usando varios subconjuntos."
      },
      {
        "id": "analisis-de-datos/alteryx/modelos-predictivos/oversample-field",
        "label": "Oversample Field",
        "description": "Rebalancea clases minoritarias mediante muestreo."
      }
    ]
  },
  {
    "key": "clustering-y-analisis-prescriptivo",
    "label": "Clustering y análisis prescriptivo",
    "children": [
      {
        "id": "analisis-de-datos/alteryx/clustering-y-analisis-prescriptivo/definicion",
        "label": "Definición",
        "description": "Clustering agrupa observaciones sin etiqueta objetivo; análisis prescriptivo busca decisiones óptimas bajo restricciones."
      },
      {
        "id": "analisis-de-datos/alteryx/clustering-y-analisis-prescriptivo/k-centroids-diagnostics-y-find-nearest-neighbors",
        "label": "K-Centroids Diagnostics y Find Nearest Neighbors",
        "description": "Diagnostics ayuda a comparar k; Nearest Neighbors encuentra observaciones cercanas en variables seleccionadas."
      },
      {
        "id": "analisis-de-datos/alteryx/clustering-y-analisis-prescriptivo/market-basket-y-reglas",
        "label": "Market basket y reglas",
        "description": "MB Affinity, MB Rules y MB Inspect exploran coocurrencias de productos y reglas de asociación."
      },
      {
        "id": "analisis-de-datos/alteryx/clustering-y-analisis-prescriptivo/principal-components",
        "label": "Principal Components",
        "description": "Reduce dimensionalidad mediante combinaciones lineales de variables."
      },
      {
        "id": "analisis-de-datos/alteryx/clustering-y-analisis-prescriptivo/optimization",
        "label": "Optimization",
        "description": "Busca valores de decisión que optimizan un objetivo con restricciones."
      },
      {
        "id": "analisis-de-datos/alteryx/clustering-y-analisis-prescriptivo/simulation-sampling-scoring-y-summary",
        "label": "Simulation Sampling, Scoring y Summary",
        "description": "Generan muestras de incertidumbre, calculan resultados y resumen distribuciones simuladas."
      }
    ]
  },
  {
    "key": "series-temporales-y-experimentacion",
    "label": "Series temporales y experimentación",
    "children": [
      {
        "id": "analisis-de-datos/alteryx/series-temporales-y-experimentacion/definicion",
        "label": "Definición",
        "description": "Las series temporales modelan observaciones ordenadas; A/B Testing compara tratamientos con controles."
      },
      {
        "id": "analisis-de-datos/alteryx/series-temporales-y-experimentacion/arima-ets-y-ts-forecast",
        "label": "ARIMA, ETS y TS Forecast",
        "description": "ARIMA modela dependencias temporales; ETS usa suavizamiento de componentes; TS Forecast genera predicciones desde un modelo compatible."
      },
      {
        "id": "analisis-de-datos/alteryx/series-temporales-y-experimentacion/ts-filler-y-ts-compare",
        "label": "TS Filler y TS Compare",
        "description": "TS Filler completa intervalos temporales ausentes; TS Compare compara modelos de series compatibles."
      },
      {
        "id": "analisis-de-datos/alteryx/series-temporales-y-experimentacion/ab-controls-ab-treatments-y-ab-analysis",
        "label": "AB Controls, AB Treatments y AB Analysis",
        "description": "Herramientas A/B apoyan diseño de controles y estimación de efectos con métricas comparables."
      },
      {
        "id": "analisis-de-datos/alteryx/series-temporales-y-experimentacion/ts-model-factory-y-ts-forecast-factory",
        "label": "TS Model Factory y TS Forecast Factory",
        "description": "Automatizan creación y pronóstico de modelos por grupos en formatos compatibles."
      }
    ]
  },
  {
    "key": "intelligence-suite-y-ml-asistido",
    "label": "Intelligence Suite y ML asistido",
    "children": [
      {
        "id": "analisis-de-datos/alteryx/intelligence-suite-y-ml-asistido/definicion",
        "label": "Definición",
        "description": "Intelligence Suite añade herramientas de ML, minería de texto y visión; requiere habilitación e instalación compatible."
      },
      {
        "id": "analisis-de-datos/alteryx/intelligence-suite-y-ml-asistido/data-health-feature-types-y-build-features",
        "label": "Data Health, Feature Types y Build Features",
        "description": "Inspeccionan calidad, asignan semántica de variables y construyen características."
      },
      {
        "id": "analisis-de-datos/alteryx/intelligence-suite-y-ml-asistido/assisted-modeling-fit-y-predict",
        "label": "Assisted Modeling, Fit y Predict",
        "description": "Assisted Modeling guía elección de modelos; Fit ajusta un modelo y Predict lo aplica a nuevos datos compatibles."
      },
      {
        "id": "analisis-de-datos/alteryx/intelligence-suite-y-ml-asistido/seleccion-y-evaluacion-de-modelos",
        "label": "Selección y evaluación de modelos",
        "description": "Feature selection, ajuste de hiperparámetros y validación reducen errores de generalización."
      }
    ]
  },
  {
    "key": "texto-documentos-e-ia",
    "label": "Texto, documentos e IA",
    "children": [
      {
        "id": "analisis-de-datos/alteryx/texto-documentos-e-ia/definicion",
        "label": "Definición",
        "description": "Las herramientas especializadas extraen información de texto, PDF e imágenes o incorporan modelos de IA."
      },
      {
        "id": "analisis-de-datos/alteryx/texto-documentos-e-ia/sentiment-analysis-y-text-classification",
        "label": "Sentiment Analysis y Text Classification",
        "description": "Estiman sentimiento o categoría de documentos mediante un modelo compatible."
      },
      {
        "id": "analisis-de-datos/alteryx/texto-documentos-e-ia/named-entity-recognition-y-part-of-speech",
        "label": "Named Entity Recognition y Part-of-Speech",
        "description": "Detectan entidades nombradas y categorías gramaticales."
      },
      {
        "id": "analisis-de-datos/alteryx/texto-documentos-e-ia/topic-modeling-y-text-summary",
        "label": "Topic Modeling y Text Summary",
        "description": "Agrupan temas latentes o resumen texto mediante herramientas compatibles."
      },
      {
        "id": "analisis-de-datos/alteryx/texto-documentos-e-ia/image-input-image-to-text-y-barcode",
        "label": "Image Input, Image to Text y Barcode",
        "description": "Leen imágenes y extraen texto mediante OCR o códigos según herramientas instaladas."
      },
      {
        "id": "analisis-de-datos/alteryx/texto-documentos-e-ia/extraccion-de-documentos-y-json",
        "label": "Extracción de documentos y JSON",
        "description": "Key-Value Pair Extraction y herramientas de extracción de facturas, cuando disponibles, estructuran campos; JSON Schema valida contratos."
      },
      {
        "id": "analisis-de-datos/alteryx/texto-documentos-e-ia/ia-generativa-y-ask-alteryx",
        "label": "IA generativa y Ask Alteryx",
        "description": "Ask Alteryx y capacidades de prompting pueden ayudar a construir o transformar workflows donde estén habilitadas."
      }
    ]
  },
  {
    "key": "datos-espaciales-y-geograficos",
    "label": "Datos espaciales y geográficos",
    "children": [
      {
        "id": "analisis-de-datos/alteryx/datos-espaciales-y-geograficos/definicion",
        "label": "Definición",
        "description": "Las herramientas espaciales trabajan con puntos, líneas y polígonos, además de atributos tabulares."
      },
      {
        "id": "analisis-de-datos/alteryx/datos-espaciales-y-geograficos/distance-y-spatial-info",
        "label": "Distance y Spatial Info",
        "description": "Distance calcula distancia entre geometrías; Spatial Info extrae propiedades como centro, área o coordenadas."
      },
      {
        "id": "analisis-de-datos/alteryx/datos-espaciales-y-geograficos/buffer-y-trade-area",
        "label": "Buffer y Trade Area",
        "description": "Buffer amplía una geometría por distancia; Trade Area puede construir áreas alrededor de ubicaciones según métodos y datos disponibles."
      },
      {
        "id": "analisis-de-datos/alteryx/datos-espaciales-y-geograficos/spatial-match-y-find-nearest",
        "label": "Spatial Match y Find Nearest",
        "description": "Spatial Match relaciona geometrías por predicados espaciales; Find Nearest busca cercanía."
      },
      {
        "id": "analisis-de-datos/alteryx/datos-espaciales-y-geograficos/poly-build-poly-split-generalize-y-smooth",
        "label": "Poly-Build, Poly-Split, Generalize y Smooth",
        "description": "Crean o separan geometrías y simplifican o suavizan sus vértices."
      },
      {
        "id": "analisis-de-datos/alteryx/datos-espaciales-y-geograficos/spatial-process-make-grid-y-heat-map",
        "label": "Spatial Process, Make Grid y Heat Map",
        "description": "Spatial Process combina o intersecta geometrías; Make Grid genera mallas; Heat Map representa concentración espacial."
      },
      {
        "id": "analisis-de-datos/alteryx/datos-espaciales-y-geograficos/geocoding-y-paquetes-de-datos",
        "label": "Geocoding y paquetes de datos",
        "description": "Parse Address separa componentes de direcciones; Street Geocoder y Reverse Geocoder convierten direcciones y coordenadas según cobertura."
      },
      {
        "id": "analisis-de-datos/alteryx/datos-espaciales-y-geograficos/allocate-demografia-y-calgary",
        "label": "Allocate, demografía y Calgary",
        "description": "Allocate consulta atributos demográficos según paquetes; Calgary Loader/Input/Join/Cross Count trabajan con almacenes Calgary indexados."
      }
    ]
  },
  {
    "key": "rendimiento-y-dependencias",
    "label": "Rendimiento y dependencias",
    "children": [
      {
        "id": "analisis-de-datos/alteryx/rendimiento-y-dependencias/definicion",
        "label": "Definición",
        "description": "Optimizar un workflow consiste en reducir trabajo innecesario sin alterar el resultado definido."
      },
      {
        "id": "analisis-de-datos/alteryx/rendimiento-y-dependencias/amp-y-original-engine",
        "label": "AMP y Original Engine",
        "description": "AMP usa procesamiento multihilo; Original Engine es el motor tradicional. Algunas herramientas y ordenamientos difieren."
      },
      {
        "id": "analisis-de-datos/alteryx/rendimiento-y-dependencias/performance-profiling-y-memoria",
        "label": "Performance Profiling y memoria",
        "description": "El perfil identifica herramientas costosas; Runtime permite configurar recursos según entorno."
      },
      {
        "id": "analisis-de-datos/alteryx/rendimiento-y-dependencias/cache-and-run-workflow",
        "label": "Cache and Run Workflow",
        "description": "Guarda resultados intermedios compatibles para acelerar iteraciones de desarrollo."
      },
      {
        "id": "analisis-de-datos/alteryx/rendimiento-y-dependencias/rutas-y-workflow-dependencies",
        "label": "Rutas y Workflow Dependencies",
        "description": "Las dependencias incluyen archivos, macros, conexiones y otros recursos; rutas relativas facilitan portabilidad."
      },
      {
        "id": "analisis-de-datos/alteryx/rendimiento-y-dependencias/packaging-y-plantillas",
        "label": "Packaging y plantillas",
        "description": "YXZP empaqueta un workflow con dependencias elegidas; las plantillas reutilizan estructuras iniciales."
      }
    ]
  },
  {
    "key": "alteryx-server-y-automatizacion",
    "label": "Alteryx Server y automatización",
    "children": [
      {
        "id": "analisis-de-datos/alteryx/alteryx-server-y-automatizacion/definicion",
        "label": "Definición",
        "description": "Server permite publicar, compartir, programar y ejecutar workflows en infraestructura administrada."
      },
      {
        "id": "analisis-de-datos/alteryx/alteryx-server-y-automatizacion/controller-worker-y-job-queue",
        "label": "Controller, Worker y Job Queue",
        "description": "Controller coordina trabajos y cola; Worker ejecuta trabajos con recursos y configuración asignados."
      },
      {
        "id": "analisis-de-datos/alteryx/alteryx-server-y-automatizacion/scheduling-y-zonas-horarias",
        "label": "Scheduling y zonas horarias",
        "description": "Los schedules lanzan workflows en fechas y frecuencias configuradas."
      },
      {
        "id": "analisis-de-datos/alteryx/alteryx-server-y-automatizacion/collections-roles-y-permisos",
        "label": "Collections, roles y permisos",
        "description": "Collections agrupan recursos para compartir; roles y permisos controlan operaciones y acceso."
      },
      {
        "id": "analisis-de-datos/alteryx/alteryx-server-y-automatizacion/credenciales-y-run-as",
        "label": "Credenciales y Run As",
        "description": "Las credenciales de ejecución controlan identidad y acceso a archivos/servicios; DCM gestiona conexiones y secretos."
      },
      {
        "id": "analisis-de-datos/alteryx/alteryx-server-y-automatizacion/server-api-monitoreo-y-logs",
        "label": "Server API, monitoreo y logs",
        "description": "La API permite consultar recursos y trabajos; logs registran resultados técnicos para diagnóstico."
      },
      {
        "id": "analisis-de-datos/alteryx/alteryx-server-y-automatizacion/gobernanza-despliegue-y-recuperacion",
        "label": "Gobernanza, despliegue y recuperación",
        "description": "Define responsables, ambientes, aprobaciones, versiones y procedimientos de respaldo/recuperación."
      }
    ]
  },
  {
    "key": "alteryx-one-y-cloud",
    "label": "Alteryx One y cloud",
    "children": [
      {
        "id": "analisis-de-datos/alteryx/alteryx-one-y-cloud/definicion",
        "label": "Definición",
        "description": "Alteryx One agrupa experiencias de análisis, automatización y capacidades cloud; la disponibilidad depende de edición y workspace."
      },
      {
        "id": "analisis-de-datos/alteryx/alteryx-one-y-cloud/designer-cloud-y-live-query",
        "label": "Designer Cloud y Live Query",
        "description": "Designer Cloud permite crear flujos en navegador; Live Query delega operaciones compatibles al origen remoto."
      },
      {
        "id": "analisis-de-datos/alteryx/alteryx-one-y-cloud/workspace-execution",
        "label": "Workspace Execution",
        "description": "Ejecuta y programa workflows Desktop compatibles en infraestructura cloud vinculada mediante DCM."
      },
      {
        "id": "analisis-de-datos/alteryx/alteryx-one-y-cloud/app-builder",
        "label": "App Builder",
        "description": "Construye aplicaciones cloud que presentan interfaces y pueden usar workflows compatibles."
      },
      {
        "id": "analisis-de-datos/alteryx/alteryx-one-y-cloud/auto-insights",
        "label": "Auto Insights",
        "description": "Facilita explorar métricas y cambios a partir de datasets cargados."
      },
      {
        "id": "analisis-de-datos/alteryx/alteryx-one-y-cloud/machine-learning-cloud-y-colaboracion",
        "label": "Machine Learning cloud y colaboración",
        "description": "Las experiencias de ML cloud gestionan preparación, entrenamiento y evaluación; Library y permisos organizan activos compartidos."
      }
    ]
  },
  {
    "key": "ingenieria-de-datos-aplicada",
    "label": "Ingeniería de datos aplicada",
    "children": [
      {
        "id": "analisis-de-datos/alteryx/ingenieria-de-datos-aplicada/definicion",
        "label": "Definición",
        "description": "Un pipeline fiable conserva esquema, granularidad, trazabilidad y resultados reproducibles entre ejecuciones."
      },
      {
        "id": "analisis-de-datos/alteryx/ingenieria-de-datos-aplicada/full-refresh-incremental-y-cdc",
        "label": "Full refresh, incremental y CDC",
        "description": "Full refresh reconstruye destino; incremental procesa cambios; CDC captura inserciones, modificaciones y bajas si la fuente lo permite."
      },
      {
        "id": "analisis-de-datos/alteryx/ingenieria-de-datos-aplicada/idempotencia-y-upsert",
        "label": "Idempotencia y upsert",
        "description": "Una ejecución idempotente puede repetirse sin duplicar efectos; upsert inserta o actualiza por clave."
      },
      {
        "id": "analisis-de-datos/alteryx/ingenieria-de-datos-aplicada/schema-drift-y-data-contracts",
        "label": "Schema drift y data contracts",
        "description": "Schema drift es cambio de estructura; un contrato define campos, tipos y restricciones esperados."
      },
      {
        "id": "analisis-de-datos/alteryx/ingenieria-de-datos-aplicada/modelo-dimensional-y-scd",
        "label": "Modelo dimensional y SCD",
        "description": "Hechos almacenan eventos; dimensiones describen entidades; SCD gestiona cambios de atributos con o sin historial."
      },
      {
        "id": "analisis-de-datos/alteryx/ingenieria-de-datos-aplicada/lineage-auditoria-y-checkpoints",
        "label": "Lineage, auditoría y checkpoints",
        "description": "Lineage describe origen y transformaciones; auditoría registra ejecución; checkpoints permiten recuperar etapas."
      },
      {
        "id": "analisis-de-datos/alteryx/ingenieria-de-datos-aplicada/reintentos-orquestacion-y-ci-cd",
        "label": "Reintentos, orquestación y CI/CD",
        "description": "Orquestar coordina tareas; retry reintenta errores transitorios; CI/CD automatiza validación y despliegue autorizado."
      }
    ]
  }
];

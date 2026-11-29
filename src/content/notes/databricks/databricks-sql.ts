// Generado desde specs/databricks.md por scripts/prepare-databricks-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/databricks/databricks-sql/definicion",
    "remember": "La sintaxis general se parece a SQL; verifica las extensiones y versiones.",
    "examples": [
      {
        "id": "databricks/databricks-sql/definicion/1",
        "title": "Ver pedidos y montos",
        "language": "sql",
        "code": "SELECT order_id, amount FROM orders ORDER BY order_id LIMIT 2;",
        "hint": "",
        "textOutput": "(101, 100.00), (102, 200.00).",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/databricks-sql/select-from-as-y-distinct",
    "remember": "DISTINCT se aplica a toda la combinación seleccionada.",
    "examples": [
      {
        "id": "databricks/databricks-sql/select-from-as-y-distinct/1",
        "title": "Listar países conocidos",
        "language": "sql",
        "code": "SELECT DISTINCT country AS pais FROM customers WHERE country IS NOT NULL ORDER BY pais;",
        "hint": "",
        "textOutput": "MX, US.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/databricks-sql/where-in-between-like-y-exists",
    "remember": "BETWEEN incluye ambos límites; NULL requiere IS NULL.",
    "note": "Para buscar texto, `name LIKE 'A%'` encuentra Ana; EXISTS se amplía en subconsultas.",
    "examples": [
      {
        "id": "databricks/databricks-sql/where-in-between-like-y-exists/1",
        "title": "Elegir pedidos con varios filtros",
        "language": "sql",
        "code": "SELECT order_id FROM orders\nWHERE status IN ('completed') AND amount BETWEEN 100 AND 200\nORDER BY order_id;",
        "hint": "El filtro exige el estado completado y un monto dentro del intervalo, incluidos los extremos.",
        "textOutput": "101, 102, 105, 107, 108.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/databricks-sql/order-by-y-limit",
    "remember": "LIMIT sin ORDER BY no garantiza qué filas se devuelven.",
    "examples": [
      {
        "id": "databricks/databricks-sql/order-by-y-limit/1",
        "title": "Traer los dos pedidos más caros",
        "language": "sql",
        "code": "SELECT order_id, amount FROM orders ORDER BY amount DESC, order_id LIMIT 2;",
        "hint": "",
        "textOutput": "(104, 300.00), (102, 200.00).",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/databricks-sql/null-coalesce-nullif-y-case",
    "remember": "NULL no es cero ni cadena vacía.",
    "examples": [
      {
        "id": "databricks/databricks-sql/null-coalesce-nullif-y-case/1",
        "title": "Clasificar el país de cada cliente",
        "language": "sql",
        "code": "SELECT customer_id, COALESCE(country, 'Unknown') AS pais,\n CASE WHEN country IS NULL THEN 'pendiente' ELSE 'registrado' END AS calidad\nFROM customers ORDER BY customer_id;",
        "hint": "",
        "textOutput": "Cliente 5 tiene Unknown y pendiente; los demás conservan país y registrado.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/databricks-sql/cast-y-try-cast",
    "remember": "TRY_CAST no convierte cualquier par de tipos incompatible.",
    "examples": [
      {
        "id": "databricks/databricks-sql/cast-y-try-cast/1",
        "title": "Convertir un importe textual",
        "language": "sql",
        "code": "SELECT CAST('120.50' AS DECIMAL(10,2)) AS monto,\n TRY_CAST('error' AS INT) AS invalido;",
        "hint": "",
        "textOutput": "monto = 120.50, invalido = NULL.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/databricks-sql/funciones-de-texto-y-matematicas",
    "remember": "Una función escalar conserva la granularidad.",
    "examples": [
      {
        "id": "databricks/databricks-sql/funciones-de-texto-y-matematicas/1",
        "title": "Normalizar una etiqueta y redondear un ratio",
        "language": "sql",
        "code": "SELECT UPPER(TRIM(' mx ')) AS pais, ROUND(10.0/3, 2) AS ratio;",
        "hint": "",
        "textOutput": "pais = MX, ratio = 3.33.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/databricks-sql/fechas-y-timestamps",
    "remember": "Agrupa por año y mes, no solo por número de mes.",
    "examples": [
      {
        "id": "databricks/databricks-sql/fechas-y-timestamps/1",
        "title": "Calcular ventas mensuales",
        "language": "sql",
        "code": "SELECT date_format(order_date, 'yyyy-MM') AS mes, SUM(amount) AS ventas\nFROM orders WHERE status = 'completed' GROUP BY 1 ORDER BY 1;",
        "hint": "",
        "textOutput": "2026-08: 300.00; 2026-09: 650.00.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/databricks-sql/agregaciones-y-count-distinct",
    "remember": "COUNT(*) y COUNT(coupon_code) no cuentan lo mismo.",
    "examples": [
      {
        "id": "databricks/databricks-sql/agregaciones-y-count-distinct/1",
        "title": "Resumir pedidos",
        "language": "sql",
        "code": "SELECT COUNT(*) AS n, COUNT(coupon_code) AS con_cupon,\n COUNT(DISTINCT customer_id) AS clientes, SUM(amount) AS total,\n AVG(amount) AS promedio, MIN(amount) AS minimo, MAX(amount) AS maximo FROM orders;",
        "hint": "",
        "textOutput": "n=8, con_cupon=3, clientes=4, total=1170.00, promedio=146.25, minimo=70.00, maximo=300.00.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/databricks-sql/group-by-having-y-agregaciones-condicionales",
    "remember": "WHERE filtra filas; HAVING filtra resultados de grupo.",
    "examples": [
      {
        "id": "databricks/databricks-sql/group-by-having-y-agregaciones-condicionales/1",
        "title": "Contar pedidos por cliente",
        "language": "sql",
        "code": "SELECT customer_id, COUNT(*) AS n, COUNT_IF(status='completed') AS completos\nFROM orders GROUP BY customer_id HAVING COUNT(*) >= 2 ORDER BY customer_id;",
        "hint": "HAVING elimina los grupos de un solo pedido; COUNT_IF calcula la cantidad completada sin quitar los cancelados del denominador.",
        "textOutput": "(1,3,2), (2,2,2), (3,2,1).",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/databricks-sql/rollup-cube-y-grouping-sets",
    "remember": "Un NULL de subtotal se distingue con GROUPING.",
    "examples": [
      {
        "id": "databricks/databricks-sql/rollup-cube-y-grouping-sets/1",
        "title": "Obtener totales por estado y total general",
        "language": "sql",
        "code": "SELECT status, GROUPING(status) AS subtotal, SUM(amount) AS total\nFROM orders GROUP BY ROLLUP(status) ORDER BY subtotal, status;",
        "hint": "",
        "textOutput": "cancelled=220, completed=950 y total general=1170 con subtotal=1.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/databricks-sql/join-inner-outer-cross-y-self",
    "remember": "Una relación 1:N puede multiplicar filas y montos.",
    "examples": [
      {
        "id": "databricks/databricks-sql/join-inner-outer-cross-y-self/1",
        "title": "Encontrar clientes con y sin pedidos",
        "language": "sql",
        "code": "SELECT c.name, COUNT(o.order_id) AS n FROM customers c\nLEFT JOIN orders o ON c.customer_id=o.customer_id\nGROUP BY c.name ORDER BY c.name;",
        "hint": "La clave de cliente mantiene a Eva en el resultado y COUNT(o.order_id) cuenta cero cuando no hay coincidencia.",
        "textOutput": "Ana=3, Bruno=2, Carla=2, Diego=1, Eva=0.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/databricks-sql/left-semi-join-y-left-anti-join",
    "remember": "ANTI equivale conceptualmente a buscar ausencia de coincidencia.",
    "examples": [
      {
        "id": "databricks/databricks-sql/left-semi-join-y-left-anti-join/1",
        "title": "Encontrar clientes sin pedidos",
        "language": "sql",
        "code": "SELECT c.customer_id, c.name FROM customers c\nLEFT ANTI JOIN orders o ON c.customer_id=o.customer_id;",
        "hint": "El operador ANTI compara la clave y conserva únicamente las filas izquierdas sin coincidencia.",
        "textOutput": "(5, Eva).",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/databricks-sql/subconsultas-escalares-in-exists-y-correlacionadas",
    "remember": "Una subconsulta escalar no puede devolver más de una fila.",
    "note": "Con NOT EXISTS evitas la trampa de NULL que puede afectar a NOT IN.",
    "examples": [
      {
        "id": "databricks/databricks-sql/subconsultas-escalares-in-exists-y-correlacionadas/1",
        "title": "Encontrar pedidos por encima del promedio",
        "language": "sql",
        "code": "SELECT order_id FROM orders WHERE amount > (SELECT AVG(amount) FROM orders) ORDER BY order_id;",
        "hint": "",
        "textOutput": "102, 104, 105, 106.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/databricks-sql/ctes-simples-multiples-y-recursivos",
    "remember": "El CTE no es una tabla persistente ni garantiza materialización.",
    "note": "WITH RECURSIVE requiere una versión compatible; consulta el límite de recursión.",
    "examples": [
      {
        "id": "databricks/databricks-sql/ctes-simples-multiples-y-recursivos/1",
        "title": "Filtrar gastos agregados",
        "language": "sql",
        "code": "WITH gastos AS (SELECT customer_id, SUM(amount) AS total FROM orders WHERE status='completed' GROUP BY customer_id)\nSELECT * FROM gastos WHERE total >= 200 ORDER BY customer_id;",
        "hint": "",
        "textOutput": "(1,300.00), (2,450.00).",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/databricks-sql/cte-recursivo",
    "remember": "Define una condición de parada.",
    "note": "Requiere Databricks SQL o Runtime compatible con CTE recursivos (17.0+ en Runtime; verifica restricciones).",
    "examples": [
      {
        "id": "databricks/databricks-sql/cte-recursivo/1",
        "title": "Generar tres niveles",
        "language": "sql",
        "code": "WITH RECURSIVE niveles(n) AS (\n SELECT 1 UNION ALL SELECT n+1 FROM niveles WHERE n<3\n) SELECT n FROM niveles ORDER BY n;",
        "hint": "",
        "textOutput": "1, 2, 3.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/databricks-sql/union-intersect-y-except",
    "remember": "UNION ALL no elimina duplicados.",
    "examples": [
      {
        "id": "databricks/databricks-sql/union-intersect-y-except/1",
        "title": "Encontrar clientes con pedidos y país conocido",
        "language": "sql",
        "code": "SELECT customer_id FROM orders\nINTERSECT SELECT customer_id FROM customers WHERE country IS NOT NULL\nORDER BY customer_id;",
        "hint": "",
        "textOutput": "1, 2, 3, 4.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/databricks-sql/funciones-de-ventana-over-y-partition-by",
    "remember": "GROUP BY reduce filas; OVER las conserva.",
    "examples": [
      {
        "id": "databricks/databricks-sql/funciones-de-ventana-over-y-partition-by/1",
        "title": "Numerar compras por cliente",
        "language": "sql",
        "code": "SELECT customer_id, order_id, ROW_NUMBER() OVER(PARTITION BY customer_id ORDER BY order_date, order_id) AS n\nFROM orders ORDER BY customer_id,n;",
        "hint": "",
        "textOutput": "Cliente 1: 101→1, 102→2, 103→3; los otros clientes reinician su numeración.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/databricks-sql/rank-dense-rank-y-row-number",
    "remember": "No añadas un desempate a RANK si quieres conservar empates de importe.",
    "examples": [
      {
        "id": "databricks/databricks-sql/rank-dense-rank-y-row-number/1",
        "title": "Comparar rankings con empate",
        "language": "sql",
        "code": "SELECT order_id, amount, RANK() OVER(ORDER BY amount DESC) AS r,\n DENSE_RANK() OVER(ORDER BY amount DESC) AS d,\n ROW_NUMBER() OVER(ORDER BY amount DESC,order_id) AS n\nFROM orders ORDER BY n;",
        "hint": "Los rankings usan solo amount para conservar empates; ROW_NUMBER añade order_id como desempate.",
        "textOutput": "104 (300): r=1,d=1,n=1; 102 (200): r=2,d=2,n=2; 105 (150): r=3,d=3,n=3; 106 (150): r=3,d=3,n=4; 101,107,108 (100): r=5,d=4,n=5,6,7; 103 (70): r=8,d=5,n=8.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/databricks-sql/lag-lead-y-marcos-de-ventana",
    "remember": "Desempata fechas con un identificador único; el ORDER BY de OVER no ordena la salida final.",
    "examples": [
      {
        "id": "databricks/databricks-sql/lag-lead-y-marcos-de-ventana/1",
        "title": "Calcular acumulado y pedido previo",
        "language": "sql",
        "code": "SELECT order_id, amount, LAG(amount) OVER(ORDER BY order_date,order_id) AS anterior,\n SUM(amount) OVER(ORDER BY order_date,order_id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS acumulado\nFROM orders WHERE status='completed' ORDER BY order_date,order_id;",
        "hint": "El marco ROWS acumula desde la primera fila hasta la actual, y el identificador desempata fechas.",
        "textOutput": "101: anterior=NULL, acumulado=100; 102: anterior=100, acumulado=300; última fila: acumulado=950.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/databricks-sql/qualify",
    "remember": "WHERE actúa antes de las ventanas.",
    "examples": [
      {
        "id": "databricks/databricks-sql/qualify/1",
        "title": "Mostrar el pedido más caro de cada cliente",
        "language": "sql",
        "code": "SELECT customer_id, order_id, amount FROM orders\nQUALIFY ROW_NUMBER() OVER(PARTITION BY customer_id ORDER BY amount DESC,order_id)=1\nORDER BY customer_id;",
        "hint": "ROW_NUMBER calcula primero un puesto por cliente y QUALIFY conserva el puesto 1.",
        "textOutput": "(1,102,200), (2,104,300), (3,106,150), (4,108,100).",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/databricks-sql/array-map-struct-y-variant",
    "remember": "Usa tipos estructurados si el esquema es conocido.",
    "note": "Para VARIANT, `SELECT parse_json('{\"id\":1}'):id::INT` requiere soporte de VARIANT.",
    "examples": [
      {
        "id": "databricks/databricks-sql/array-map-struct-y-variant/1",
        "title": "Extraer valores anidados",
        "language": "sql",
        "code": "SELECT array(10,20)[0] AS primero, map('MX',2)['MX'] AS n,\n named_struct('id',1,'name','Ana').name AS nombre;",
        "hint": "",
        "textOutput": "primero=10, n=2, nombre=Ana.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/databricks-sql/explode-posexplode-e-inline",
    "remember": "Expandir una colección cambia la granularidad.",
    "examples": [
      {
        "id": "databricks/databricks-sql/explode-posexplode-e-inline/1",
        "title": "Separar productos de un arreglo",
        "language": "sql",
        "code": "SELECT col AS product_id FROM explode(array(10,20)) ORDER BY product_id;",
        "hint": "",
        "textOutput": "10 y 20, una fila por producto.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/databricks-sql/create-table-ctas-alter-y-drop",
    "remember": "Usa tablas de laboratorio para practicar cambios destructivos.",
    "note": "Solo afecta `lab_ddl`; `DROP TABLE IF EXISTS lab_ddl` elimina la copia.",
    "examples": [
      {
        "id": "databricks/databricks-sql/create-table-ctas-alter-y-drop/1",
        "title": "Crear una copia pequeña",
        "language": "sql",
        "code": "CREATE OR REPLACE TABLE lab_ddl USING DELTA AS SELECT order_id, amount FROM orders;\nALTER TABLE lab_ddl ADD COLUMNS (nota STRING);\nDESCRIBE lab_ddl;",
        "hint": "",
        "textOutput": "Columnas order_id, amount y nota; la nueva columna tiene NULL en las 8 filas.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/databricks-sql/insert-update-y-delete",
    "remember": "Comprueba primero la condición con SELECT.",
    "examples": [
      {
        "id": "databricks/databricks-sql/insert-update-y-delete/1",
        "title": "Cambiar una copia sin tocar el origen",
        "language": "sql",
        "code": "CREATE OR REPLACE TABLE lab_dml AS SELECT order_id,amount FROM orders;\nUPDATE lab_dml SET amount=110 WHERE order_id=101;\nDELETE FROM lab_dml WHERE order_id=103;\nINSERT INTO lab_dml VALUES (999,50);\nSELECT * FROM lab_dml WHERE order_id IN (101,103,999) ORDER BY order_id;",
        "hint": "",
        "textOutput": "(101,110.00), (999,50.00); 103 ya no está.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/databricks-sql/views-temporary-views-y-materialized-views",
    "remember": "Una vista normal no almacena una copia de sus filas.",
    "note": "La creación y actualización de materialized views requiere compute/servicio compatible; se amplía en pipelines.",
    "examples": [
      {
        "id": "databricks/databricks-sql/views-temporary-views-y-materialized-views/1",
        "title": "Crear una vista de pedidos completados",
        "language": "sql",
        "code": "CREATE OR REPLACE VIEW v_completed AS SELECT * FROM orders WHERE status='completed';\nSELECT COUNT(*) AS n FROM v_completed;",
        "hint": "",
        "textOutput": "n=6.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/databricks-sql/percentiles-cohortes-retencion-y-funnels",
    "remember": "Define población, periodo, granularidad y denominador antes de calcular.",
    "examples": [
      {
        "id": "databricks/databricks-sql/percentiles-cohortes-retencion-y-funnels/1",
        "title": "Calcular mediana y tasa de finalización",
        "language": "sql",
        "code": "SELECT percentile_approx(amount,0.5) AS p50, ROUND(100.0*COUNT_IF(status='completed')/COUNT(*),2) AS pct FROM orders;",
        "hint": "",
        "textOutput": "p50 aproximado (100 con la configuración habitual; puede variar según precisión); pct=75.00.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/databricks-sql/count-distinct-y-duplicados",
    "remember": "Distingue registros repetidos de entidades con varios eventos válidos.",
    "examples": [
      {
        "id": "databricks/databricks-sql/count-distinct-y-duplicados/1",
        "title": "Contar clientes únicos por estado",
        "language": "sql",
        "code": "SELECT status,COUNT(DISTINCT customer_id) AS clientes FROM orders GROUP BY status ORDER BY status;",
        "hint": "COUNT(DISTINCT customer_id) cuenta clientes una sola vez por estado, aunque hayan realizado varios pedidos.",
        "textOutput": "cancelled=2, completed=4.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/databricks-sql/join-de-varias-tablas-y-granularidad",
    "remember": "Un pedido con dos líneas aparece dos veces después del JOIN.",
    "examples": [
      {
        "id": "databricks/databricks-sql/join-de-varias-tablas-y-granularidad/1",
        "title": "Calcular ingresos por categoría",
        "language": "sql",
        "code": "SELECT p.category,SUM(i.quantity*i.unit_price) AS revenue FROM order_items i\nJOIN products p USING(product_id) JOIN orders o USING(order_id)\nWHERE o.status='completed' GROUP BY p.category ORDER BY p.category;",
        "hint": "Se suma quantity por unit_price a nivel de línea y se filtran los pedidos cancelados antes de agrupar.",
        "textOutput": "Accessories=250.00; Hardware=700.00.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/databricks-sql/restricciones-y-claves",
    "remember": "Valida unicidad y relaciones con consultas de calidad.",
    "note": "El error es intencional; ejecuta las sentencias por separado en una tabla de laboratorio.",
    "examples": [
      {
        "id": "databricks/databricks-sql/restricciones-y-claves/1",
        "title": "Rechazar importes negativos",
        "language": "sql",
        "code": "CREATE OR REPLACE TABLE lab_check (id INT NOT NULL,amount DECIMAL(10,2)) USING DELTA;\nALTER TABLE lab_check ADD CONSTRAINT monto_positivo CHECK (amount>=0);\nINSERT INTO lab_check VALUES (1,-5);",
        "hint": "",
        "textOutput": "La inserción se rechaza por violar CHECK.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/databricks-sql/orden-logico-de-ejecucion",
    "remember": "SELECT se escribe primero, pero WHERE filtra antes de calcular agregados.",
    "examples": [
      {
        "id": "databricks/databricks-sql/orden-logico-de-ejecucion/1",
        "title": "Filtrar grupos y seleccionar el mayor",
        "language": "sql",
        "code": "SELECT customer_id,SUM(amount) AS total FROM orders WHERE status='completed' GROUP BY customer_id HAVING SUM(amount)>=200 ORDER BY total DESC LIMIT 1;",
        "hint": "",
        "textOutput": "customer_id=2,total=450.00.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  }
];

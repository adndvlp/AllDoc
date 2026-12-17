> Las fichas se editan en [content/analisis-de-datos/psycopg](../content/analisis-de-datos/psycopg). Este archivo conserva los datos y las fuentes de la versión 1.

# Psycopg

**Clave** `psycopg`

**Área** Análisis de datos · Python (ubicación propuesta en AllDoc).

**Resumen** Conectar Python con PostgreSQL para consultar, transformar, cargar y gestionar datos de forma segura.

**Alcance** Psycopg 3: instalación, conexiones, cursores, parámetros, operaciones SQL, resultados, adaptación de tipos, transacciones, errores, COPY, pools, concurrencia, rendimiento, extensiones de la API e integración analítica. Los grupos iniciales son prioritarios para análisis de datos; los últimos cubren el alcance avanzado y especializado acordado. No es un inventario de cada constante interna.

**Entorno** Python 3.10+ y Psycopg 3.3.x con PostgreSQL 15+ como entorno de referencia. Las t-strings necesitan Python 3.14+. `psycopg_pool` es un paquete complementario; pandas y SQLAlchemy son dependencias opcionales. Algunas operaciones dependen de la versión de libpq, los permisos y la configuración del servidor. No confundir `psycopg` con `psycopg2`. Los ejemplos son para un proceso Python con acceso a PostgreSQL, no para el editor SQLite de AllDoc. Todos los resultados se indican como esperados; no se ejecutaron contra un servidor PostgreSQL en esta entrega.

## Datos compartidos

### Preparación

Instala el controlador en tu entorno virtual:

```bash
python -m pip install "psycopg[binary]>=3.3,<3.4"
```

Crea una base de datos de práctica vacía, por ejemplo `alldoc_psycopg`, desde una sesión PostgreSQL con permisos para crearla. Configura `PGHOST`, `PGPORT`, `PGDATABASE`, `PGUSER` y, si es necesario, `PGPASSFILE` o `PGPASSWORD`. Alternativamente define `DATABASE_URL` con una URI válida de PostgreSQL. No uses una base de producción. La preparación crea y reinicia únicamente las tablas de este ejemplo en el esquema `alldoc_psycopg`.

```python
import os
import psycopg
from psycopg.conninfo import make_conninfo

BASE_DSN = os.environ.get("DATABASE_URL", "")
DSN = make_conninfo(BASE_DSN, options="-c search_path=alldoc_psycopg,public")

with psycopg.connect(BASE_DSN) as conn:
    conn.execute("CREATE SCHEMA IF NOT EXISTS alldoc_psycopg")

with psycopg.connect(DSN) as conn:
    conn.execute("DROP TABLE IF EXISTS alldoc_psycopg.pedidos")
    conn.execute("DROP TABLE IF EXISTS alldoc_psycopg.clientes")
    conn.execute("""
        CREATE TABLE clientes (
            id integer PRIMARY KEY,
            nombre text NOT NULL,
            pais text
        )
    """)
    conn.execute("""
        CREATE TABLE pedidos (
            id integer PRIMARY KEY,
            cliente_id integer NOT NULL REFERENCES clientes(id),
            importe numeric(10,2) NOT NULL CHECK (importe >= 0),
            fecha date NOT NULL,
            estado text NOT NULL,
            nota text
        )
    """)
    with conn.cursor() as cur:
        cur.executemany("INSERT INTO clientes VALUES (%s, %s, %s)", [
            (1, "Ana", "México"), (2, "Luis", "México"),
            (3, "Marta", "España"), (4, "Diego", None),
        ])
        cur.executemany("""INSERT INTO pedidos
            VALUES (%s, %s, %s, %s, %s, %s)""", [
            (101, 1, 800, "2026-01-05", "completed", None),
            (102, 1, 200, "2026-01-10", "completed", "web"),
            (103, 2, 500, "2026-01-10", "completed", "web"),
            (104, 3, 300, "2026-02-01", "cancelled", None),
            (105, 2, 500, "2026-02-03", "completed", None),
        ])
```

**clientes**

| id | nombre | pais |
|---:|---|---|
| 1 | Ana | México |
| 2 | Luis | México |
| 3 | Marta | España |
| 4 | Diego | NULL |

**pedidos**

| id | cliente_id | importe | fecha | estado | nota |
|---:|---:|---:|---|---|---|
| 101 | 1 | 800.00 | 2026-01-05 | completed | NULL |
| 102 | 1 | 200.00 | 2026-01-10 | completed | web |
| 103 | 2 | 500.00 | 2026-01-10 | completed | web |
| 104 | 3 | 300.00 | 2026-02-01 | cancelled | NULL |
| 105 | 2 | 500.00 | 2026-02-03 | completed | NULL |

Relación: `pedidos.cliente_id` referencia `clientes.id`. Hay cinco pedidos, cuatro completados por un total de 2000.00, un cliente sin pedidos, importes empatados y valores nulos.

### Cómo ejecutar las fichas

Todos los ejemplos presuponen `import psycopg` y la variable `DSN` definida arriba. Cuando un fragmento usa `conn` o `cur` sin crearlos, ejecútalo dentro de este contexto, pegándolo donde está el comentario:

```python
with psycopg.connect(DSN) as conn:
    with conn.cursor() as cur:
        # Pega aquí un único ejemplo (con la indentación correspondiente).
        pass
    conn.rollback()  # Descarta cambios no confirmados del ejemplo.
```

Cada ejemplo empieza con los datos originales. Los ejemplos que abren sus propias conexiones, usan `commit()`, gestionan pools o tienen requisitos especiales se ejecutan por separado, no dentro del envoltorio. Si un ejemplo confirma cambios persistentes, vuelve a ejecutar la preparación antes de otro ejemplo. Los ejemplos con `TEMP TABLE` usan tablas que solo existen en su sesión. Las salidas de `Decimal`, fechas, UUID y otros objetos se muestran según su representación habitual en Python; el orden se fija con `ORDER BY` cuando importa.

## Fuentes

Documentación oficial de referencia para las reglas y APIs de cada grupo. Las páginas del manual pueden mostrar una versión de desarrollo; los ejemplos se orientan a la serie estable 3.3.x y se indican los requisitos especiales.

- [Psycopg 3: documentación principal](https://www.psycopg.org/psycopg3/docs/) — alcance, navegación y notas de versiones.
- [Installation](https://www.psycopg.org/psycopg3/docs/basic/install.html) — variantes binary, c, Python puro, dependencias y pool.
- [The psycopg module](https://www.psycopg.org/psycopg3/docs/api/module.html) — connect, capabilities, adapters, atributos DB-API.
- [Basic module usage](https://www.psycopg.org/psycopg3/docs/basic/usage.html) — ciclo de vida, conexiones, cursores y logging.
- [Passing parameters to SQL queries](https://www.psycopg.org/psycopg3/docs/basic/params.html) — marcadores, formatos, seguridad y parámetros.
- [Template string queries](https://www.psycopg.org/psycopg3/docs/basic/tstrings.html) — Python 3.14 y Psycopg 3.3.
- [SQL string composition](https://www.psycopg.org/psycopg3/docs/api/sql.html) — SQL, Identifier, Literal, Placeholder, Composed.
- [Connection classes](https://www.psycopg.org/psycopg3/docs/api/connections.html) — atributos, transacciones, TPC, cancelación, avisos y async.
- [Cursor classes](https://www.psycopg.org/psycopg3/docs/api/cursors.html) — execute, fetch, nextset, metadatos y clases de cursor.
- [Cursor types](https://www.psycopg.org/psycopg3/docs/advanced/cursors.html) — binding, cursores de cliente y servidor.
- [Transaction management](https://www.psycopg.org/psycopg3/docs/basic/transactions.html) — autocommit, transacciones implícitas, savepoints.
- [Package exceptions](https://www.psycopg.org/psycopg3/docs/api/errors.html) — jerarquía de errores, SQLSTATE y diagnósticos.
- [Adapting basic Python types](https://www.psycopg.org/psycopg3/docs/basic/adapt.html) — tipos básicos, NULL, Decimal, fechas, JSON y arreglos.
- [Adapting other PostgreSQL types](https://www.psycopg.org/psycopg3/docs/basic/pgtypes.html) — tipos específicos y registro.
- [Types information and adapters](https://www.psycopg.org/psycopg3/docs/api/types.html) — TypeInfo, rangos, compuestos y registradores.
- [Data adaptation configuration](https://www.psycopg.org/psycopg3/docs/advanced/adapt.html) y [adapt API](https://www.psycopg.org/psycopg3/docs/api/adapt.html) — dumpers, loaders, Transformer y registros.
- [Row factories](https://www.psycopg.org/psycopg3/docs/api/rows.html) — tuplas, diccionarios, clases y fábricas personalizadas.
- [Using COPY TO and COPY FROM](https://www.psycopg.org/psycopg3/docs/basic/copy.html) y [COPY objects](https://www.psycopg.org/psycopg3/docs/api/copy.html) — formatos, flujos, writers y tipos.
- [Connection pools](https://www.psycopg.org/psycopg3/docs/advanced/pool.html) y [Pool API](https://www.psycopg.org/psycopg3/docs/api/pool.html) — ciclo de vida, callbacks, estadísticas y excepciones.
- [Concurrent operations](https://www.psycopg.org/psycopg3/docs/advanced/async.html) — hilos, procesos, async, gevent, notificaciones y cancelación.
- [Prepared statements](https://www.psycopg.org/psycopg3/docs/advanced/prepare.html) — preparación y compatibilidad con proxies.
- [Pipeline mode](https://www.psycopg.org/psycopg3/docs/advanced/pipeline.html) — sincronización, requisitos y errores.
- [Connection strings](https://www.psycopg.org/psycopg3/docs/api/conninfo.html) — make_conninfo y conninfo_to_dict.
- [Static typing](https://www.psycopg.org/psycopg3/docs/advanced/typing.html) y [Abstract classes](https://www.psycopg.org/psycopg3/docs/api/abc.html) — genéricos, protocolos y tipos de filas.
- [libpq wrapper](https://www.psycopg.org/psycopg3/docs/api/pq.html) — objetos y enumeraciones de bajo nivel.
- [Differences from psycopg2](https://www.psycopg.org/psycopg3/docs/basic/from_pg2.html) — migración, binding, contextos, tipos y procedimientos.
- [CockroachDB support](https://www.psycopg.org/psycopg3/docs/api/crdb.html) y [DNS resolution utilities](https://www.psycopg.org/psycopg3/docs/api/dns.html) — compatibilidad especializada.
- [PostgreSQL: connection parameters](https://www.postgresql.org/docs/current/libpq-connect.html) y [SSL support](https://www.postgresql.org/docs/current/libpq-ssl.html) — conninfo, TLS, timeouts de conexión y hosts.
- [PostgreSQL: client connection defaults](https://www.postgresql.org/docs/current/runtime-config-client.html) — statement_timeout, lock_timeout, search_path y parámetros de sesión.
- [Python DB-API 2.0, PEP 249](https://peps.python.org/pep-0249/) — contrato de conexiones, cursores y excepciones.
- [SQLAlchemy: PostgreSQL](https://docs.sqlalchemy.org/en/20/dialects/postgresql.html#module-sqlalchemy.dialects.postgresql.psycopg) — dialecto postgresql+psycopg.
- [pandas.read_sql](https://pandas.pydata.org/docs/reference/api/pandas.read_sql.html) y [DataFrame](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.html) — lectura e integración analítica.
- [NumPy array](https://numpy.org/doc/stable/reference/generated/numpy.array.html) — conversión a arrays numéricos.

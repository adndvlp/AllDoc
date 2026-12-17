> Las fichas se editan en [content/analisis-de-datos/sqlite3](../content/analisis-de-datos/sqlite3). Este archivo conserva los datos y las fuentes de la versión 1.

# sqlite3

**Clave** `sqlite3`

**Área** Análisis de datos · Python (ubicación propuesta)

**Resumen** Conectar Python con SQLite para consultar, transformar, almacenar y validar datos mediante SQL.

**Alcance** API de `sqlite3` desde fundamentos hasta funcionalidades avanzadas, particularidades de SQLite, integración con pandas, archivos, pruebas, transacciones, seguridad, diagnóstico y mantenimiento. Los grupos iniciales son la base práctica para análisis de datos; los últimos amplían el API. SQL como lenguaje se desarrolla en su propia herramienta de AllDoc.

**Entorno** Python 3.13–3.14; SQLite integrado en la instalación de Python (consultar `sqlite3.sqlite_version`). Los ejemplos usan Python salvo indicación contraria. `sqlite3` es de la biblioteca estándar; pandas se instala aparte. Las capacidades opcionales dependen de la compilación de SQLite.

## Datos compartidos

Dataset sintético de una tienda. Importes en centavos enteros para evitar errores de representación binaria de dinero. `clientes.id` identifica clientes; `pedidos.cliente_id` referencia esa clave. `contactos` contiene correos repetidos y un valor ausente para practicar calidad de datos.

Ejecuta este bloque una vez para disponer de `abrir_demo()`. Cada ejemplo que usa `con` parte de una **conexión nueva** creada con `con = abrir_demo()`; no depende de los cambios de otra ficha. El código de preparación habilita claves foráneas y usa `autocommit=True` para que las fichas de consulta y escritura sean independientes. Las fichas de transacciones cambian expresamente ese modo. Al terminar cada ejemplo, cierra `con` y cualquier conexión adicional si sigue abierta. Las fichas que crean archivos usan directorios temporales.

```python
import sqlite3
from contextlib import closing

def abrir_demo():
    con = sqlite3.connect(":memory:", autocommit=True)
    con.execute("PRAGMA foreign_keys = ON")
    con.executescript("""
        CREATE TABLE clientes (
            id INTEGER PRIMARY KEY,
            nombre TEXT NOT NULL,
            pais TEXT
        );
        CREATE TABLE pedidos (
            id INTEGER PRIMARY KEY,
            cliente_id INTEGER NOT NULL REFERENCES clientes(id),
            monto INTEGER NOT NULL CHECK(monto >= 0),
            fecha TEXT NOT NULL,
            estado TEXT NOT NULL CHECK(estado IN ('completado', 'cancelado'))
        );
        CREATE TABLE contactos (
            id INTEGER PRIMARY KEY,
            email TEXT
        );
    """)
    con.executemany("INSERT INTO clientes VALUES (?, ?, ?)", [
        (1, 'Ana', 'Mexico'), (2, 'Luis', 'Mexico'),
        (3, 'Marta', 'Spain'), (4, 'Diego', None)
    ])
    con.executemany("INSERT INTO pedidos VALUES (?, ?, ?, ?, ?)", [
        (101, 1, 12000, '2026-08-01', 'completado'),
        (102, 1, 8000, '2026-08-03', 'completado'),
        (103, 2, 15000, '2026-08-03', 'completado'),
        (104, 2, 5000, '2026-09-01', 'cancelado'),
        (105, 3, 8000, '2026-09-02', 'completado')
    ])
    con.executemany("INSERT INTO contactos VALUES (?, ?)", [
        (1, 'ana@example.com'), (2, 'luis@example.com'),
        (3, 'ana@example.com'), (4, None)
    ])
    return con
```

**Datos iniciales**

| clientes.id | nombre | pais |
| --- | --- | --- |
| 1 | Ana | Mexico |
| 2 | Luis | Mexico |
| 3 | Marta | Spain |
| 4 | Diego | NULL |

| pedidos.id | cliente_id | monto | fecha | estado |
| --- | --- | --- | --- | --- |
| 101 | 1 | 12000 | 2026-08-01 | completado |
| 102 | 1 | 8000 | 2026-08-03 | completado |
| 103 | 2 | 15000 | 2026-08-03 | completado |
| 104 | 2 | 5000 | 2026-09-01 | cancelado |
| 105 | 3 | 8000 | 2026-09-02 | completado |

| contactos.id | email |
| --- | --- |
| 1 | ana@example.com |
| 2 | luis@example.com |
| 3 | ana@example.com |
| 4 | NULL |

Los ejemplos de consola muestran tuplas de Python salvo que se especifique otra representación. No se garantiza el orden de un SELECT sin ORDER BY; las consultas con varias filas lo indican cuando el orden es relevante. Los ejemplos con APIs de disponibilidad variable incluyen su requisito.

## Fuentes

- [Python 3.14 — sqlite3](https://docs.python.org/3.14/library/sqlite3.html): referencia de Connection, Cursor, Row, Blob, excepciones, funciones de módulo, parámetros, transacciones y cambios de versión.
- [Python 3.13 — sqlite3](https://docs.python.org/3.13/library/sqlite3.html): referencia de compatibilidad con el entorno de los ejemplos.
- [PEP 249 — DB-API 2.0](https://peps.python.org/pep-0249/): contrato de conexión, cursor, parámetros y jerarquía de excepciones.
- [SQLite — tipos de datos](https://www.sqlite.org/datatype3.html) y [tablas STRICT](https://www.sqlite.org/stricttables.html): clases de almacenamiento, afinidad y validación.
- [SQLite — ROWID y AUTOINCREMENT](https://www.sqlite.org/autoinc.html) y [WITHOUT ROWID](https://www.sqlite.org/withoutrowid.html): claves e identificadores.
- [SQLite — fechas](https://www.sqlite.org/lang_datefunc.html), [UPSERT](https://www.sqlite.org/lang_upsert.html) y [RETURNING](https://www.sqlite.org/lang_returning.html): sintaxis y requisitos de versión.
- [SQLite — URI](https://www.sqlite.org/uri.html) y [bases en memoria](https://www.sqlite.org/inmemorydb.html): modos de apertura y memoria compartida.
- [SQLite — PRAGMA](https://www.sqlite.org/pragma.html): inspección, integridad y configuración.
- [SQLite — claves foráneas](https://www.sqlite.org/foreignkeys.html): activación y restricciones.
- [SQLite — transacciones](https://www.sqlite.org/lang_transaction.html), [SAVEPOINT](https://www.sqlite.org/lang_savepoint.html) y [WAL](https://www.sqlite.org/wal.html): control SQL y concurrencia.
- [SQLite — EXPLAIN QUERY PLAN](https://www.sqlite.org/eqp.html), [ANALYZE](https://www.sqlite.org/lang_analyze.html) y [VACUUM](https://www.sqlite.org/lang_vacuum.html): diagnóstico y mantenimiento.
- [pandas — read_sql_query](https://pandas.pydata.org/docs/reference/api/pandas.read_sql_query.html), [read_sql](https://pandas.pydata.org/docs/reference/api/pandas.read_sql.html) y [DataFrame.to_sql](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.to_sql.html): interoperabilidad con conexiones sqlite3, parámetros, bloques y persistencia.
- [Python — csv](https://docs.python.org/3.14/library/csv.html), [json](https://docs.python.org/3.14/library/json.html) y [contextlib.closing](https://docs.python.org/3.14/library/contextlib.html#contextlib.closing): archivos y liberación de recursos.

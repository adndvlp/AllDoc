> Las fichas se editan en [content/analisis-de-datos/mysql-connector-python](../content/analisis-de-datos/mysql-connector-python). Este archivo conserva los datos y las fuentes de la versión 1.

# MySQL Connector/Python

**Clave** `mysql-connector-python`

**Área** Análisis de datos · Python (ubicación propuesta en AllDoc)

**Resumen** Conecta Python con MySQL para consultar, transformar y cargar datos de manera segura.

**Alcance** Instalación, conexión, cursores, consultas, parámetros, escritura, transacciones, tipos, errores, sesiones, seguridad, rendimiento, concurrencia, integración analítica, ETL y API especializada. Incluye el temario acordado; no pretende reproducir cada método privado del paquete.

**Entorno** Python 3.11+, MySQL Server 8.4 LTS, `mysql-connector-python` 9.4 o posterior de la serie 9.x. Los ejemplos usan la API clásica (`mysql.connector`), no X DevAPI. MySQL Workbench es opcional: sirve para preparar la base; Python se ejecuta fuera de Workbench. Se requiere un servidor MySQL real y permisos adecuados. Los resultados son esperados, no ejecuciones verificadas contra un servidor. Los ejemplos de integración requieren sus bibliotecas adicionales.

## Datos compartidos

Prepara una base de laboratorio nueva en Workbench o el cliente MySQL. No uses una base de producción. Ejecuta este SQL una vez (si la base ya existe, usa otro nombre y actualiza la configuración). Todas las fichas de lectura usan estos datos iniciales; las de escritura usan tablas temporales propias o revierten cambios, salvo donde se indica otro estado.

```sql
CREATE DATABASE alldoc_connector_lab CHARACTER SET utf8mb4;
USE alldoc_connector_lab;
CREATE TABLE customers (
    customer_id INT PRIMARY KEY,
    name VARCHAR(80) NOT NULL,
    country VARCHAR(40),
    signup_date DATE NOT NULL
) ENGINE=InnoDB;
CREATE TABLE orders (
    order_id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    order_date DATE NOT NULL,
    status VARCHAR(20) NOT NULL,
    FOREIGN KEY (customer_id) REFERENCES customers(customer_id)
) ENGINE=InnoDB;
INSERT INTO customers VALUES
(1,'Ana','Mexico','2026-01-01'),
(2,'Luis','Mexico','2026-01-05'),
(3,'Marta','Spain','2026-01-10'),
(4,'Diego',NULL,'2026-01-12');
INSERT INTO orders VALUES
(101,1,800.00,'2026-02-01','completed'),
(102,1,300.00,'2026-02-03','completed'),
(103,2,1200.00,'2026-02-04','completed'),
(104,2,250.00,'2026-02-05','cancelled'),
(105,3,450.00,'2026-03-01','completed');
```

Instala el paquete en el entorno de Python:

```bash
python -m pip install mysql-connector-python
```

Configura las variables de entorno `MYSQL_HOST` (por defecto 127.0.0.1), `MYSQL_PORT` (3306), `MYSQL_USER` y `MYSQL_PASSWORD` con tu cuenta de laboratorio. No copies credenciales reales a los apuntes. Guarda el siguiente archivo como `lab_mysql.py` al lado de los ejemplos. En cada sesión de práctica importa `abrir`; las fichas que usan otras bibliotecas importan lo necesario en su propio código.

```python
import os
import mysql.connector
from decimal import Decimal
from datetime import date, datetime, timedelta

CONFIG = {
    "host": os.getenv("MYSQL_HOST", "127.0.0.1"),
    "port": int(os.getenv("MYSQL_PORT", "3306")),
    "user": os.environ["MYSQL_USER"],
    "password": os.environ["MYSQL_PASSWORD"],
    "database": "alldoc_connector_lab",
    "autocommit": False,
    "allow_local_infile": False,
}

def abrir(**opciones):
    return mysql.connector.connect(**(CONFIG | opciones))
```

```python
from lab_mysql import abrir, CONFIG
import mysql.connector
from decimal import Decimal
from datetime import date, datetime, timedelta
```

Ejecuta ese bloque de importaciones antes de cada ejemplo Python (excepto la instalación). `abrir()` devuelve una conexión nueva. En los ejemplos, `cnx` es la conexión y `cur` es el cursor. Se usa `with` para cerrarlos; el cierre no sustituye `commit()`. Los cursores de lectura se crean con `buffered=True` para ejemplos pequeños; la ficha de cursores explica cómo procesar grandes resultados sin búfer. `Decimal('800.00')` representa un importe exacto. Los ejemplos con `CREATE TEMPORARY TABLE` requieren permiso para tablas temporales y no dejan tablas persistentes al cerrar la conexión. Los ejemplos de TLS, procedimientos, failover y telemetría declaran sus requisitos propios.

## Fuentes

- [MySQL Connector/Python Developer Guide](https://dev.mysql.com/doc/connector-python/en/) — instalación, compatibilidad, API pública y temas especializados.
- [Referencia de API](https://dev.mysql.com/doc/connector-python/en/connector-python-reference.html) — clases, propiedades, métodos, conversión y constantes.
- [PEP 249 — Python Database API Specification v2.0](https://peps.python.org/pep-0249/) — cursor, excepciones, parámetros, transacciones y threadsafety.
- [Argumentos de conexión](https://dev.mysql.com/doc/connector-python/en/connector-python-connectargs.html) — TLS, autenticación, timeout, archivos de opciones, charset, pool, carga local y transporte.
- [Establecer conexiones](https://dev.mysql.com/doc/connector-python/en/connector-python-connecting.html) — configuración y archivos de opciones.
- [cursor()](https://dev.mysql.com/doc/connector-python/en/connector-python-api-mysqlconnection-cursor.html) — variantes de cursor.
- [execute()](https://dev.mysql.com/doc/connector-python/en/connector-python-api-mysqlcursor-execute.html) — parámetros y ejecución SQL.
- [Cursores preparados](https://dev.mysql.com/doc/connector-python/en/connector-python-api-mysqlcursorprepared.html) — protocolo binario.
- [Múltiples instrucciones](https://dev.mysql.com/doc/connector-python/en/connector-python-multi.html) — nextset, fetchsets y map_results.
- [Excepciones](https://dev.mysql.com/doc/connector-python/en/connector-python-api-errors.html) — categorías de errores.
- [Pooling](https://dev.mysql.com/doc/connector-python/en/connector-python-connection-pooling.html) — reutilización y tamaño fijo.
- [Conectividad asíncrona](https://dev.mysql.com/doc/connector-python/en/connector-python-asyncio.html) — mysql.connector.aio.
- [Telemetría](https://dev.mysql.com/doc/connector-python/en/connector-python-opentelemetry.html) — OpenTelemetry y requisitos.
- [Cambios 9.2.0](https://dev.mysql.com/doc/relnotes/connector-python/en/news-9-2-0.html) — eliminación de multi=True y adición de la API multisentencia.
- [Cambios 9.3.0](https://dev.mysql.com/doc/relnotes/connector-python/en/news-9-3-0.html) — advertencias y deprecación de stored_results.
- [Cambios 8.3.0](https://dev.mysql.com/doc/relnotes/connector-python/en/news-8-3-0.html) — aio y separación de X DevAPI.
- [MySQL 8.4: transacciones](https://dev.mysql.com/doc/refman/8.4/en/commit.html) — COMMIT, ROLLBACK y autocommit.
- [MySQL 8.4: commits implícitos](https://dev.mysql.com/doc/refman/8.4/en/implicit-commit.html) — comportamiento DDL.
- [MySQL 8.4: LOAD DATA](https://dev.mysql.com/doc/refman/8.4/en/load-data.html) — importación local y requisitos.
- [pandas.read_sql](https://pandas.pydata.org/docs/reference/api/pandas.read_sql.html) — conexiones SQLAlchemy y soporte DB-API.
- [SQLAlchemy: MySQL Connector/Python](https://docs.sqlalchemy.org/en/20/dialects/mysql.html#module-sqlalchemy.dialects.mysql.mysqlconnector) — dialecto mysqlconnector.
- [Python: csv](https://docs.python.org/3/library/csv.html), [json](https://docs.python.org/3/library/json.html), [unittest.mock](https://docs.python.org/3/library/unittest.mock.html) — formatos e integración de pruebas.

> Las fichas se editan en [content/analisis-de-datos/sqlalchemy](../content/analisis-de-datos/sqlalchemy). Este archivo conserva los datos y las fuentes de la versión 1.

# SQLAlchemy

**Clave** `sqlalchemy`

**Área** Análisis de datos / Python (ubicación propuesta para AllDoc).

**Resumen** Conectar Python con bases relacionales, ejecutar y construir SQL, gestionar transacciones y trabajar con datos mediante Core, ORM y Pandas.

**Alcance** Fundamentos, Core, SQL textual parametrizado, metadatos, DML, resultados, transacciones, integración con Pandas, ORM, rendimiento y extensiones avanzadas. Alembic y Pandas se identifican como bibliotecas externas. No pretende enumerar cada método interno de SQLAlchemy.

**Entorno** Python 3.10+, SQLAlchemy 2.0.50 (API 2.0), SQLite 3.39+ para la práctica local; Pandas 2.2+ para integración. Las fichas que solo compilan SQL para otros motores o requieren dependencias externas lo indican. No se requiere servidor para la mayoría de los ejemplos.

## Datos compartidos

Dataset ficticio de ventas: `clientes` (5), `pedidos` (7), `productos` (3), `detalles` (5). Cada pedido pertenece a un cliente; cada detalle pertenece a un pedido y un producto. Los detalles representan únicamente los pedidos completados. Montos y precios son enteros en unidades monetarias de ejemplo. Hay fechas repetidas, montos empatados, cupones nulos, un país nulo y un cliente sin pedidos.

Instala las dependencias con `python -m pip install "sqlalchemy>=2.0.40,<2.1" pandas`. Ejecuta la siguiente preparación antes de cada ejemplo (incluidos los de ORM), salvo que sea un comando de terminal. Los ejemplos son independientes: no acumules sus modificaciones. La preparación usa una base nueva en memoria; `ver()` imprime nombres de columnas y filas, y `valor()` imprime un único valor. Son ayudantes de la guía, no funciones de SQLAlchemy.

```python
import sqlalchemy as sa
from sqlalchemy import (
    create_engine, text, select, insert, update, delete, Table, Column,
    MetaData, Integer, String, Numeric, Date, ForeignKey, func, case,
    cast, literal, bindparam, and_, or_, not_, inspect
)
from datetime import date
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship, Session, sessionmaker

engine = create_engine("sqlite+pysqlite:///:memory:")
@sa.event.listens_for(engine, "connect")
def activar_fk(dbapi_connection, connection_record):
    dbapi_connection.execute("PRAGMA foreign_keys=ON")

metadata = MetaData()
clientes = Table("clientes", metadata,
    Column("id", Integer, primary_key=True),
    Column("nombre", String(60), nullable=False),
    Column("pais", String(30)),
    Column("alta", Date, nullable=False))
pedidos = Table("pedidos", metadata,
    Column("id", Integer, primary_key=True),
    Column("cliente_id", ForeignKey("clientes.id"), nullable=False),
    Column("monto", Integer, nullable=False),
    Column("fecha", Date, nullable=False),
    Column("estado", String(20), nullable=False),
    Column("cupon", String(20)))
productos = Table("productos", metadata,
    Column("id", Integer, primary_key=True),
    Column("nombre", String(60), nullable=False),
    Column("categoria", String(30)),
    Column("precio", Integer, nullable=False))
detalles = Table("detalles", metadata,
    Column("id", Integer, primary_key=True),
    Column("pedido_id", ForeignKey("pedidos.id"), nullable=False),
    Column("producto_id", ForeignKey("productos.id"), nullable=False),
    Column("cantidad", Integer, nullable=False),
    Column("precio", Integer, nullable=False))
metadata.create_all(engine)
with engine.begin() as conn:
    conn.execute(insert(clientes), [
        dict(id=i, nombre=n, pais=p, alta=date(2026, 1, d))
        for i,n,p,d in [(1,"Ana","MX",1),(2,"Luis","MX",2),
                        (3,"Marta","ES",3),(4,"Noa",None,4),(5,"Eva","ES",5)]])
    conn.execute(insert(pedidos), [
        dict(id=i, cliente_id=c, monto=m, fecha=date.fromisoformat(f), estado=e, cupon=k)
        for i,c,m,f,e,k in [(101,1,100,"2026-02-01","completed",None),
                           (102,1,200,"2026-02-03","completed","SAVE"),
                           (103,2,200,"2026-02-03","completed",None),
                           (104,2,50,"2026-02-04","cancelled",None),
                           (105,3,300,"2026-03-01","completed","SAVE"),
                           (106,3,100,"2026-03-02","completed",None),
                           (107,4,80,"2026-03-02","cancelled",None)]])
    conn.execute(insert(productos), [dict(id=i,nombre=n,categoria=c,precio=p)
        for i,n,c,p in [(1,"Mouse","Tech",100),(2,"Teclado","Tech",200),(3,"Silla","Hogar",300)]])
    conn.execute(insert(detalles), [dict(id=i,pedido_id=o,producto_id=p,cantidad=q,precio=v)
        for i,o,p,q,v in [(1,101,1,1,100),(2,102,1,2,100),(3,103,2,1,200),
                          (4,105,3,1,300),(5,106,1,1,100)]])

# Ayudantes de práctica (no forman parte de la API de SQLAlchemy).
def ver(stmt, params=None):
    with engine.connect() as conn:
        r = conn.execute(stmt, params or {})
        print(tuple(r.keys()))
        print(r.tuples().all())

def valor(stmt, params=None):
    with engine.connect() as conn:
        print(conn.execute(stmt, params or {}).scalar_one())
```

Para las fichas que usan `Cliente`, `Pedido` o `Sesion`, añade esta preparación después de la anterior. Las fichas que declaran otros modelos contienen su propia definición.

```python
class Base(DeclarativeBase):
    pass

class Cliente(Base):
    __table__ = clientes
    pedidos: Mapped[list["Pedido"]] = relationship(back_populates="cliente")

class Pedido(Base):
    __table__ = pedidos
    cliente: Mapped["Cliente"] = relationship(back_populates="pedidos")

# Los modelos reutilizan las tablas ya creadas; no crean otras.
Sesion = sessionmaker(engine)
```

Los resultados marcados como **Resultado** se comprobaron ejecutando el código localmente. Los marcados como **Resultado esperado** corresponden a comandos externos o ejemplos no ejecutados. Un ejemplo que compila SQL muestra el SQL generado, no un resultado del servidor. En las consultas sin orden explícito no se garantiza el orden de las filas.

## Fuentes

Documentación oficial de referencia, API 2.0 y bibliotecas complementarias.

- [Tutorial unificado: Core y ORM, ejecución, transacciones, metadatos y consultas.](https://docs.sqlalchemy.org/en/20/tutorial/)
- [Engine, URLs, drivers y opciones.](https://docs.sqlalchemy.org/en/20/core/engines.html)
- [Connection, Result, ejecución, transacciones y streaming.](https://docs.sqlalchemy.org/en/20/core/connections.html)
- [Pools y gestión de conexiones.](https://docs.sqlalchemy.org/en/20/core/pooling.html)
- [Excepciones y diagnóstico.](https://docs.sqlalchemy.org/en/20/core/exceptions.html)
- [MetaData, Table, Column y DDL.](https://docs.sqlalchemy.org/en/20/core/metadata.html)
- [Reflection e Inspector.](https://docs.sqlalchemy.org/en/20/core/reflection.html)
- [Claves, restricciones e índices.](https://docs.sqlalchemy.org/en/20/core/constraints.html)
- [Defaults, Identity, Sequence y Computed.](https://docs.sqlalchemy.org/en/20/core/defaults.html)
- [Tipos portables y específicos.](https://docs.sqlalchemy.org/en/20/core/type_basics.html)
- [Tipos personalizados y conversiones.](https://docs.sqlalchemy.org/en/20/core/custom_types.html)
- [Operadores y comparaciones.](https://docs.sqlalchemy.org/en/20/core/operators.html)
- [Expresiones, parámetros, case, cast y ventanas.](https://docs.sqlalchemy.org/en/20/core/sqlelement.html)
- [SELECT, JOIN, subconsultas, CTE y conjuntos.](https://docs.sqlalchemy.org/en/20/core/selectable.html)
- [Funciones SQL y agregaciones.](https://docs.sqlalchemy.org/en/20/core/functions.html)
- [INSERT, UPDATE, DELETE y RETURNING.](https://docs.sqlalchemy.org/en/20/core/dml.html)
- [SQLite y upsert.](https://docs.sqlalchemy.org/en/20/dialects/sqlite.html)
- [MySQL y upsert.](https://docs.sqlalchemy.org/en/20/dialects/mysql.html)
- [PostgreSQL y upsert.](https://docs.sqlalchemy.org/en/20/dialects/postgresql.html)
- [SQL Server y drivers.](https://docs.sqlalchemy.org/en/20/dialects/mssql.html)
- [Mapeo declarativo y CRUD ORM.](https://docs.sqlalchemy.org/en/20/orm/quickstart.html)
- [Session, identity map y persistencia.](https://docs.sqlalchemy.org/en/20/orm/session_basics.html)
- [Estados, merge, expunge, refresh y expire.](https://docs.sqlalchemy.org/en/20/orm/session_state_management.html)
- [Transacciones ORM y savepoints.](https://docs.sqlalchemy.org/en/20/orm/session_transaction.html)
- [Cardinalidad y relaciones.](https://docs.sqlalchemy.org/en/20/orm/basic_relationships.html)
- [Cascadas ORM.](https://docs.sqlalchemy.org/en/20/orm/cascades.html)
- [Estrategias de carga y unique.](https://docs.sqlalchemy.org/en/20/orm/queryguide/relationships.html)
- [Herencia y polimorfismo.](https://docs.sqlalchemy.org/en/20/orm/inheritance.html)
- [Híbridos, association proxy, automap y sharding.](https://docs.sqlalchemy.org/en/20/orm/extensions/index.html)
- [Control de versiones de entidades.](https://docs.sqlalchemy.org/en/20/orm/versioning.html)
- [Eventos de motor, conexión y pool.](https://docs.sqlalchemy.org/en/20/core/events.html)
- [AsyncEngine, AsyncSession y run_sync.](https://docs.sqlalchemy.org/en/20/orm/extensions/asyncio.html)
- [Perfilado, caché y rendimiento.](https://docs.sqlalchemy.org/en/20/faq/performance.html)
- [Migración de API 1.x a 2.0.](https://docs.sqlalchemy.org/en/20/changelog/migration_20.html)
- [Lectura de SQL y selección de API.](https://pandas.pydata.org/docs/reference/api/pandas.read_sql.html)
- [Parámetros, fechas, tipos y chunksize.](https://pandas.pydata.org/docs/reference/api/pandas.read_sql_query.html)
- [Lectura de tablas.](https://pandas.pydata.org/docs/reference/api/pandas.read_sql_table.html)
- [Escritura, tipos y transacciones.](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.to_sql.html)
- [Configuración, revisiones y actualización.](https://alembic.sqlalchemy.org/en/latest/tutorial.html)
- [Autogeneración y limitaciones.](https://alembic.sqlalchemy.org/en/latest/autogenerate.html)

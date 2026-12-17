---
titulo: SQLAlchemy y pandas.read_sql
orden: 30
busqueda:
  - SQLAlchemy y pandas.read_sql
  - Leer una consulta parametrizada con SQLAlchemy
  - Integración con análisis de datos
plantilla: curso
---

## Explicación

SQLAlchemy proporciona el dialecto `postgresql+psycopg`; pandas puede usar su engine o conexión para consultar SQL.

## Ejemplo [1] · Leer una consulta parametrizada con SQLAlchemy

```python
import pandas as pd
from sqlalchemy import create_engine, text
from sqlalchemy.engine import URL
# URL base de SQLAlchemy; Psycopg usa DSN para establecer cada conexión.
engine = create_engine(URL.create("postgresql+psycopg"), creator=lambda: psycopg.connect(DSN))
try:
    with engine.connect() as c:
        df = pd.read_sql(text("SELECT id FROM pedidos WHERE estado=:estado ORDER BY id"), c, params={"estado":"completed"})
        print(df["id"].tolist())
finally:
    engine.dispose()
```

SQLAlchemy y pandas no forman parte de Psycopg.

### Resultado

`[101, 102, 103, 105]`.

## Para recordar

SQLAlchemy y pandas no forman parte de Psycopg.

## Nota

Instalar pandas y SQLAlchemy 2.x. El estilo `:estado` corresponde a sqlalchemy.text(), no a cursor.execute de Psycopg.

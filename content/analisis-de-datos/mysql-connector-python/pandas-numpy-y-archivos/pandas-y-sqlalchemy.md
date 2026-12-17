---
titulo: Pandas y SQLAlchemy
orden: 20
busqueda:
  - read_sql
  - engine
  - mysql+mysqlconnector
plantilla: curso
---

## Explicación

Para pd.read_sql con MySQL usa un engine SQLAlchemy; el soporte DB-API directo de pandas se limita a sqlite3.

## Ejemplo [1] · Leer una consulta parametrizada

```python
import pandas as pd
from sqlalchemy import create_engine, URL, text
url = URL.create("mysql+mysqlconnector", username=CONFIG["user"], password=CONFIG["password"], host=CONFIG["host"], port=CONFIG["port"], database=CONFIG["database"])
engine = create_engine(url)
try:
    with engine.connect() as conn:
        df = pd.read_sql(text("SELECT name FROM customers WHERE customer_id=:id"), conn, params={"id":1})
        print(df.iloc[0,0])
finally:
    engine.dispose()
```

### Resultado

Ana.

## Para recordar

SQLAlchemy puede usar este conector como driver; no es el mismo paquete.

## Nota

Instala pandas y sqlalchemy; URL.create evita construir manualmente una URL con credenciales.

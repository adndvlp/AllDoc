---
titulo: Carga de CSV, Excel y JSON
orden: 20
busqueda:
  - Carga de CSV, Excel y JSON
  - Cargar un CSV pequeño en una tabla
plantilla: curso
---

## Explicación

Pandas puede leer archivos y convertirlos en registros; SQLAlchemy inserta esos registros en tablas.

## Ejemplo [1] · Cargar un CSV pequeño en una tabla

```python probar
import pandas as pd
from io import StringIO
df=pd.read_csv(StringIO("id,nombre,categoria,precio\n4,Mesa,Hogar,400\n"))
with engine.begin() as c:
    df.to_sql("productos",c,if_exists="append",index=False)
valor(select(func.count()).select_from(productos))
```

Conserva tipos, valida claves y evita replace sobre tablas de producción.

### Resultado · Ver resultado

4

## Para recordar

Conserva tipos, valida claves y evita replace sobre tablas de producción.

## Nota

Para Excel usa pd.read_excel() con el motor necesario; para JSON pd.read_json() o json.load().

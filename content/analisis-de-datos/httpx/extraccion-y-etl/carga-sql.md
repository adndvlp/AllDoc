---
titulo: Carga SQL
orden: 80
busqueda:
  - sqlite3
  - INSERT
  - upsert
  - SQL
  - ETL
plantilla: curso
---

## Explicación

Usa un driver o biblioteca de base de datos para guardar los registros extraídos. HTTPX no reemplaza al cliente SQL.

## Ejemplo [1] · Cargar pedidos en SQLite de memoria

```python probar
import sqlite3
from contextlib import closing
with closing(sqlite3.connect(":memory:")) as db, db:
    db.execute("CREATE TABLE pedidos (id INTEGER PRIMARY KEY, importe INTEGER)")
    db.executemany("INSERT INTO pedidos VALUES (?, ?)", [(x["id"], x["importe"]) for x in PEDIDOS])
    print(db.execute("SELECT SUM(importe) FROM pedidos").fetchone()[0])
```

Usa parámetros SQL y una clave única para prevenir duplicados.

### Resultado

`2500`.

## Para recordar

Usa parámetros SQL y una clave única para prevenir duplicados.

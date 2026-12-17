---
titulo: to_sql()
orden: 40
busqueda:
  - to_sql
  - index
  - DataFrame a SQL
plantilla: curso
---

## Explicación

Escribe un DataFrame en una tabla de SQLite.

## Ejemplo [1] · Cargar metas comerciales

```python probar
import pandas as pd
df = pd.DataFrame({"pais": ["Mexico", "Spain"], "meta": [40000, 10000]})
df.to_sql("metas", con, index=False, if_exists="fail")
print(con.execute("SELECT * FROM metas ORDER BY pais").fetchall())
```

Los datos pasan de pandas a SQLite.

### Resultado

`[('Mexico', 40000), ('Spain', 10000)]`.

## Para recordar

index=False evita guardar el índice de pandas como columna.

## Nota

Con una conexión sqlite3 directa, pandas documenta que no se puede revertir la inserción mediante rollback de to_sql; no presupongas atomicidad externa.

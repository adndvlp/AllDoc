---
titulo: CREATE TABLE y CREATE INDEX
orden: 20
busqueda:
  - crear tabla
  - índice
  - DDL
plantilla: curso
---

## Explicación

CREATE TABLE define columnas y restricciones; CREATE INDEX crea una estructura que puede acelerar búsquedas.

## Ejemplo [1] · Preparar una tabla de métricas

```python probar
con.execute("CREATE TABLE metricas (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL)")
con.execute("CREATE INDEX ix_metricas_nombre ON metricas(nombre)")
print(con.execute("SELECT name FROM sqlite_schema WHERE name LIKE '%metricas%' ORDER BY name").fetchall())
```

Los nombres aparecen en el catálogo de SQLite.

### Resultado

`[('ix_metricas_nombre',), ('metricas',)]`.

## Para recordar

Un índice no sustituye las restricciones.

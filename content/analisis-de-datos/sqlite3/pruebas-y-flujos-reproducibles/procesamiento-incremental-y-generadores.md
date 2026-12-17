---
titulo: Procesamiento incremental y generadores
orden: 30
busqueda:
  - batch
  - streaming
  - generador
  - ETL
plantilla: curso
---

## Explicación

Combina iteración o fetchmany con executemany para procesar registros sin cargar todo en memoria.

## Ejemplo [1] · Copiar ids por lotes

```python probar
with closing(sqlite3.connect(":memory:", autocommit=False)) as destino:
    with destino:
        destino.execute("CREATE TABLE ids(id INTEGER PRIMARY KEY)")
        cur = con.execute("SELECT id FROM pedidos ORDER BY id")
        while bloque := cur.fetchmany(2):
            destino.executemany("INSERT INTO ids VALUES (?)", bloque)
    print(destino.execute("SELECT COUNT(*) FROM ids").fetchone())
```

Cada bloque se inserta sin construir una lista con todos los registros.

### Resultado

`(5,)`.

## Para recordar

Si origen y destino son distintos, conserva sus cursores separados.

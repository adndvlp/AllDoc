---
titulo: ATTACH y DETACH DATABASE
orden: 70
busqueda:
  - attach database
  - detach
  - database_list
plantilla: curso
---

## Explicación

ATTACH incorpora otra base bajo un nombre de esquema; DETACH la separa.

## Ejemplo [1] · Consultar una base auxiliar

```python probar
con.execute("ATTACH DATABASE ? AS auxiliar", (":memory:",))
con.execute("CREATE TABLE auxiliar.metas(monto INTEGER)")
con.execute("INSERT INTO auxiliar.metas VALUES (10000)")
print(con.execute("SELECT monto FROM auxiliar.metas").fetchone())
print([r[1] for r in con.execute("PRAGMA database_list")])
con.execute("DETACH DATABASE auxiliar")
```

DETACH libera la base auxiliar.

### Resultado

`(10000,)`; `['main', 'auxiliar']`.

## Para recordar

Usa esquema.tabla para distinguir bases.

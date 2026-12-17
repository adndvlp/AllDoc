---
titulo: HSTORE y register_hstore
orden: 80
busqueda:
  - HSTORE y register_hstore
  - Consultar un mapa de atributos
  - JSON y otros tipos PostgreSQL
plantilla: curso
---

## Explicación

HSTORE es una extensión PostgreSQL para pares texto-texto. Su adaptador puede convertir un valor a dict.

## Ejemplo [1] · Consultar un mapa de atributos

```python
from psycopg.types import TypeInfo
from psycopg.types.hstore import register_hstore
info = TypeInfo.fetch(conn, "hstore")
if info is not None:
    register_hstore(info, conn)
    with conn.cursor() as c:
        print(c.execute("SELECT 'canal=>web'::hstore").fetchone()[0])
else:
    print("HSTORE no instalado")
```

No es JSON; necesita la extensión instalada y registrada.

### Resultado

`{'canal': 'web'}` si HSTORE está accesible en search_path; de otro modo, el mensaje indicado.

## Para recordar

No es JSON; necesita la extensión instalada y registrada.

## Nota

Un administrador debe habilitar la extensión si se requiere.

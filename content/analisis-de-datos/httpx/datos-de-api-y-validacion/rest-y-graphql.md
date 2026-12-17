---
titulo: REST y GraphQL
orden: 50
busqueda:
  - REST
  - GraphQL
  - query
  - variables
plantilla: curso
---

## Explicación

REST suele exponer recursos mediante rutas y métodos; GraphQL recibe una consulta que selecciona campos según su esquema.

## Ejemplo [1] · Consultar un campo GraphQL

```python probar
with demo() as c:
    r = c.post("/graphql", json={"query": "{ pedidos { id } }"}).raise_for_status()
    d = r.json()
    if d.get("errors"):
        raise ValueError(d["errors"])
    print(d["data"]["pedidos"])
```

GraphQL puede devolver HTTP 200 con una lista `errors`.

### Resultado

`[{'id': 1}]`; el servidor simulado no ejecuta GraphQL.

## Para recordar

GraphQL puede devolver HTTP 200 con una lista `errors`.

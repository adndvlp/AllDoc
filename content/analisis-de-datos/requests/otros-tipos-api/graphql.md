---
titulo: GraphQL
orden: 30
busqueda:
  - GraphQL query variables errors
plantilla: curso
---

## Explicación

GraphQL suele recibir una consulta y variables en un cuerpo JSON. Puede devolver errores de aplicación junto con HTTP 200.

## Ejemplo [1] · Preparar una consulta GraphQL hipotética

```python probar
p = requests.Request("POST", "https://example.com/graphql", json={"query": "query ($id: ID!) { order(id: $id) { amount } }", "variables": {"id": "101"}}).prepare()
print(p.headers["Content-Type"])
```

Verifica también el campo errors de la respuesta.

### Resultado

application/json; solo se prepara el cuerpo.

## Para recordar

Verifica también el campo errors de la respuesta.

## Nota

Necesita un endpoint GraphQL real con ese esquema para ejecutarse.

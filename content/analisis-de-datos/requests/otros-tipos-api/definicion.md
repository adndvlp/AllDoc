---
titulo: Otros tipos de API
orden: 10
busqueda:
  - REST
  - GraphQL
  - SOAP
  - OpenAPI
plantilla: curso
---

## Explicación

Requests transporta mensajes HTTP independientemente de si la API usa REST, GraphQL, SOAP u otro contrato.

## Ejemplo [1] · Preparar una consulta REST

```python probar
p = requests.Request("GET", BASE + "/orders/101").prepare()
print(p.method, p.path_url)
```

La biblioteca no interpreta automáticamente cada protocolo de aplicación.

### Resultado

GET /orders/101.

## Para recordar

La biblioteca no interpreta automáticamente cada protocolo de aplicación.

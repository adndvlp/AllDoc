---
titulo: OpenAPI, Swagger y versionado
orden: 20
busqueda:
  - swagger
  - OpenAPI
  - v1
  - api version
plantilla: curso
---

## Explicación

OpenAPI describe rutas, métodos, parámetros, autenticación y esquemas. Las versiones pueden expresarse en ruta, encabezado u otra convención.

## Ejemplo [1] · Preparar una ruta versionada hipotética

```python probar
p = requests.Request("GET", "https://example.com/v1/orders", params={"limit": 2}).prepare()
print(p.path_url)
```

Consulta la versión y los campos documentados, no deduzcas el contrato.

### Resultado

/v1/orders?limit=2; no se envía tráfico.

## Para recordar

Consulta la versión y los campos documentados, no deduzcas el contrato.

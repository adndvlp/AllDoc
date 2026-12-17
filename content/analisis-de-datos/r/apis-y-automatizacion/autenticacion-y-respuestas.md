---
titulo: Autenticación y respuestas
orden: 20
busqueda:
  - token
  - HTTP status
  - response
  - autenticación
plantilla: curso
---

## Explicación

`req_auth_bearer_token()` adjunta un token; `req_perform()` ejecuta; `resp_body_json()` interpreta una respuesta JSON.

## Ejemplo [1] · Preparar autenticación sin ejecutar

```r
token <- "TOKEN_DE_EJEMPLO_NO_REAL"
req <- httr2::request("https://example.org") |> httr2::req_auth_bearer_token(token)
inherits(req, "httr2_request")
```

No se envía la petición ni se usa un token real. Practica este ejemplo en una instalación de R con el entorno indicado en la ficha.

### Resultado

`TRUE`.

## Para recordar

Usa variables de entorno y evita imprimir secretos.

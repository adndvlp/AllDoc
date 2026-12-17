---
titulo: APIs y automatización
orden: 10
busqueda:
  - API
  - HTTP
  - GET
  - httr2
  - JSON
plantilla: curso
---

## Explicación

Una API HTTP intercambia solicitudes y respuestas; httr2 construye y ejecuta solicitudes, y jsonlite interpreta contenido JSON.

## Ejemplo [1] · Construir una solicitud sin enviarla

```r
req <- httr2::request("https://example.org") |> httr2::req_url_query(page = 2)
req
```

Construir el objeto no hace una llamada de red. Practica este ejemplo en una instalación de R con el entorno indicado en la ficha.

### Resultado

Solicitud GET a https://example.org/?page=2 (representación según versión).

## Para recordar

Comprueba código de estado, estructura y paginación antes de analizar.

## Nota

Requiere httr2.

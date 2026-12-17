---
titulo: Download y APIs HTTP
orden: 20
busqueda:
  - Integraciones y desarrollo
  - Download y APIs HTTP
  - Leer JSON de prueba
plantilla: curso
---

## Explicación

Download realiza peticiones HTTP usando URLs de entrada y devuelve respuesta y metadatos.

## Ejemplo [1] · Leer JSON de prueba

1. Text Input url=https://httpbin.org/json; Download GET; revisa encabezados y aplica JSON Parse a DownloadData si hay respuesta válida.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

HTTP 200 y campos del JSON de ejemplo si el servicio está disponible.

## Para recordar

Comprueba el código HTTP antes de analizar el cuerpo; protege tokens.

## Nota

Requiere red; la respuesta externa puede cambiar.

---
titulo: Errores y timeout
orden: 10
busqueda:
  - excepciones
  - errores HTTP
plantilla: curso
---

## Explicación

Requests distingue fallos de transporte de respuestas HTTP con error. raise_for_status() convierte códigos 4xx y 5xx en HTTPError.

## Ejemplo [1] · Capturar un error HTTP

```python probar
try:
    r = requests.get(BASE + "/orders/999", timeout=5)
    r.raise_for_status()
except requests.exceptions.HTTPError as e:
    print(e.response.status_code)
```

Una respuesta 404 no lanza automáticamente una excepción.

### Resultado

404\.

## Para recordar

Una respuesta 404 no lanza automáticamente una excepción.

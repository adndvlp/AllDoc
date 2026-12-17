---
titulo: raise_for_status y HTTPError
orden: 40
busqueda:
  - raise for status
  - HTTPError
plantilla: curso
---

## Explicación

raise_for_status no devuelve los datos: lanza HTTPError si la respuesta es 4xx o 5xx.

## Ejemplo [1] · Rechazar un error del servidor

```python probar
try:
    r = requests.get(BASE + "/status/503", timeout=5)
    r.raise_for_status()
except requests.exceptions.HTTPError as e:
    print(e.response.status_code)
```

Llama al método antes de procesar los datos.

### Resultado

503\.

## Para recordar

Llama al método antes de procesar los datos.

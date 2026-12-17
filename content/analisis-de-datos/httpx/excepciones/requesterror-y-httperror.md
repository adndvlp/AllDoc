---
titulo: RequestError y HTTPError
orden: 30
busqueda:
  - error general
  - captura
  - red
plantilla: curso
---

## Explicación

RequestError agrupa fallos de petición; HTTPError es la base común de RequestError y HTTPStatusError.

## Ejemplo [1] · Capturar una conexión fallida

```python probar
with demo() as c:
    try:
        c.get("/conexion")
    except httpx.RequestError as e:
        print(type(e).__name__, e.request.url.path)
```

Captura primero las excepciones específicas.

### Resultado

`ConnectError /conexion`.

## Para recordar

Captura primero las excepciones específicas.

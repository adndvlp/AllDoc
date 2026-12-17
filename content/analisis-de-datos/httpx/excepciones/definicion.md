---
titulo: Excepciones
orden: 10
busqueda:
  - try
  - except
  - HTTPError
  - RequestError
plantilla: curso
---

## Explicación

HTTPX distingue una respuesta HTTP no exitosa de una petición que no pudo completarse por problemas de transporte.

## Ejemplo [1] · Manejar ambos casos

```python probar
with demo() as c:
    for ruta in ("/status/404", "/conexion"):
        try:
            c.get(ruta).raise_for_status()
        except httpx.HTTPStatusError:
            print("estado")
        except httpx.RequestError:
            print("petición")
```

Un 404 es una respuesta; un fallo de conexión puede no tener respuesta.

### Resultado

`estado` y `petición`.

## Para recordar

Un 404 es una respuesta; un fallo de conexión puede no tener respuesta.

---
titulo: Diferencias de configuración
orden: 20
busqueda:
  - allow_redirects
  - follow_redirects
  - proxies
  - timeout
plantilla: curso
---

## Explicación

HTTPX no sigue redirecciones por defecto, tiene timeouts predeterminados y usa `proxy` para un proxy único; Requests usa otras opciones.

## Ejemplo [1] · Configurar comportamiento explícito

```python probar
with demo(follow_redirects=True, timeout=10) as c:
    print(c.get("/redirect").status_code)
```

En HTTPX 0.28 se eliminó `proxies`; usa `proxy` o `mounts`.

### Resultado

`200`.

## Para recordar

En HTTPX 0.28 se eliminó `proxies`; usa `proxy` o `mounts`.

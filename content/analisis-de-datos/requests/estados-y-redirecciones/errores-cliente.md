---
titulo: 400, 401, 403, 404, 405, 408, 409 y 422
orden: 30
busqueda:
  - errores API
  - 400 401 403 404 405 408 409 422
plantilla: curso
---

## Explicación

400 petición incorrecta; 401 credenciales; 403 acceso denegado; 404 no encontrado; 405 método no permitido; 408 espera del servidor agotada; 409 conflicto; 422 contenido no procesable.

## Ejemplo [1] · Distinguir acceso de ausencia

```python probar
for code in (401, 403, 404):
    r = requests.get(f"{BASE}/status/{code}", timeout=5)
    print(r.status_code, r.ok)
```

Corrige la causa antes de reintentar un error de cliente.

### Resultado

401 False; 403 False; 404 False (una línea cada uno).

## Para recordar

Corrige la causa antes de reintentar un error de cliente.

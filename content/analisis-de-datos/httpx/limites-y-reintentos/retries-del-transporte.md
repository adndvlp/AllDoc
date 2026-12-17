---
titulo: Retries del transporte
orden: 30
busqueda:
  - HTTPTransport retries
  - conexión
plantilla: curso
---

## Explicación

`HTTPTransport(retries=n)` reintenta ConnectError y ConnectTimeout en el transporte real. No reintenta por sí mismo 429 ni 503.

## Ejemplo [1] · Configurar dos reintentos de conexión

```python probar
with httpx.Client(transport=httpx.HTTPTransport(retries=2)) as c:
    print(c.is_closed)
```

Para otros fallos necesitas una política explícita.

### Resultado

`False`; la política queda configurada sin conexión real.

## Para recordar

Para otros fallos necesitas una política explícita.

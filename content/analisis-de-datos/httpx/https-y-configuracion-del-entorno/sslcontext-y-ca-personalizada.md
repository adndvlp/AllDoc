---
titulo: SSLContext y CA personalizada
orden: 20
busqueda:
  - ssl.create_default_context
  - cafile
  - certificados CA
plantilla: curso
---

## Explicación

`verify` acepta un `ssl.SSLContext` para elegir autoridades de confianza o configurar TLS.

## Ejemplo [1] · Crear un contexto TLS

```python probar
import ssl
ctx = ssl.create_default_context()
with httpx.Client(verify=ctx) as c:
    print(ctx.check_hostname)
```

Una CA personalizada debe ser de confianza para tu organización.

### Resultado

`True`.

## Para recordar

Una CA personalizada debe ser de confianza para tu organización.

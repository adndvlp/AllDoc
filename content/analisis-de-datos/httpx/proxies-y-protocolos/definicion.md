---
titulo: Proxies y protocolos
orden: 10
busqueda:
  - proxy
  - forward
  - tunnel
  - SOCKS
plantilla: curso
---

## Explicación

Un proxy intermedia las conexiones entre cliente y destino. HTTPX admite configuración explícita o desde el entorno.

## Ejemplo [1] · Configurar un proxy HTTP

```python probar
with httpx.Client(proxy="http://proxy.example:8080") as c:
    print(c.is_closed)
```

Usa únicamente proxies autorizados y de confianza.

### Resultado

`False`; no se intenta conectar al proxy.

## Para recordar

Usa únicamente proxies autorizados y de confianza.

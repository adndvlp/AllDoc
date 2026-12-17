---
titulo: HTTP/1.1 y HTTP/2
orden: 50
busqueda:
  - http2
  - h2
  - http_version
plantilla: curso
---

## Explicación

HTTPX admite HTTP/1.1 y puede habilitar HTTP/2 con `http2=True`; la versión efectiva depende del servidor y la negociación.

## Ejemplo [1] · Consultar el protocolo negociado

```python
with httpx.Client(http2=True) as c:
    r = c.get("https://www.python-httpx.org/")
    print(r.http_version)
```

Instala `python -m pip install "httpx[http2]==0.28.1"`. Usa Python local con Internet y el extra HTTP/2.

### Resultado

`HTTP/2` si se negocia; de lo contrario, puede ser HTTP/1.1.

## Para recordar

Instala `python -m pip install "httpx[http2]==0.28.1"`.

## Nota

Requiere Internet y el extra http2.

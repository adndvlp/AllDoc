---
titulo: SOCKS
orden: 30
busqueda:
  - SOCKS5
  - socksio
  - httpx[socks]
plantilla: curso
---

## Explicación

HTTPX admite proxy SOCKS con la dependencia opcional correspondiente.

## Ejemplo [1] · Configurar un proxy SOCKS

```python
with httpx.Client(proxy="socks5://localhost:1080") as c:
    print(c.is_closed)
```

Instala `python -m pip install "httpx[socks]==0.28.1"`. Ejecuta la configuración en Python local con el extra SOCKS.

### Resultado

`False` si está instalada la dependencia; no se conecta aún.

## Para recordar

Instala `python -m pip install "httpx[socks]==0.28.1"`.

## Nota

Requiere el extra socks; una petición real requiere un proxy activo.

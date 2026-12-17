---
titulo: SSLError, ProxyError e InvalidURL
orden: 80
busqueda:
  - SSL error
  - proxy error
  - invalid URL
plantilla: curso
---

## Explicación

SSLError y ProxyError identifican problemas TLS y de proxy; InvalidURL indica una URL no válida.

## Ejemplo [1] · Probar el manejo de URL inválida

```python probar
try:
    requests.get("http://", timeout=5)
except requests.exceptions.InvalidURL:
    print("URL inválida")
```

No desactives seguridad para silenciar el error.

### Resultado

URL inválida.

## Para recordar

No desactives seguridad para silenciar el error.

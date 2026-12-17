---
titulo: HTTPS y TLS
orden: 40
busqueda:
  - HTTPS
  - SSL
  - TLS
plantilla: curso
---

## Explicación

HTTPS añade cifrado y autenticación del servidor mediante TLS. Requests verifica certificados por defecto.

## Ejemplo [1] · Preparar una URL HTTPS

```python probar
p = requests.Request("GET", "https://example.com").prepare()
print(p.url.startswith("https://"))
```

No uses verify=False para solucionar fallos de certificados.

### Resultado

True; no se envía tráfico.

## Para recordar

No uses verify=False para solucionar fallos de certificados.

## Nota

El servidor local usa HTTP; la verificación real necesita un servidor HTTPS.

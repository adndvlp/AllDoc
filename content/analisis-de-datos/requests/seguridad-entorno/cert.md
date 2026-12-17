---
titulo: cert y mTLS
orden: 30
busqueda:
  - cert
  - mTLS
  - client certificate
plantilla: curso
---

## Explicación

cert permite indicar un certificado de cliente y, si corresponde, una clave privada para autenticación mutua TLS.

## Ejemplo [1] · Configurar rutas de certificados

```python probar
with requests.Session() as s:
    s.cert = ("cliente.pem", "cliente-key.pem")
    print(s.cert)
```

cert autentica al cliente; verify verifica al servidor.

### Resultado

('cliente.pem', 'cliente-key.pem'); solo configuración.

## Para recordar

cert autentica al cliente; verify verifica al servidor.

## Nota

Para enviar realmente se requieren archivos válidos y un servidor HTTPS compatible. Requests no admite claves privadas cifradas en este parámetro.

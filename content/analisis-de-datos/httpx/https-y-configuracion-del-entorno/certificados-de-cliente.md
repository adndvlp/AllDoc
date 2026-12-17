---
titulo: Certificados de cliente
orden: 30
busqueda:
  - mTLS
  - client cert
  - load_cert_chain
plantilla: curso
---

## Explicación

En TLS mutuo el cliente también presenta un certificado y su clave. Usa un contexto SSL con `load_cert_chain`.

## Ejemplo [1] · Configurar TLS mutuo

```python
import ssl
ctx = ssl.create_default_context(cafile="ca.pem")
ctx.load_cert_chain("cliente.pem", "cliente.key")
with httpx.Client(verify=ctx) as c:
    r = c.get("https://api.example")
```

Requiere certificados reales; evita el argumento cert obsoleto en 0.28. Usa un entorno Python local con certificados y un servidor HTTPS.

### Resultado

Con archivos y servidor válidos, el cliente puede autenticarse por TLS; el estado depende del servicio.

## Para recordar

Requiere certificados reales; evita el argumento cert obsoleto en 0.28.

## Nota

Requiere CA, certificado, clave y URL reales. No se ejecuta en el mock.

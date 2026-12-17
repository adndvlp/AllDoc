---
titulo: TLS y certificados
orden: 20
busqueda:
  - ssl_ca
  - ssl_cert
  - ssl_key
  - tls_versions
plantilla: curso
---

## Explicación

ssl_ca, ssl_verify_cert y ssl_verify_identity validan la cadena y el nombre del servidor.

## Ejemplo [1] · Abrir una conexión TLS verificada

```python
with abrir(host="mysql.lab.example", ssl_ca="ca.pem", ssl_verify_cert=True, ssl_verify_identity=True, tls_versions=["TLSv1.2","TLSv1.3"]) as cnx:
    print(cnx.connected)
```

### Resultado

True si el host y certificado son válidos; error si la validación falla.

## Para recordar

No desactives la validación en producción.

## Nota

Host y archivo ilustrativos: reemplázalos por los de tu laboratorio TLS. Para autenticación mutua añade ssl_cert y ssl_key según el servidor.

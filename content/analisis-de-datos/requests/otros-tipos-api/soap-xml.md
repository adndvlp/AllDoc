---
titulo: SOAP y XML
orden: 40
busqueda:
  - SOAP
  - XML
  - WSDL
plantilla: curso
---

## Explicación

SOAP usa mensajes XML con una envoltura y reglas definidas por el servicio. Requests puede transmitirlos como bytes.

## Ejemplo [1] · Preparar una envoltura SOAP 1.2

```python probar
body = b'<env:Envelope xmlns:env="http://www.w3.org/2003/05/soap-envelope"><env:Body/></env:Envelope>'
p = requests.Request("POST", "https://example.com/soap", data=body, headers={"Content-Type": "application/soap+xml"}).prepare()
print(p.headers["Content-Type"])
```

La versión SOAP determina encabezados y formato.

### Resultado

application/soap+xml; no se invoca una operación real.

## Para recordar

La versión SOAP determina encabezados y formato.

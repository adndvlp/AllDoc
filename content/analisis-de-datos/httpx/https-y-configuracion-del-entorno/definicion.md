---
titulo: HTTPS y configuración del entorno
orden: 10
busqueda:
  - HTTPS
  - TLS
  - SSL
  - certificados
plantilla: curso
---

## Explicación

HTTPS usa TLS para proteger la comunicación y autenticar el servidor con certificados. HTTPX verifica certificados de forma predeterminada.

## Ejemplo [1] · Construir un cliente con verificación

```python probar
with httpx.Client(verify=True) as c:
    print(c.is_closed)
```

No desactives verify para resolver errores de certificados en producción.

### Resultado

`False`; el cliente está abierto, sin establecer una conexión.

## Para recordar

No desactives verify para resolver errores de certificados en producción.

---
titulo: Seguridad y entorno
orden: 10
busqueda:
  - TLS
  - verify
  - proxy
  - trust_env
plantilla: curso
---

## Explicación

Requests puede usar certificados, proxies y credenciales configurados por el entorno. Estas opciones afectan cómo se establece la conexión.

## Ejemplo [1] · Consultar la configuración segura

```python probar
with requests.Session() as s:
    print(s.verify, s.trust_env)
```

Mantén la verificación TLS activada en producción.

### Resultado

True True.

## Para recordar

Mantén la verificación TLS activada en producción.

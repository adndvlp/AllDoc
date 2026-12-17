---
titulo: trust_env y .netrc
orden: 50
busqueda:
  - trust_env
  - netrc
  - configuración externa
plantilla: curso
---

## Explicación

trust_env controla el uso de configuraciones del entorno, incluidos proxies, certificados CA de entorno y autenticación netrc.

## Ejemplo [1] · Aislar una sesión local del entorno

```python probar
with requests.Session() as s:
    s.trust_env = False
    print(s.get(BASE + "/orders/101", timeout=5).status_code)
```

Desactivarlo cambia más que el proxy; hazlo solo de forma deliberada.

### Resultado

200\.

## Para recordar

Desactivarlo cambia más que el proxy; hazlo solo de forma deliberada.

---
titulo: trust_env
orden: 40
busqueda:
  - entorno
  - trust_env
  - configuración proxy
plantilla: curso
---

## Explicación

HTTPX usa por defecto variables de entorno de proxies y certificados. `trust_env=False` desactiva esa configuración implícita.

## Ejemplo [1] · Ignorar configuración del entorno

```python probar
with httpx.Client(trust_env=False) as c:
    print(c.trust_env)
```

Útil para aislar pruebas de configuración externa.

### Resultado

`False`.

## Para recordar

Útil para aislar pruebas de configuración externa.

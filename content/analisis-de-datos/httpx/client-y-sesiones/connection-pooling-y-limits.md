---
titulo: Connection pooling y Limits
orden: 50
busqueda:
  - max_connections
  - max_keepalive_connections
  - keepalive_expiry
plantilla: curso
---

## Explicación

Un cliente real reutiliza conexiones. `Limits` ajusta conexiones totales, persistentes y caducidad de conexiones inactivas.

## Ejemplo [1] · Configurar límites de un cliente real

```python probar
limites = httpx.Limits(max_connections=10, max_keepalive_connections=5, keepalive_expiry=30)
with httpx.Client(limits=limites) as c:
    print(c.is_closed)
```

Un mock no establece conexiones reales.

### Resultado

`False` mientras está abierto; no se realizan peticiones.

## Para recordar

Un mock no establece conexiones reales.

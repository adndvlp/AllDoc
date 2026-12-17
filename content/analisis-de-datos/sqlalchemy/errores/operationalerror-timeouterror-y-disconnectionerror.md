---
titulo: OperationalError, TimeoutError y DisconnectionError
orden: 40
busqueda:
  - OperationalError, TimeoutError y DisconnectionError
  - Simular un fallo operativo controlado
plantilla: curso
---

## Explicación

OperationalError suele envolver fallos operativos del driver; TimeoutError puede venir del pool; DisconnectionError se usa en gestión de conexiones.

## Ejemplo [1] · Simular un fallo operativo controlado

```python probar
try:
    raise sa.exc.OperationalError("SELECT 1", {}, Exception("demo"))
except sa.exc.OperationalError as e:
    print(type(e).__name__)
```

Reintenta solo fallos transitorios y operaciones seguras; no cualquier excepción.

### Resultado · Ver resultado

OperationalError

## Para recordar

Reintenta solo fallos transitorios y operaciones seguras; no cualquier excepción.

## Nota

Ejemplo simulado, no representa una caída real de la base.

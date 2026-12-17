---
titulo: Cookies y sesiones
orden: 10
busqueda:
  - Session
  - sesión
  - connection pooling
plantilla: curso
---

## Explicación

Session conserva configuración y cookies entre peticiones, y reutiliza conexiones HTTP cuando es posible.

## Ejemplo [1] · Conservar una cookie entre peticiones

```python probar
with requests.Session() as s:
    s.get(BASE + "/login", timeout=5)
    r = s.get(BASE + "/cookie", timeout=5)
    print(r.json()["cookie"])
```

Usa with para cerrar la sesión al terminar.

### Resultado

sid=demo.

## Para recordar

Usa with para cerrar la sesión al terminar.

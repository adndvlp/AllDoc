---
titulo: close y context manager
orden: 60
busqueda:
  - session.close
  - with
plantilla: curso
---

## Explicación

Session.close libera sus adaptadores y pools. El bloque with lo ejecuta al salir, incluso ante excepciones.

## Ejemplo [1] · Cerrar automáticamente la sesión

```python probar
with requests.Session() as s:
    r = s.get(BASE + "/orders/101", timeout=5)
print(r.json()["id"])
```

Cierra también las respuestas en streaming.

### Resultado

101; la respuesta ya descargada sigue disponible.

## Para recordar

Cierra también las respuestas en streaming.

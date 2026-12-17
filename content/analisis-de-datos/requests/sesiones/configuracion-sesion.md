---
titulo: Session.headers y Session.auth
orden: 30
busqueda:
  - session headers
  - session auth
plantilla: curso
---

## Explicación

Los encabezados y autenticación de Session se aplican a sus peticiones; las opciones por llamada pueden reemplazarlos.

## Ejemplo [1] · Reutilizar autenticación

```python probar
with requests.Session() as s:
    s.auth = ("demo", "secret")
    s.headers.update({"X-Client": "analyst"})
    print(s.get(BASE + "/private", timeout=5).status_code)
```

Evita compartir una sesión con credenciales entre dominios no relacionados.

### Resultado

200\.

## Para recordar

Evita compartir una sesión con credenciales entre dominios no relacionados.

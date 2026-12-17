---
titulo: Session.prepare_request y send
orden: 20
busqueda:
  - session.prepare_request
  - session.send
plantilla: curso
---

## Explicación

prepare_request incorpora los ajustes de la sesión. send transmite el objeto preparado.

## Ejemplo [1] · Enviar una petición preparada

```python probar
with requests.Session() as s:
    req = requests.Request("GET", BASE + "/orders/101")
    p = s.prepare_request(req)
    settings = s.merge_environment_settings(p.url, {}, None, None, None)
    r = s.send(p, timeout=5, **settings)
    print(r.json()["id"])
```

Para flujo preparado manualmente incorpora también la configuración del entorno si corresponde.

### Resultado

101\.

## Para recordar

Para flujo preparado manualmente incorpora también la configuración del entorno si corresponde.

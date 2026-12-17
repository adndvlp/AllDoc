---
titulo: Bearer Token
orden: 30
busqueda:
  - Bearer
  - access token
plantilla: curso
---

## Explicación

Un token Bearer se envía normalmente como `Authorization: Bearer TOKEN`.

## Ejemplo [1] · Configurar un token compartido

```python probar
with demo(headers={"Authorization": "Bearer demo"}) as c:
    print(c.get("/private").status_code)
```

No confundas token de acceso con token de renovación.

### Resultado

`200`.

## Para recordar

No confundas token de acceso con token de renovación.

---
titulo: Configuración compartida
orden: 40
busqueda:
  - headers globales
  - merge
  - override
plantilla: curso
---

## Explicación

Headers, params, cookies y auth pueden definirse en el cliente; los ajustes por petición pueden completar o sustituir valores según el parámetro.

## Ejemplo [1] · Combinar parámetros de cliente y petición

```python probar
with demo(params={"limit": 5}, headers={"Accept": "application/json"}) as c:
    r = c.get("/echo", params={"estado": "completed"}, headers={"Accept": "text/csv"})
    print(r.url.params["limit"], r.json()["accept"])
```

Headers, params y cookies se combinan; auth por petición puede sustituir la del cliente.

### Resultado

`5 text/csv`.

## Para recordar

Headers, params y cookies se combinan; auth por petición puede sustituir la del cliente.

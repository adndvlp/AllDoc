---
titulo: Peticiones preparadas y transporte
orden: 10
busqueda:
  - Request
  - PreparedRequest
  - send
plantilla: curso
---

## Explicación

Request describe una petición; PreparedRequest contiene su representación lista para enviar. Session.send ejecuta esa petición preparada.

## Ejemplo [1] · Inspeccionar una petición sin tráfico

```python probar
p = requests.Request("GET", BASE + "/orders", params={"limit": 1}).prepare()
print(p.method, p.url)
```

Preparar no equivale a enviar.

### Resultado

GET http://127.0.0.1:8765/orders?limit=1.

## Para recordar

Preparar no equivale a enviar.

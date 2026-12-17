---
titulo: Accept y Content-Type
orden: 30
busqueda:
  - accept
  - content type
  - JSON
plantilla: curso
---

## Explicación

Accept expresa formatos de respuesta deseados; Content-Type describe el cuerpo realmente enviado o recibido.

## Ejemplo [1] · Pedir y enviar JSON

```python probar
r = requests.post(BASE + "/orders", headers={"Accept": "application/json"}, json={"amount": 500}, timeout=5)
print(r.request.headers["Accept"], r.request.headers["Content-Type"])
```

Accept no obliga al servidor a devolver el formato.

### Resultado

application/json application/json.

## Para recordar

Accept no obliga al servidor a devolver el formato.

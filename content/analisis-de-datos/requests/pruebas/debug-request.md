---
titulo: Inspeccionar la petición
orden: 20
busqueda:
  - request.method
  - request.body
  - request.headers
plantilla: curso
---

## Explicación

response.request permite ver método, URL, encabezados y cuerpo que se prepararon para el envío.

## Ejemplo [1] · Comprobar el cuerpo enviado

```python probar
r = requests.post(BASE + "/echo", json={"amount": 500}, timeout=5)
print(r.request.method, r.request.body)
```

Redacta credenciales antes de mostrar información.

### Resultado

POST b'{"amount": 500}'.

## Para recordar

Redacta credenciales antes de mostrar información.

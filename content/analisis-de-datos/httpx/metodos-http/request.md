---
titulo: request()
orden: 90
busqueda:
  - método variable
  - request
plantilla: curso
---

## Explicación

`httpx.request()` y `client.request()` permiten seleccionar el método dinámicamente.

## Ejemplo [1] · Elegir el método en una variable

```python probar
metodo = "GET"
with demo() as c:
    print(c.request(metodo, "/pedidos/3").json()["id"])
```

Utiliza los atajos cuando el método es fijo.

### Resultado

`3`.

## Para recordar

Utiliza los atajos cuando el método es fijo.

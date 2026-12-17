---
titulo: Event hooks y diagnóstico
orden: 10
busqueda:
  - event_hooks
  - request
  - response
  - logging
plantilla: curso
---

## Explicación

Los event hooks ejecutan funciones en etapas de la petición y la respuesta. Sirven para métricas, registro y validaciones compartidas.

## Ejemplo [1] · Registrar estados de respuesta

```python probar
def registrar(r):
    print(r.status_code)
with demo(event_hooks={"response": [registrar]}) as c:
    c.get("/pedidos/1")
```

No registres cuerpos o credenciales sin necesidad.

### Resultado

`200`.

## Para recordar

No registres cuerpos o credenciales sin necesidad.

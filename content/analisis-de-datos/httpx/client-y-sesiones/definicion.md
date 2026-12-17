---
titulo: Client y sesiones
orden: 10
busqueda:
  - cliente
  - sesión
  - pooling
  - Client
plantilla: curso
---

## Explicación

`httpx.Client` conserva configuración, cookies y conexiones entre peticiones.

## Ejemplo [1] · Consultar dos recursos con el mismo cliente

```python probar
with demo() as c:
    print(c.get("/pedidos/1").status_code, c.get("/pedidos/3").status_code)
```

Reutiliza un cliente durante una extracción.

### Resultado

`200 200`.

## Para recordar

Reutiliza un cliente durante una extracción.

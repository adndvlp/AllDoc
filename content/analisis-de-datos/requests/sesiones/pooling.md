---
titulo: Connection pooling y keep-alive
orden: 50
busqueda:
  - pool
  - keep alive
plantilla: curso
---

## Explicación

La sesión puede reutilizar conexiones persistentes al mismo host, reduciendo el coste de abrir nuevas conexiones.

## Ejemplo [1] · Consultar dos pedidos en una sesión

```python probar
with requests.Session() as s:
    for i in (101, 102):
        print(s.get(f"{BASE}/orders/{i}", timeout=5).json()["id"])
```

Consume el cuerpo o cierra la respuesta para liberar recursos.

### Resultado

101 y 102. La reutilización efectiva depende del servidor y transporte.

## Para recordar

Consume el cuerpo o cierra la respuesta para liberar recursos.

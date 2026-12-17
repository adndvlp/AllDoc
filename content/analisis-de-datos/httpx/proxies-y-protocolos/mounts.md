---
titulo: mounts
orden: 40
busqueda:
  - mounts
  - routing
  - proxy por host
plantilla: curso
---

## Explicación

Permite seleccionar transportes por esquema o patrón de URL.

## Ejemplo [1] · Simular una ruta con transporte específico

```python probar
with httpx.Client(mounts={"https://ventas.example": httpx.MockTransport(handler)}) as c:
    print(c.get(BASE + "/pedidos/1").status_code)
```

Cada transporte maneja el tráfico asignado.

### Resultado

`200`.

## Para recordar

Cada transporte maneja el tráfico asignado.

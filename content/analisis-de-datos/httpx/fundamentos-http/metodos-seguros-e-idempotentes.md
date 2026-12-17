---
titulo: Métodos seguros e idempotentes
orden: 40
busqueda:
  - GET
  - PUT
  - DELETE
  - idempotencia
plantilla: curso
---

## Explicación

Un método seguro no solicita cambios de estado; uno idempotente tiene el mismo efecto pretendido si se repite. GET es seguro; PUT y DELETE son idempotentes por semántica HTTP, POST normalmente no.

## Ejemplo [1] · Consultar dos veces

```python probar
with demo() as c:
    print(c.get("/pedidos/1").json() == c.get("/pedidos/1").json())
```

No reintentes escrituras automáticamente sin conocer el contrato.

### Resultado

`True`; la consulta no cambia los datos de la simulación.

## Para recordar

No reintentes escrituras automáticamente sin conocer el contrato.

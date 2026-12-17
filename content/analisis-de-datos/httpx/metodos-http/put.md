---
titulo: PUT
orden: 40
busqueda:
  - httpx.put
  - reemplazar
plantilla: curso
---

## Explicación

PUT solicita crear o sustituir la representación del recurso identificado.

## Ejemplo [1] · Reemplazar un pedido

```python probar
with demo() as c:
    print(c.put("/pedidos/1", json={"importe": 900, "estado": "completed"}).json()["method"])
```

Envía la representación completa cuando el contrato lo exige.

### Resultado

`PUT`.

## Para recordar

Envía la representación completa cuando el contrato lo exige.

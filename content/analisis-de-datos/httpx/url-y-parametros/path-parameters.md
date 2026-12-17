---
titulo: Path parameters
orden: 20
busqueda:
  - id
  - endpoint dinámico
  - f-string
plantilla: curso
---

## Explicación

Un valor en la ruta identifica un recurso particular; no es un argumento especial de HTTPX.

## Ejemplo [1] · Consultar por identificador

```python probar
pedido_id = 3
with demo() as c:
    print(c.get(f"/pedidos/{pedido_id}").json()["importe"])
```

Valida identificadores y codifica segmentos de texto cuando haga falta.

### Resultado

`500`.

## Para recordar

Valida identificadores y codifica segmentos de texto cuando haga falta.

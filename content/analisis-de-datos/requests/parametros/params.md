---
titulo: params
orden: 20
busqueda:
  - query params
  - limit
plantilla: curso
---

## Explicación

Un diccionario o lista de tuplas permite enviar filtros y otros parámetros de consulta.

## Ejemplo [1] · Limitar la respuesta a un pedido

```python probar
r = requests.get(BASE + "/orders", params={"limit": 1}, timeout=5)
print(len(r.json()["data"]))
```

No confundas params con el body.

### Resultado

1\.

## Para recordar

No confundas params con el body.

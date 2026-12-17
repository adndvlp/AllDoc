---
titulo: Endpoint y ruta
orden: 20
busqueda:
  - endpoint
  - path parameter
  - URL
plantilla: curso
---

## Explicación

Un endpoint combina una ruta y un método para acceder a una operación. Un identificador en la ruta selecciona un recurso.

## Ejemplo [1] · Consultar el pedido 103

```python probar
order_id = 103
r = requests.get(f"{BASE}/orders/{order_id}", timeout=5)
print(r.json()["id"])
```

El ID va en la ruta cuando la API lo define así.

### Resultado

103\.

## Para recordar

El ID va en la ruta cuando la API lo define así.

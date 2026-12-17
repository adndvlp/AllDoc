---
titulo: get()
orden: 30
busqueda:
  - get
  - clave opcional
  - default
plantilla: curso
---

## Explicación

`dict.get(clave, alternativa)` devuelve el valor existente o la alternativa si la clave no existe.

## Ejemplo [1] · Consultar ciudad opcional

```python probar
print(pedidos[1]["cliente"].get("ciudad", "Sin dato"))
print(pedidos[2]["cliente"].get("ciudad", "Sin dato"))
```

El segundo pedido tiene ciudad nula y el tercero no tiene la clave.

### Resultado

`None` y `Sin dato`.

## Para recordar

Si la clave existe con `None`, `get` devuelve `None`.

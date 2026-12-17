---
titulo: Iterar un cursor
orden: 50
busqueda:
  - for cursor
  - streaming
  - lectura incremental
plantilla: curso
---

## Explicación

El cursor es iterable y entrega filas sucesivas sin construir una lista completa de resultados.

## Ejemplo [1] · Recorrer pedidos

```python probar
for (pedido_id,) in con.execute("SELECT id FROM pedidos ORDER BY id"):
    print(pedido_id)
```

La tupla de una columna se desempaqueta.

### Resultado

`101`, `102`, `103`, `104`, `105`, uno por línea.

## Para recordar

Usa for para recorrer filas grandes.

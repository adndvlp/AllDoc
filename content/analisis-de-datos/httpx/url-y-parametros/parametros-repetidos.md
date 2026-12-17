---
titulo: Parámetros repetidos
orden: 40
busqueda:
  - multi_items
  - tags repetidos
plantilla: curso
---

## Explicación

Una lista de pares permite repetir el mismo nombre de parámetro.

## Ejemplo [1] · Enviar dos etiquetas

```python probar
with demo() as c:
    r = c.get("/echo", params=[("tag", "a"), ("tag", "b")])
    print(r.json()["params"])
```

Un diccionario normal no conserva claves duplicadas.

### Resultado

`[['tag', 'a'], ['tag', 'b']]`.

## Para recordar

Un diccionario normal no conserva claves duplicadas.

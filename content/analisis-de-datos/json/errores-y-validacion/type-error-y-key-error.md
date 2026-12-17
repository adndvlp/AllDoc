---
titulo: TypeError y KeyError
orden: 50
busqueda:
  - error al serializar
  - clave faltante
plantilla: curso
---

## Explicación

`TypeError` puede indicar un objeto que el codificador no admite; `KeyError` indica que una clave buscada no existe en un diccionario.

## Ejemplo [1] · Distinguir dos errores

```python probar
try:
    json.dumps({"tags": {"a", "b"}})
except TypeError:
    print("Tipo incompatible")
try:
    print(pedidos[2]["cliente"]["ciudad"])
except KeyError:
    print("Clave ausente")
```

Un conjunto no se serializa directamente y Eva no tiene clave ciudad.

### Resultado

`Tipo incompatible` y `Clave ausente`.

## Para recordar

No confundas acceso a datos con serialización.

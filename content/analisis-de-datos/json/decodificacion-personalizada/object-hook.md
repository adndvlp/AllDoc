---
titulo: object_hook
orden: 50
busqueda:
  - hook
  - transformar dict
  - deserializar objetos
plantilla: curso
---

## Explicación

`object_hook` recibe cada objeto JSON ya convertido en diccionario y su retorno lo reemplaza. No se invoca para arreglos como tales.

## Ejemplo [1] · Normalizar el estado de un pedido

```python probar
def normalizar(d):
    if "estado" in d:
        d["estado"] = d["estado"].lower()
    return d
print(json.loads('{"estado":"COMPLETED"}', object_hook=normalizar))
```

Se normaliza el campo durante la lectura.

### Resultado

`{'estado': 'completed'}`.

## Para recordar

Los objetos anidados también pasan por el hook.

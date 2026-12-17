---
titulo: object_pairs_hook
orden: 60
busqueda:
  - duplicados
  - pares ordenados
  - hook
plantilla: curso
---

## Explicación

`object_pairs_hook` recibe los pares de cada objeto antes de formar un diccionario. Tiene prioridad sobre `object_hook` si se proporcionan ambos.

## Ejemplo [1] · Rechazar claves repetidas

```python probar
def sin_duplicados(pares):
    d = {}
    for clave, valor in pares:
        if clave in d:
            raise ValueError(f"Duplicada: {clave}")
        d[clave] = valor
    return d
try:
    json.loads('{"id": 1, "id": 2}', object_pairs_hook=sin_duplicados)
except ValueError as e:
    print(e)
```

La segunda aparición provoca un error.

### Resultado

`Duplicada: id`.

## Para recordar

Comprueba claves repetidas antes de perderlas.

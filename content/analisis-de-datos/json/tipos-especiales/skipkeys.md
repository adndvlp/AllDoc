---
titulo: skipkeys
orden: 30
busqueda:
  - skipkeys
  - claves incompatibles
plantilla: curso
---

## Explicación

`skipkeys=True` omite claves no admitidas en vez de lanzar `TypeError`. Las claves admisibles incluyen `str`, `int`, `float`, `bool` y `None`.

## Ejemplo [1] · Omitir una clave tupla

```python probar
obj = {("MX", 101): 80, "total": 80}
print(json.dumps(obj, skipkeys=True))
```

La clave tupla no se representa.

### Resultado

`{"total": 80}`.

## Para recordar

Omitir claves puede provocar pérdida silenciosa de datos.

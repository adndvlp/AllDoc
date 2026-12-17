---
titulo: Tipos JSON y Python
orden: 30
busqueda:
  - null None
  - booleanos
  - number
  - conversiones
plantilla: curso
---

## Explicación

Los objetos se convierten en `dict`, los arreglos en `list`, las cadenas en `str`, los números enteros en `int` y los decimales en `float` por defecto; `true`, `false` y `null` se convierten en `True`, `False` y `None`.

## Ejemplo [1] · Identificar tipos

```python probar
v = json.loads('[{}, [], "Ana", 2, 2.5, true, false, null]')
print([type(x).__name__ for x in v])
```

Cada valor se convierte según su tipo.

### Resultado

`['dict', 'list', 'str', 'int', 'float', 'bool', 'bool', 'NoneType']`.

## Para recordar

Las palabras JSON se escriben en minúsculas; en Python no.

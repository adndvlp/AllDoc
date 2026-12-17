---
titulo: keys(), values() e items()
orden: 40
busqueda:
  - keys values items
  - recorrer diccionario
plantilla: curso
---

## Explicación

Estas operaciones de `dict` permiten consultar claves, valores o pares clave-valor, respectivamente.

## Ejemplo [1] · Inspeccionar un resumen

```python probar
r = resumen[0]
print(list(r.keys()))
print(list(r.values()))
print(list(r.items()))
```

Se inspeccionan las tres vistas.

### Resultado

`['id', 'monto']`, `[101, 120.5]` y `[('id', 101), ('monto', 120.5)]`.

## Para recordar

`items()` proporciona clave y valor juntos.

---
titulo: upper, lower y strip
orden: 20
busqueda:
  - upper, lower y strip
  - normalizar etiquetas de regiones.
plantilla: curso
---

## Explicación

upper y lower cambian mayúsculas y minúsculas; strip elimina caracteres de los extremos, espacios por defecto.

## Ejemplo [1] · Normalizar etiquetas de regiones

```python probar
a = np.array([' Norte ', 'SUR', ' centro'])
print(np.strings.lower(np.strings.strip(a)))
print(np.strings.upper(a))
```

strip no elimina espacios internos.

### Resultado · Ver resultado en NumPy 2.3.5

```text
['norte' 'sur' 'centro']
[' NORTE ' 'SUR' ' CENTRO']
```

## Para recordar

strip no elimina espacios internos.

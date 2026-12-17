---
titulo: Texto vectorizado
orden: 10
busqueda:
  - Texto vectorizado
  - normalizar etiquetas de regiones
  - qué es y cómo se usa.
plantilla: curso
---

## Explicación

np.strings ofrece operaciones de cadenas elemento a elemento sobre arrays compatibles. No es un sustituto de todos los métodos de texto de pandas.

## Ejemplo [1] · Normalizar etiquetas de regiones

```python probar
a = np.array([' Norte ', 'SUR', ' centro'])
print(np.strings.lower(np.strings.strip(a)))
print(np.strings.upper(a))
```

Desde NumPy 2 se recomienda np.strings para estas operaciones; np.char es la interfaz antigua.

### Resultado · Ver resultado en NumPy 2.3.5

```text
['norte' 'sur' 'centro']
[' NORTE ' 'SUR' ' CENTRO']
```

## Para recordar

Desde NumPy 2 se recomienda np.strings para estas operaciones; np.char es la interfaz antigua.

---
titulo: replace, add y str_len
orden: 30
busqueda:
  - replace, add y str_len
  - limpiar y construir etiquetas.
plantilla: curso
---

## Explicación

replace sustituye fragmentos, add concatena elementos y str_len cuenta caracteres.

## Ejemplo [1] · Limpiar y construir etiquetas

```python probar
a = np.array(['A-01', 'A-02'])
print(np.strings.replace(a, '-', ''))
print(np.strings.add('SKU-', a))
print(np.strings.str_len(a))
```

Las operaciones se aplican por elemento, no a todo el array como una sola cadena.

### Resultado · Ver resultado en NumPy 2.3.5

```text
['A01' 'A02']
['SKU-A-01' 'SKU-A-02']
[4 4]
```

## Para recordar

Las operaciones se aplican por elemento, no a todo el array como una sola cadena.

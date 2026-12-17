---
titulo: Búsqueda de cadenas
orden: 40
busqueda:
  - Búsqueda de cadenas
  - filtrar códigos por prefijo.
plantilla: curso
---

## Explicación

find busca la posición de una subcadena; startswith y endswith comprueban prefijos o sufijos.

## Ejemplo [1] · Filtrar códigos por prefijo

```python probar
a = np.array(['MX-1', 'US-2', 'MX-3'])
print(a[np.strings.startswith(a, 'MX')])
print(np.strings.find(a, 'X'))
print(np.strings.endswith(a, '3'))
```

find devuelve -1 cuando no hay coincidencia.

### Resultado · Ver resultado en NumPy 2.3.5

```text
['MX-1' 'MX-3']
[ 1 -1  1]
[False False  True]
```

## Para recordar

find devuelve -1 cuando no hay coincidencia.
